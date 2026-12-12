import { prepareArchiveMarkSchemeHtml } from "./exam-archive-ms-layout";
import { requireVisibleTasks } from "./cambridge-access";
import sanitizeHtml from "sanitize-html";
import katex from "katex";
import { z } from "zod";
import { statisticsFromAcceptedAnswer } from "./igcse-statistics-chart";
import { probabilityFromAcceptedAnswer } from "./igcse-probability-answer";
import { drawingFromAcceptedAnswer } from "./transformation-drawing";
import { readAnswerRequirement } from "./answer-requirement";
import { db } from "./prisma";
import { ensure } from "./errors";
import { type Actor, isAdmin, isTeacher, teacher, transaction, lockUser } from "./security";
import { hasFeature } from "./subscriptions";
import type { Prisma } from "../generated/prisma/client";
import { mathPattern, protectMathHtml } from "./math-markup.mjs";
import { parseDocument } from "htmlparser2";
import { findAll, findOne, textContent } from "domutils";
import { isPure1ShortUid } from "./pure1-practice-number";
import { displayMarkup, displaySource, displayTitle } from "./public-presentation";
import { archiveWhere, hiddenMaterial } from "./content-access";
import { quarantineImportedTask } from "./import-content-policy";
import { canUseTeacherLibrary } from "./teacher-account-model";
import fractionDisplay from "../../content/original/9709-p1/fraction-display.json";
import hyperbolicMathDisplay from "../../content/original/9231-fp2/hyperbolic-math-display-v2.json";
import rationalMathDisplay from "../../content/original/9231-fp1/rational-math-display-v2.json";
import odeMathDisplay from "../../content/original/9231-fp2/ode-math-display-v1.json";
import bankNotation from "../../content/original/reviewed-bank-notation.json";
import { projectAttachedSolutionImages } from "./solution-image-display";

