import { createHash, createHmac } from "node:crypto";
import { textContent } from "domutils";
import { parseDocument } from "htmlparser2";
import { z } from "zod";
import { hierarchyTaskWhere, visibleLessonWhere } from "./content-access";
import { ensure } from "./errors";
import { libraryId } from "./presentation-access";
import { db } from "./prisma";
import { sectionIndex, type Deck } from "./public-lesson";
import type { RequestView } from "./request-view";
import { grant } from "./tutor-access";
import { furtherTurn, type FurtherMaterial } from "./tutor-further-coach";
import type { FurtherSource, FurtherTicket } from "./tutor-further-model";
import { furtherSources } from "./tutor-further-sources";
import { openAIReply, reserveTutorRequest } from "./tutor-openai";

const id = z.string().regex(/^[a-zA-Z0-9_.-]{1,191}$/);
const sourceSchema = z.union([
  z.object({ kind: z.enum(["lesson","practice"]), id }).strict(),
  z.object({ kind: z.literal("bank"), id, version: id }).strict(),
  z.object({ kind: z.literal("reader"), id, version: id, uid: id }).strict(),
]);
const requestSchema = z.object({
  source: sourceSchema, n: z.number().int().min(1).max(999),
  ticket: z.string().regex(/^[0-9a-f]{64}$/), request: z.string().uuid(),
  action: z.enum(["hint","concept","check","example"]),
}).strict();
const digest = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
export const furtherSlugs = ["fp1","fp2","mechanics","statistics"].map(p => "maths4u-9231-" + p);
const course = { slug: { in: furtherSlugs }, published: true, archivedAt: null, featureKey: null };
export const furtherLessons = { archivedAt: null, topic: { course }, ...visibleLessonWhere(null) };
export const furtherTasks = { ...hierarchyTaskWhere(null), origin: "ORIGINAL" as const, featureKey: null,
  lessons: { some: { lesson: { archivedAt: null, topic: { course } } } } };

export async function verifiedDeck(key: string) {
  ensure(Object.hasOwn(furtherSources, key), 404, "NOT_FOUND");
  const [version, load] = furtherSources[key];
  const deck = await load();
  ensure(deck.id === key && "programme" in deck && deck.programme === "9231" &&
    digest([deck.id, deck.reader, deck.fullLesson, deck.groups, deck.examples]) === version, 409, "QUESTION_CHANGED");
  return { deck, version };
}

export function lessonMaterial(deck: Deck, n: number): FurtherMaterial {
  const q = deck.fullLesson[n - 1];
  ensure(q && q.n === n, 404, "NOT_FOUND");
  const index = sectionIndex(deck.groups, n);
  const example = deck.examples[index];
  return { paper: deck.reader.split("/")[2].slice("maths4u-9231-".length),
    prompt: [q.title, q.prompt, ...(q.choices ?? [])].join(" "), hint: q.hint,
    concept: deck.groups[index].aim || q.hint, example: example?.join(" · ") };
}

// Only the current English statement and hint. Never select keys, solutions,
// responses, teacher notes, private work, or assessment and archive material.
export function plainMath(html: string) {
  return textContent(parseDocument(html.replace(/<\/(?:p|li|div|tr)>|<br\s*\/?>/gi, " ")))
    .replace(/\\\(|\\\)|\\\[|\\\]/g, "~").replace(/\s+/g," ").trim();
}

async function bankSource(source: Extract<FurtherSource, {kind:"bank"|"reader"}>) {
  let version = source.version;
  if (source.kind === "reader") {
    const { publicLearningTopic } = await import("./public-learning-topic");
    const topic = await publicLearningTopic(source.id);
    ensure(topic?.packageKey?.startsWith("9231-") && topic.version === source.version);
    const { visibleSquareMappings } = await import("./square-learning");
    const mapped = (await visibleSquareMappings(null, topic, source.uid)).get(source.uid);
    ensure(mapped);
    version = mapped;
  }
  const task = await db().task.findFirst({
    where: { AND: [furtherTasks, source.kind === "bank" ? { id: source.id } :
      { lessons: { some: { lessonId: source.id } } }], versions: { some: { id: version } } },
    select: {
      versions: { orderBy: { number: "desc" }, take: 1,
        select: { id: true, sourceUid: true, syllabus: true, texts: { where: { locale: "en" },
          select: { statement: true, hint: true } } } },
      lessons: { where: { lesson: { archivedAt: null, topic: { course } } }, take: 1,
        select: { lesson: { select: { topic: { select: { course: { select: { slug: true } } } } } } } },
    },
  });
  const current = task?.versions[0], row = current?.texts[0];
  ensure(task && current && current.id === version && current.syllabus === "9231" && row &&
    (source.kind !== "reader" || current.sourceUid === source.uid));
  const paper = task.lessons[0].lesson.topic.course.slug.slice("maths4u-9231-".length);
  const prompt = plainMath(row.statement), hint = plainMath(row.hint);
  ensure(prompt && hint && prompt.length <= 4000 && hint.length <= 2000);
  return { version, material: { paper, prompt, hint } };
}

async function resolveSource(source: FurtherSource, user: string) {
  ensure(!await db().classPresentationLibrary.count({ where: { id: libraryId, roomId: user } }));
  if (source.kind === "bank" || source.kind === "reader") return bankSource(source);
  const entry = await verifiedDeck(source.id);
  const [, , slug, , lesson] = entry.deck.reader.split("/");
  ensure(furtherSlugs.includes(slug) && await db().lesson.count({ where: {
    ...furtherLessons, id: lesson, topic: { course: { ...course, slug } },
  } }) === 1);
  return entry;
}

type Access = NonNullable<ReturnType<typeof grant>>;
function sign(token: string, view: RequestView, access: Access, source: FurtherSource, version: string) {
  return createHmac("sha256",token).update(JSON.stringify(["arena.further",view.sessionId,access,source,version])).digest("hex");
}

export async function openFurther(view: RequestView | undefined, token: string | undefined, input: unknown): Promise<FurtherTicket | null> {
  const access = grant(view, Date.now());
  if (!view || !token || !access?.courses.includes("9231")) return null;
  const source = sourceSchema.parse(input);
  const item = await resolveSource(source, access.user);
  return { ticket: sign(token, view, access, source, item.version), mode: access.reason === "QA" ? "simulation" : "openai",
    ...(source.kind === "practice" && "deck" in item && { practice: { cards: item.deck.fullLesson, hour: item.deck.hour } }) };
}

// Called after the same owner and recipient checks as the pilot diagnostic.
// Fixed samples only, charged to the owner, once for each paper and grant.
export async function verifyFurtherRelease(owner: string, access: Access) {
  ensure(access.reason === "owner-approved" && access.courses.includes("9231") && owner !== access.user);
  ensure(!await db().classPresentationLibrary.count({ where: { id: libraryId, roomId: access.user } }));
  const [lessons, bank] = await Promise.all([
    db().lesson.findMany({ where: furtherLessons, select: { id:true, topic:{ select:{ course:{ select:{slug:true} } } } } }),
    db().task.count({ where: furtherTasks }),
  ]);
  const visible = new Set(lessons.map(l => "/courses/" + l.topic.course.slug + "/topics/" + l.id));
  const papers = new Map<string, { count: number; material: FurtherMaterial }>();
  let cards = 0;
  for (const key of Object.keys(furtherSources)) {
    const { deck } = await verifiedDeck(key);
    if (!visible.has(deck.reader)) continue;
    const material = lessonMaterial(deck, 1);
    const group = papers.get(material.paper) ?? {count:0,material};
    group.count++;
    papers.set(material.paper, group);
    cards += deck.fullLesson.length;
  }
  const summary = { title:"Coverage", result: [...papers.values()].reduce((n,p) => n+p.count,0) +
    " lessons, " + cards + " lesson questions, " + bank + " public bank tasks" };
  const rows = await Promise.all([...papers].map(async ([paper, group]) => {
    const title = paper.toUpperCase() + " (" + group.count + ")";
    const turn = furtherTurn(group.material,"hint");
    try {
      const left = await reserveTutorRequest(owner, `further-release-${paper}`, "release-" + access.issued, Date.now());
      if (left === undefined) return {title, result:"Limit reached"};
    } catch { return {title, result:"Already reserved or reservation unavailable"}; }
    try {
      ensure(Date.now() < access.until);
      const text = await openAIReply(turn,access.project);
      return {title,result:text.startsWith(group.material.hint) ? "Hint verified" : "Review hint"};
    } catch { return {title,result:"Provider unavailable or reply rejected"}; }
  }));
  return [summary,...rows];
}

const fallback = { assisted: false, text: "Tutor help is unavailable. Use Hint or ask your teacher." };
export async function askFurther(view: RequestView | undefined, token: string | undefined, input: unknown) {
  const access = grant(view, Date.now());
  ensure(view && token && access && access.courses.includes("9231"));
  const { source, n, ticket, request, action } = requestSchema.parse(input);
  const item = await resolveSource(source, access.user);
  ensure(sign(token, view, access, source, item.version) === ticket);
  const isDeck = "deck" in item;
  ensure(isDeck || n === 1);
  const material = isDeck ? lessonMaterial(item.deck, n) : item.material;
  const key: "fp1VectorBasics" | `further-${string}` = isDeck && source.id === "fp1VectorBasics" && n === 16 ? "fp1VectorBasics" :
    `further-${digest(isDeck ? ["card",source.id,n] : ["task",item.version])}`;
  const turn = furtherTurn(material, action);
  if (access.reason === "QA") return { assisted: true, text: turn.simulate() };
  const unchanged = () => JSON.stringify(grant(view, Date.now())) === JSON.stringify(access);
  try {
    const remaining = await reserveTutorRequest(access.user, key, request, Date.now());
    if (!unchanged()) return fallback;
    if (remaining === undefined) return { assisted:false, remaining:0,
      text:"The daily limit for this question or account has been reached. You can still use Hint and Check." };
    const text = await openAIReply(turn, access.project);
    if (!unchanged() || (await resolveSource(source, access.user)).version !== item.version) return fallback;
    return { assisted: true, text, remaining };
  } catch { return fallback; }
}