const reviewedFractions: Readonly<Record<string, string>> = { ...fractionDisplay.formulas, ...rationalMathDisplay, ...hyperbolicMathDisplay, ...odeMathDisplay };
const reviewedFractionProse = Object.entries(fractionDisplay.prose);
const reviewedBankProse: Readonly<Record<string, string>> = bankNotation.prose;
const reviewedBankLabels: Readonly<Record<string, string>> = bankNotation.labels;
const htmlTag = /(<(?:[^<>"']|"[^"]*"|'[^']*')+>)/g;
const statedThreeFigureAnswer = /(Answer \\\()(-?\d+(?:\.\d+)?)(\\,\\mathrm\{(?:cm|m)\}(?:\^\{2\})?\\\) to 3 significant figures\.)/g;

function showThreeFigures(raw: string, prefix: string, digits: string, suffix: string) {
  const value = Number(digits);
  const precision = value.toPrecision(3);
  // Only show the precision of the same numerical result.
  if (!value || !Number.isFinite(value) || Number(precision) !== value) return raw;
  const scientific = precision.includes("e") || Math.abs(value) >= 100 && Number.isInteger(value / 10);
  if (!scientific) return prefix + precision + suffix;
  const [mantissa, exponent] = value.toExponential(2).split("e");
  return prefix + mantissa + "\\times10^{" + Number(exponent) + "}" + suffix;
}

export function displayBankFieldLabel(label: string, key?: string) {
  const vector = /^vector([123])$/.exec(key ?? "");
  if (vector && label.startsWith("Non-zero eigenvector for eigenvalue ")) {
    return "Non-zero eigenvector paired with your " + ["first", "second", "third"][Number(vector[1])-1] + " eigenvalue";
  }
  if (label.startsWith("Diagonal E matching eigenvectors for A eigenvalues ")) {
    return "Diagonal E matching your original A eigenvectors, in increasing original eigenvalue order";
  }
  return Object.hasOwn(reviewedBankLabels, label) ? reviewedBankLabels[label] : label;
}

const locale = z.enum(["ru", "en"]);
const text = z.string().max(100000);
const uniqueLocales = <T extends { locale: string }>(rows: T[]) => new Set(rows.map(r => r.locale)).size === rows.length;
const transcription = { markSchemeText: text.nullish(), markSchemeStatus: z.enum(["NONE", "SOURCE_TEXT", "OCR_UNVERIFIED", "DRAFT", "VERIFIED"]).optional() };
const taskText = z.object({ locale, title: z.string().min(1).max(191), statement: text.min(1), answer: text.nullish(), hint: text.default(""), solution: text.default(""), markScheme: text.default(""), markSchemeSource: z.string().max(500).default(""), ...transcription, teacherNote: text.default("") });
const partText = z.object({ locale, prompt: text.default(""), answer: text.default(""), rubric: text.default(""), markScheme: text.nullish(), markSchemeSource: z.string().max(500).nullish(), ...transcription });
const option = z.object({ correct: z.boolean(), texts: z.array(z.object({ locale, text: z.string().min(1).max(5000) })).min(1).max(2).refine(uniqueLocales) });
const part = z.object({
  kind: z.enum(["SHORT", "NUMERIC", "CHOICE", "MANUAL"]), maxPoints: z.number().positive().max(100),
  caseSensitive: z.boolean().default(false), numericAnswer: z.number().finite().optional(),
  tolerance: z.number().min(0).max(1000000).default(0), acceptedAnswers: z.array(z.string().min(1).max(1000)).max(30).default([]),
  texts: z.array(partText).min(1).max(2).refine(uniqueLocales), options: z.array(option).max(20).default([]),
}).superRefine((p, ctx) => {
  if (p.kind === "NUMERIC" && p.numericAnswer === undefined) ctx.addIssue({ code: "custom", message: "Numeric answer required" });
  if (p.kind === "SHORT" && !p.acceptedAnswers.length) ctx.addIssue({ code: "custom", message: "Accepted answers required" });
  if (p.kind === "CHOICE" && (p.options.length < 2 || p.options.filter(o => o.correct).length !== 1)) ctx.addIssue({ code: "custom", message: "Exactly one correct option required" });
});
export const taskSchema = z.object({
  visibility: z.enum(["PRIVATE", "PUBLIC"]).default("PRIVATE"), featureKey: z.string().max(100).nullable().default(null),
  difficulty: z.number().int().min(1).max(5).default(1), source: z.string().max(191).optional(),
  difficultyKnown: z.boolean().default(false), materialCategory: z.enum(["UNKNOWN", "EXAM", "TRAINING", "OLYMPIAD"]).default("UNKNOWN"),
  syllabus: z.string().max(50).optional(), examBoard: z.string().max(80).optional(), year: z.number().int().min(1900).max(2200).optional(),
  examSession: z.string().max(50).optional(), paper: z.string().max(50).optional(), questionNumber: z.string().max(50).optional(),
  sourceReference: z.string().max(500).optional(), sourceUid: z.string().max(191).optional(), component: z.string().max(50).optional(), seriesCode: z.string().max(50).optional(), qualification: z.string().max(191).optional(),
  topicIds: z.array(z.string()).max(20).default([]),
  texts: z.array(taskText).min(1).max(2).refine(uniqueLocales), parts: z.array(part).min(1).max(30),
  assets: z.array(z.object({ fileId: z.string(), role: z.enum(["STATEMENT", "ANSWER", "HINT", "SOLUTION", "MARK_SCHEME", "TEACHER"]), locale: locale.optional(), caption: z.string().max(500).default(""), partPosition: z.number().int().min(0).max(29).nullable().optional() })).max(20).default([]),
}).superRefine((v, ctx) => {
  if(v.assets.some(a => a.partPosition != null && a.partPosition >= v.parts.length)) ctx.addIssue({code:"custom", message:"Unknown asset part"});
  for(const t of [...v.texts, ...v.parts.flatMap(p=>p.texts)]) if(t.markSchemeStatus && t.markSchemeStatus !== "NONE" && !t.markSchemeText?.trim()) ctx.addIssue({code:"custom",message:"Transcription status requires text"});
});
export type TaskInput = z.infer<typeof taskSchema>;
export const versionInclude = {
  task: true, texts: true, source: true, assets: { include: { file: { select: { mimeType: true } } } },
  parts: { orderBy: { position: "asc" }, include: { texts: true, acceptedAnswers: true, options: { orderBy: { position: "asc" }, include: { texts: true } } } },
} satisfies Prisma.TaskVersionInclude;
export type Version = Prisma.TaskVersionGetPayload<{ include: typeof versionInclude }>;
export function localized<T extends { locale: string }>(rows: T[], lang: string): T {
  return rows.find(r => r.locale === lang) ?? rows.find(r => r.locale === "en") ?? rows[0];
}
type MathMarkupNode = ReturnType<typeof parseDocument>["children"][number];
function mathAltText(node: MathMarkupNode): string {
  if (node.type === "text") return node.data;
  if (node.type !== "tag" || node.name === "annotation" || node.name === "annotation-xml") return "";
  const children = node.children.map(mathAltText);
  if (node.name === "mfrac") return `fraction (${children[0]}) over (${children[1]})`;
  if (node.name === "msqrt") return `square root of (${children.join("")})`;
  if (node.name === "mroot") return `root of (${children[0]}) of degree (${children[1]})`;
  if (node.name === "msup") return `${children[0]} to the power (${children[1]})`;
  if (node.name === "msub" || node.name === "msubsup") {
    const subscript = `${children[0]} subscript (${children[1]})`;
    return node.name === "msubsup" ? `${subscript} to the power (${children[2]})` : subscript;
  }
  return children.join("");
}
export function renderContent(raw: string, anonymousImages = false) {
  // Retypeset the reviewed copy while keeping immutable question versions intact.
  if (raw.includes("to 3 significant figures.")) raw = raw.replace(statedThreeFigureAnswer, showThreeFigures);
  if (raw.includes("/")) {
    for (const [before, after] of reviewedFractionProse) raw = raw.replaceAll(before, after);
  }
  // HTML parsers emit separate text chunks around entities. Extract complete
  // expressions first so an inequality cannot split a matrix or cases block.
  let prefix="MATHS4UFORMULA";while(raw.includes(prefix))prefix+="X";
  const formulas:string[]=[];
  const placeholder = new RegExp(prefix + "(\\d+)END", "g");
  // Apply reviewed text spans to the display copy only, after protecting TeX
  // inequalities and without replacing anything inside HTML attributes.
  const protectedHtml: string = protectMathHtml(raw);
  const displayHtml: string = /\b(?:sqrt|cbrt)\s*\(|(?<!<)\/|\)[\^²]/.test(protectedHtml)
    ? protectedHtml.split(htmlTag).map((text, index) =>
        index % 2 === 0 && Object.hasOwn(reviewedBankProse, text) ? reviewedBankProse[text] : text).join("")
    : protectedHtml;
  const prepared=displayHtml.replace(mathPattern,(_m,inline,display,double,single)=>{
    const value=textContent(parseDocument(inline??display??double??single));
    const tex = Object.hasOwn(reviewedFractions, value) ? reviewedFractions[value] : value;
    const rendered=katex.renderToString(tex,{displayMode:display!==undefined||double!==undefined,throwOnError:false,trust:false,strict:"ignore",maxExpand:1000,maxSize:20});
    return prefix+(formulas.push(rendered)-1)+"END";
  });
  const html=sanitizeHtml(prepared, {
    allowedTags: ["p", "br", "strong", "em", "b", "i", "u", "sub", "sup", "ul", "ol", "li", "span", "div", "blockquote", "h2", "h3", "h4", "table", "thead", "tbody", "tr", "th", "td", "img"],
    allowedAttributes: { img: ["src", "alt", "width", "height"], td: ["colspan", "rowspan", "class", "data-ms-label", "role"], th: ["colspan", "rowspan", "scope", "class", "data-ms-label", "role"], tr: ["class", "role"], table: ["class", "role"], div: ["class"], ol: ["type", "start", "class"], span: ["class"] },
    allowedClasses: { ol: ["parts"], span: ["marks"], table: ["stem-leaf", "stem-leaf-back", "archive-ms", "archive-ms-legacy6", "archive-ms-modern4", "archive-ms-three", "archive-ms-plain3"],
      div: ["stem-leaf-scroll", "table-scroll", "archive-ms-note", "archive-ms-view", "archive-ms-scroll", "archive-ms-cell"],
      tr: ["archive-ms-row-start", "archive-ms-row-continuation"],
      td: ["archive-ms-question", "archive-ms-commentary", "archive-ms-answer", "archive-ms-marks", "archive-ms-part-total", "archive-ms-total", "archive-ms-guidance", "archive-ms-empty"],
      th: ["archive-ms-question", "archive-ms-commentary", "archive-ms-answer", "archive-ms-marks", "archive-ms-part-total", "archive-ms-total", "archive-ms-guidance", "archive-ms-empty"] },
    allowedSchemes: [], allowProtocolRelative: false,
    transformTags: {
      img: (tagName, attribs) => {
        if (/^\/assets\/study\/9231\/fp2-(?:(?:hyperbolic|matrices2)-v2|integration-v1|complex-v1|ode-v1|differentiation-v1)\//.test(attribs.src ?? "") || /^\/assets\/study\/9231\/fs-(?:crv|inference|chi2|nonparam|pgf)-v1\//.test(attribs.src ?? "")) {
          const width = Number(attribs.width), height = Number(attribs.height);
          if (width > 0 && width < 400 && height > 0) {
            const readableWidth = Math.min(400, Math.floor(600 * width / height));
            if (readableWidth > width) attribs = {...attribs, width: String(readableWidth), height: String(Math.round(height * readableWidth / width))};
          }
        }
        // Imported descriptions may contain the paper reference. Omit them in live assessments.
        if (anonymousImages) return { tagName, attribs: { ...attribs, alt: "" } };
        if (!attribs.alt?.includes(prefix)) return { tagName, attribs };
        const alt = attribs.alt.replace(placeholder, (_match, index) => {
          const math = findOne(node => node.name === "math", parseDocument(formulas[Number(index)] ?? "").children);
          return (math && mathAltText(math)) || "mathematical expression";
        });
        return { tagName, attribs: { ...attribs, alt } };
      },
    },
    // Reviewed first-party diagrams are static, same-origin assets. Retain the
    // private-file boundary and reject arbitrary paths, URLs and query strings.
    exclusiveFilter: frame => frame.tag === "img" && !/^\/api\/files\/[a-zA-Z0-9_-]+$/.test(frame.attribs.src || "") &&
      !/^\/assets\/original\/functions\/(line-domain-range|one-one-branch|reverse-mapping|composite-(order|domain|root-threshold|missing-point)|restricted-inverse-(branch-bounds|root-bounds)|inverse-graphs-(reflection|intercepts|asymptotes|shared-line)|transformations-(translation|reflection|stretch|bounds|order))\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/original\/coordinate-geometry\/study-(segment|equidistance|diameter|perpendicular|axis-lines|intercepts|semicircle|tangent|secant|line-cases|external-tangents|chord|common-chord)\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/original\/circular-measure\/study-[a-z]+(?:-[a-z]+)*\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/9709\/orig_[a-z0-9_]+\/[a-z0-9]+(?:-[a-z0-9]+)*\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/9709\/stage12b-(?:forces|friction|connected|general-motion|momentum|work-energy)\/[a-z0-9_-]+\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/(?:0580|0606)\/[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/0606\/trigonometry\/0606-ch09-trig-(?:C0[47]|D07|E(?:08|10))-v1-graph\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/0580\/practical-graphs\/stage12g\/M4U-0580-PKG27-0[1-5]-T00[1-4]-question\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/0862\/stage-[789]\/[a-z0-9]+(?:-[a-z0-9]+)*\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/9231\/fp1-rational-v2\/[a-z0-9]+(?:-[a-z0-9]+)*\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/9231\/fp2-(?:(?:hyperbolic|matrices2)-v2|integration-v1|complex-v1|ode-v1|differentiation-v1)\/[a-z0-9]+(?:[-_][a-z0-9]+)*\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/9231\/mechanics\/(?:variable|momentum)-9231\/(?:questions\/(?:lm|mo)9231-written-\d{3}|lesson-0[1-8])\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/9231\/mechanics\/hooke-9231\/(?:questions\/hl9231-written-\d{3}|0[1-9]-[a-z]+)\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/9231-mechanics\/(?:projectiles|equilibrium|circular)-v1\/(?:questions\/)?[a-z0-9]+(?:-[a-z0-9]+)*\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/9231\/fs-(?:crv|inference|chi2|nonparam|pgf)-v1\/[a-z0-9]+(?:[-_][a-z0-9]+)*\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/9231\/(?:fp1-matrices1-v1|fp1-polar-v1|fp1-vectors-v1|fp1-induction-v2)\/[a-z0-9]+(?:-[a-z0-9]+)*\.svg$/.test(frame.attribs.src || "") &&
      !/^\/assets\/study\/statistics\/(?:pgf-(?:points|tokens|shift|reverse|shared|device)|crv-(?:rise|gap|linear|upper|split|conditional)|s1-(?:above|below|roles|pair|toss|coins|die|width|total|spread|deviations))\.svg$/.test(frame.attribs.src || "") &&
      frame.attribs.src !== "/assets/study/9231/fp1_polar_sketches/independent-cardioid-sketch.svg" &&
      !/^\/assets\/original\/(quadratics\/(factorisation-roots|vertex-and-axis|square-sketch|restricted-domain|discriminant-root-cases|parabola-line-intersections|inequality-sign-interval|inequality-domain-overlap|simultaneous-matching-pairs|simultaneous-tangency-cases)|coordinate-geometry\/(segment|perpendicular|line-intercepts|circle|line-circle)|circular-measure\/(radian|arc-length|sector-area|segment|annular-sector|composite-boundary|overlapping-circles)|trigonometry\/(unit-circle|wave-graphs|tangent-graph|sine-solutions|identity-triangle|quadratic-levels|cosine-levels)|series\/(arithmetic-terms|geometric-terms|partial-sums|arithmetic-condition|geometric-condition|rebound-heights)|binomial-expansion\/(pascal-triangle|term-index|laurent-powers|coefficient-pairs|parameter-branches|approximation-error)|differentiation\/(secant-to-tangent|tangent-normal|stationary-sign-chart|stationary-inflection|related-rates|optimisation-interval)|integration\/(family-of-curves|initial-condition|signed-area|between-curves|disk-volume|accumulation)|s1-central-tendency\/(raw-centres|modal-density|weighted-means)|s1-variation\/(equal-centres|pooled-spread|percentiles)|s1-probability\/(sample-grid|venn-regions|mixture-tree)|s1-counting\/(block-orders|available-gaps|group-swap)|s1-distributions\/(probability-bars|sum-grid|stopping-positions)|s1-binomial-geometric\/(binomial-counts|first-success|stopped-tree)|s1-normal\/(normal-region|normal-quantile|continuity-strip)|s1-representation\/(histogram|cumulative|boxplot)|cross-topic-revision\/(restricted-inverse|shared-tangent|distance-squared|sector-segment|coefficient-ratio-tail|area-washers))\.svg$/.test(frame.attribs.src || ""),
    textFilter: escaped=>escaped.replace(placeholder,(_m,index)=>formulas[Number(index)]??""),
  });
  // Legacy alphabetical questions put marks in a final text node. Restore only
  // that presentational wrapper; keep stored statements and mathematics intact.
  if(!/<ol\b[^>]*(?:type="a"|class="parts")/.test(html))return html;
  let formatted=html;
  const doc=parseDocument(html,{withStartIndices:true,withEndIndices:true});
  for(const item of findAll(n=>n.name==="li",doc.children).reverse()){
    const list=item.parent;
    if(list?.type!=="tag"||list.name!=="ol"||(list.attribs.type!=="a"&&list.attribs.class!=="parts"))continue;
    const last=item.children.filter(n=>n.type!=="text"||n.data.trim()).at(-1);
    if(last?.type!=="text")continue;
    const mark=last.data.match(/\[(\d{1,2})\]\s*$/);
    if(mark)formatted=formatted.slice(0,last.startIndex!+mark.index!)+`<span class="marks">[${mark[1]}]</span>`+formatted.slice(last.endIndex!+1);
  }
  return formatted;
}
export type HelpVisibility = { hint: boolean; answer: boolean; solution: boolean; markScheme: boolean };
export function availableHelp(v: Version, lang: string): HelpVisibility {
  const t = localized(v.texts, lang);
  const asset = (role: string) => v.assets.some(a => a.role === role && (!a.locale || a.locale === t.locale));
  return { hint: !!t.hint || asset("HINT"), solution: !!t.solution || asset("SOLUTION"),
    markScheme: !!t.markScheme || !!t.markSchemeText || asset("MARK_SCHEME") || v.parts.some(p => {const t=localized(p.texts,lang);return !!t.rubric || !!t.markScheme || !!t.markSchemeText;}),
    answer: !!t.answer || asset("ANSWER") || v.parts.some(p => !!localized(p.texts, lang).answer || p.options.some(o => o.correct) || p.kind === "NUMERIC" || p.acceptedAnswers.length > 0) };
}
export function publicVersion(v: Version, lang: string, solutions = false, revealed?: HelpVisibility, anonymousTitle?: string, internalEditorial = false) {
  const t = localized(v.texts, lang);
  const render = (raw: string) => renderContent(raw, anonymousTitle !== undefined);
  const show = (key: keyof HelpVisibility) => solutions && (!revealed || revealed[key]);
  const whole = (html:string|null) => {let result=protectMathHtml(html??"");const doc=parseDocument(result,{withStartIndices:true,withEndIndices:true});
    for(const n of findAll(n=>n.name==="img"&&v.assets.some(a=>a.partPosition!=null&&n.attribs.src==="/api/files/"+a.fileId),doc.children).reverse())result=result.slice(0,n.startIndex!)+result.slice(n.endIndex!+1);return result;};
  const solution = show("solution") ? projectAttachedSolutionImages(whole(t.solution), v, t.locale) : undefined;
  const visibleHtml = [t.statement, ...(show("answer") ? [whole(t.answer)] : []), ...(show("hint") ? [t.hint] : []), ...(solution ? [solution.html] : []), ...(show("markScheme") ? [whole(t.markScheme)] : [])].join("\n");
  return { id: v.id, unavailable: false, title: anonymousTitle ?? displayTitle(t.title), locale: t.locale, statement: displayMarkup(render(t.statement)),
    ...(show("hint") ? { hint: render(t.hint) } : {}), ...(solution ? { solution: render(solution.html) } : {}),
    ...(show("answer") ? {answer:render(whole(t.answer))} : {}),
    ...(show("markScheme") ? { markScheme: render(whole(t.markScheme)), markSchemeSource: anonymousTitle === undefined ? t.markSchemeSource : undefined, markSchemeText: render(t.markSchemeText ?? ""), markSchemeStatus:internalEditorial ? t.markSchemeStatus : undefined } : {}),
    // Keep all source metadata inside this boundary: hiding it only in JSX still
    // exposes the exam reference in GET, autosave and submit responses.
    ...(anonymousTitle === undefined ? { taskId: v.taskId, source: internalEditorial ? v.source?.name : displaySource(v.source?.name), syllabus: v.syllabus, year: v.year, examSession: v.examSession, paper: v.paper, questionNumber: v.questionNumber } : {}),
    separatePartPrompts: v.source?.name === "Maths4U Original (AI-assisted)",
    assets: v.assets.filter(a => (!a.locale || a.locale === t.locale) && (a.role === "STATEMENT" || (a.role === "ANSWER" && show("answer")) || (a.role === "HINT" && show("hint")) || (a.role === "SOLUTION" && solution && !solution.replaced.has(a.fileId)) || (a.role === "MARK_SCHEME" && show("markScheme")))
      && !(a.file.mimeType.startsWith("image/") && ["\"", "'"].some(q => visibleHtml.includes(`src=${q}/api/files/${a.fileId}${q}`))))
      .map((a, index) => ({ id: a.fileId, caption: anonymousTitle === undefined ? a.caption : (lang === "en" ? "Question attachment " : "Вложение к условию ") + (index + 1), role: a.role, mimeType: a.file.mimeType, partPosition:a.partPosition })),
    parts: v.parts.map(p => {
      const pt = localized(p.texts, lang);
      const plainAnswer = p.kind === "NUMERIC" ? String(p.numericAnswer) : p.acceptedAnswers.map(a => a.value).join(" / ");
      const statisticsChart=p.kind==="SHORT" ? statisticsFromAcceptedAnswer(p.acceptedAnswers[0]?.value) : undefined;
      const probabilityDiagram=p.kind==="SHORT" ? probabilityFromAcceptedAnswer(p.acceptedAnswers[0]?.value) : undefined;
      const drawing=p.kind==="SHORT" ? drawingFromAcceptedAnswer(p.acceptedAnswers[0]?.value) : undefined;
      const answerRequirement = p.kind === "SHORT" ? readAnswerRequirement(p.acceptedAnswers[0]?.value) : undefined;
      const answer = pt.answer || plainAnswer.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
      // This reviewed teaching family stores the full marking labels privately.
      // Its assignment input must not disclose an as-yet unknown eigenvalue.
      const prompt = v.sourceUid?.startsWith("M4U-9231-MAT2-V2-")
        ? pt.prompt.replace(/^<p>Non-zero eigenvector for eigenvalue [-+()0-9/.*a-z ]+<\/p>$/, "<p>Non-zero corresponding eigenvector, paired with the preceding eigenvalue</p>")
        : pt.prompt;
      return { id: p.id, kind: p.kind, maxPoints: p.maxPoints, prompt: render(prompt),
        ...(drawing ? {drawing} : {}),
        ...(answerRequirement ? { answerRequirement } : {}),
        ...(probabilityDiagram ? {probabilityDiagram} : {}),
        ...(statisticsChart ? {statisticsChart} : {}),
        ...(p.kind === "NUMERIC" && isPure1ShortUid(v.sourceUid) ? {answerFormat:"number-or-fraction" as const} : {}),
        ...(show("answer") ? { answer: render(answer) } : {}), ...(show("markScheme") ? { rubric: render(pt.rubric) } : {}),
        ...(show("markScheme") ? {markScheme:render(pt.markScheme ?? ""),markSchemeText:render(pt.markSchemeText ?? ""),markSchemeSource:anonymousTitle === undefined ? pt.markSchemeSource : undefined,markSchemeStatus:internalEditorial ? pt.markSchemeStatus : undefined} : {}),
        options: p.options.map(o => ({ id: o.id, text: render(localized(o.texts, lang).text), ...(show("answer") ? { correct: o.correct } : {}) })) };
    }) };
}
// A server-only capability. Existing editor/import callers cannot accidentally
// publish or revise teacher-authoring identities outside their review workflow.
export const teacherAuthoringVersionPermit = Symbol("teacher-authoring-version");
export async function createTaskVersion(tx: Prisma.TransactionClient, actor: Actor, data: TaskInput, taskId?: string, authoringPermit?: typeof teacherAuthoringVersionPermit) {
  if(taskId) await requireVisibleTasks(actor,[taskId],tx);
  ensure(isAdmin(actor) || !/^Cambridge(?: International)?$/i.test(data.examBoard ?? "") && !/^Cambridge(?: International)?$/i.test(data.source ?? ""),403,"FORBIDDEN");
  if (taskId) {
    await tx.$queryRaw`SELECT id FROM Task WHERE id = ${taskId} FOR UPDATE`;
    const task = await tx.task.findUnique({ where: { id: taskId } });
    ensure(task && !hiddenMaterial(actor, task) && (task.ownerId === actor.id || isAdmin(actor)), 404, "NOT_FOUND");
    const authored = await tx.taskAuthoring.findFirst({ where: { OR: [{ taskId }, { publicTaskId: taskId }] }, select: { taskId: true } });
    ensure(!authored || authoringPermit === teacherAuthoringVersionPermit, 403, "AUTHORING_WORKFLOW_REQUIRED");
    if (authored?.taskId === taskId) ensure(data.visibility === "PRIVATE" && !data.featureKey, 403, "AUTHORING_TASK_IS_PRIVATE");
  }
  for (const asset of data.assets) {
    const file = await tx.storedFile.findUnique({ where: { id: asset.fileId } });
    ensure(file && !file.deletedAt && (file.ownerId === actor.id || isAdmin(actor)), 400, "INVALID_FILE");
    ensure(!await tx.answerFile.findUnique({ where: { fileId: asset.fileId } }), 400, "SUBMISSION_FILE_IS_PRIVATE");
  }
  const source = data.source ? await tx.source.upsert({ where: { name: data.source }, create: { name: data.source }, update: {} }) : null;
  const task = taskId ? await tx.task.update({ where: { id: taskId }, data: { visibility: data.visibility, featureKey: data.featureKey } })
    : await tx.task.create({ data: { ownerId: actor.id, visibility: data.visibility, featureKey: data.featureKey } });
  const last = await tx.taskVersion.aggregate({ where: { taskId: task.id }, _max: { number: true } });
  await tx.taskTopic.deleteMany({ where: { taskId: task.id } });
  await tx.taskTopic.createMany({ data: [...new Set(data.topicIds)].map(topicId => ({ taskId: task.id, topicId })) });
  const version = await tx.taskVersion.create({ data: {
    taskId: task.id, number: (last._max.number ?? 0) + 1, difficulty: data.difficulty, sourceId: source?.id,
    difficultyKnown: data.difficultyKnown, materialCategory: data.materialCategory,
    syllabus: data.syllabus, examBoard: data.examBoard, year: data.year, examSession: data.examSession, paper: data.paper, questionNumber: data.questionNumber,
    sourceReference:data.sourceReference, sourceUid:data.sourceUid, component:data.component, seriesCode:data.seriesCode, qualification:data.qualification,
    texts: { create: data.texts }, assets: { create: data.assets },
    parts: { create: data.parts.map((p, position) => ({ position, kind: p.kind, maxPoints: p.maxPoints, caseSensitive: p.caseSensitive,
      numericAnswer: p.numericAnswer, tolerance: p.tolerance, texts: { create: p.texts }, acceptedAnswers: { create: p.acceptedAnswers.map(value => ({ value })) },
      options: { create: p.options.map((o, position) => ({ position, correct: o.correct, texts: { create: o.texts } })) } })) },
  }, include: versionInclude });
  const policy = await quarantineImportedTask(tx, task.id);
  return { ...version, task: policy };
}
export async function saveTask(actor: Actor, input: unknown, taskId?: string) {
  teacher(actor);
  const data = taskSchema.parse(input);
  // Library publication and paid content are centrally moderated.
  if (!isAdmin(actor)) ensure(data.visibility === "PRIVATE" && !data.featureKey, 403, "ADMIN_PUBLICATION_REQUIRED");
  return transaction(async tx => { await lockUser(tx, actor.id); return createTaskVersion(tx, actor, data, taskId); });
}
export async function library(actor: Actor | null, lang: string, query = "") {
  const rows = await db().task.findMany({ where: { archivedAt: null, ...archiveWhere(actor),
    OR: [{ visibility: "PUBLIC" }, ...(actor && isTeacher(actor) ? [{ ownerId: actor.id }, ...(isAdmin(actor) ? [{}] : [])] : [])],
    versions: query ? { some: { texts: { some: { title: { contains: query } } } } } : undefined,
  }, take: 100, orderBy: { createdAt: "desc" }, include: { versions: { orderBy: { number: "desc" }, take: 1, include: versionInclude }, topics: { include: { topic: { include: { texts: true } } } } } });
  return Promise.all(rows.map(async t => {
    const allowed = canUseTeacherLibrary(actor) || actor?.id === t.ownerId || !t.featureKey || (actor && await hasFeature(actor, t.featureKey));
    const v = t.versions[0];
    return { id: t.id, title: displayTitle(localized(v.texts, lang).title), locked: !allowed, featureKey: t.featureKey,
      editable: !!actor && (isAdmin(actor) || t.ownerId === actor.id),
      topics: t.topics.map(x => localized(x.topic.texts, lang).title), version: allowed ? publicVersion(v, lang) : null };
  }));
}
export function editableVersion(v: Version) {
  return { difficulty: v.difficulty, difficultyKnown: v.difficultyKnown, materialCategory: v.materialCategory, source: v.source?.name, syllabus: v.syllabus ?? undefined, examBoard: v.examBoard ?? undefined, year: v.year ?? undefined,
    examSession: v.examSession ?? undefined, paper: v.paper ?? undefined, questionNumber: v.questionNumber ?? undefined,
    sourceReference:v.sourceReference ?? undefined, sourceUid:v.sourceUid ?? undefined, component:v.component ?? undefined, seriesCode:v.seriesCode ?? undefined, qualification:v.qualification ?? undefined,
    texts: v.texts.map(t => ({ ...t, answer:t.answer ?? "", markScheme: t.markScheme ?? "", markSchemeSource: t.markSchemeSource ?? "",markSchemeText:t.markSchemeText ?? "" })),
    assets: v.assets.map(a => ({ fileId: a.fileId, locale: a.locale ?? undefined, role: a.role, caption: a.caption,partPosition:a.partPosition })),
    parts: v.parts.map(p => ({ ...p, texts:p.texts.map(t=>({...t,markScheme:t.markScheme ?? "",markSchemeSource:t.markSchemeSource ?? "",markSchemeText:t.markSchemeText ?? ""})), numericAnswer: p.numericAnswer ?? undefined, acceptedAnswers: p.acceptedAnswers.map(a => a.value), options: p.options.map(o => ({ correct: o.correct, texts: o.texts })) })) };
}

export async function editorTask(actor: Actor, id: string) {
  teacher(actor);
  await requireVisibleTasks(actor,[id]);
  const t = await db().task.findUnique({ where: { id }, include: { topics: true, versions: { take: 1, orderBy: { number: "desc" }, include: versionInclude } } });
  ensure(t && !hiddenMaterial(actor, t) && (t.ownerId === actor.id || isAdmin(actor)), 404, "NOT_FOUND");
  return t;
}

export async function exportTask(actor: Actor, id: string) {
  const task = await editorTask(actor,id), version = task.versions[0];
  return { project: "arena", records: [{ id: task.id, version: version.number, material: taskSchema.parse({ ...editableVersion(version), visibility:task.visibility, featureKey:task.featureKey, topicIds:task.topics.map(t=>t.topicId) }) }] };
}

export function renderArchiveMarkScheme(raw: string) {
  return renderContent(prepareArchiveMarkSchemeHtml(raw)).replace(/<img\b[^>]*>/gi, "");
}
