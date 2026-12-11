import { z } from "zod";
import { studyCheckSolution, studyExampleSolution, studyLayout } from "./authored-study";
import { basketSelection, taskPermission } from "./catalog";
import { classroomQuestionSlides, isExplorerBlock, type ClassroomDeck, type ClassroomQuestion, type ClassroomSlide } from "./classroom-presentation-model";
import { localized, renderContent } from "./content";
import { approvedWhere } from "./content-access";
import { ensure } from "./errors";
import { availableLesson, requirePresentationStaff } from "./presentations";
import { db } from "./prisma";
import { publicLearningTopic } from "./public-learning-topic";
import { isExamQuestion, usesExamQuestionViewer } from "./question-viewer-model";
import type { Actor } from "./security";
import { questionsForTopic } from "./square-content";
import { visibleSquareMappings } from "./square-learning";
import type { QuadraticTopic, SquareExample } from "./square-model";
import type { StudyCheck, StudyLesson } from "./study-lesson-model";

const recordId = z.string().min(1).max(191).regex(/^[a-zA-Z0-9_-]+$/);

function checkpointSlides(check: StudyCheck, title: string, minutes: number): ClassroomSlide[] {
  return [
    { id: check.id, title, minutes, kind: "text", html: check.prompt,
      options: check.fields.flatMap(field => field.options ? [{ label: field.label, choices: Object.values(field.options) }] : []) },
    ...(check.solutionAvailable ? [{
      id: check.id + "-solution", title: title + " · solution", kind: "solution" as const,
      source: { kind: "check" as const, ref: check.id },
    }] : []),
  ];
}

export function classroomLessonSlides(summary: string, layout: { study: StudyLesson; examples: SquareExample[] },
  homework: { question: ClassroomQuestion; href: string } | undefined, practiceHref: string): ClassroomSlide[] {
  const required = layout.study.sections.filter(section => section.requirementStatus !== "optional" && section.level === "core");
  const sections = required.length ? required : layout.study.sections;
  const blocks = sections.flatMap(section => section.blocks);
  const explorer = blocks.find(block => block.kind === "frictionLab" || block.kind === "generalMotionLab" ||
    block.kind === "momentumLab" || block.kind === "workEnergyLab" || block.kind === "powerLab") ?? blocks.find(isExplorerBlock);
  const connected = blocks.find(block => block.kind === "connectedLab");
  const furtherCalculus = blocks.find(block => block.kind === "furtherCalculusLab");
  const explanation = blocks.find(block => block.kind === "key") ?? blocks.find(block => block.kind === "text");
  const worked = blocks.find(block => block.kind === "example");
  const exampleIndex = worked?.index ?? 0, example = layout.examples[exampleIndex];
  const checks = blocks.filter((block): block is StudyCheck & { kind: "check" } =>
    block.kind === "check" && !block.followUp);
  const pause = checks.find(check => /stop.and.think/i.test(check.title ?? "")) ?? (checks.length > 1 ? checks[0] : undefined);
  const practice = checks.findLast(check => check.id !== pause?.id);

  return [
    { id: "objectives", title: "Learning objectives", minutes: 3, kind: "text", html: renderContent(summary) },
    { id: "explanation", title: "Short explanation", minutes: explorer ? 4 : 8, kind: "text",
      html: explanation && "html" in explanation ? explanation.html : sections[0]?.intro ?? renderContent(summary),
      ...((explanation?.kind === "key") && { figure: explanation.figure }) },
    ...(explorer ? [{ id: "explore", title: "Explore the model", minutes: 4, kind: "explorer" as const, block: explorer }] : []),
    ...blocks.flatMap(block => (block.kind === "indicesIILab" || block.kind === "equationsLab" || block.kind === "inequalitiesLab") && block !== explorer
      ? [{ id: "explore-"+block.lab, title: block.title, minutes: 4, kind: "explorer" as const, block }] : []),
    ...(connected && connected !== explorer ? [{ id: "explore-connected", title: "Explore the connected particles", minutes: 4,
      kind: "explorer" as const, block: connected }] : []),
    ...(furtherCalculus && furtherCalculus !== explorer ? [{ id: "explore-further-calculus", title: "Explore the further calculus model", minutes: 4,
      kind: "explorer" as const, block: furtherCalculus }] : []),
    ...(example ? [{
      id: "example", title: "Worked example", note: example.title, minutes: 8, kind: "text" as const, html: example.question,
    }, {
      id: "example-solution", title: "Worked example · solution", kind: "solution" as const,
      source: { kind: "example" as const, ref: String(exampleIndex) },
    }] : []),
    ...(pause ? checkpointSlides(pause, "Stop and think", 5) : []),
    ...(practice ? checkpointSlides(practice, "Independent practice", 12) : []),
    ...(homework ? classroomQuestionSlides(homework.question, "Homework", { href: homework.href, minutes: 4 })
      : [{ id: "homework", title: "Homework", minutes: 4, kind: "text" as const, html: "", href: practiceHref }]),
  ];
}

async function publishedLesson(actor: Actor, lessonId: string) {
  await availableLesson(db(), actor, lessonId);
  const topic = await publicLearningTopic(lessonId);
  ensure(topic?.packageKey, 404, "NOT_FOUND");
  return topic;
}

async function classroomHomework(topic: QuadraticTopic) {
  const visible = await visibleSquareMappings(null, topic);
  const questions = questionsForTopic(topic.key, topic.version).filter(q => visible.has(q.id) && !q.variant_index);
  const question = questions.find(isExamQuestion) ?? questions.at(-1);
  if (!question) return;
  const versionId = visible.get(question.id)!;
  const version = await db().taskVersion.findUnique({ where: { id: versionId }, select: { taskId: true } });
  if (!version) return;
  const inExam = isExamQuestion(question) && usesExamQuestionViewer(topic);
  const href = topic.path + "?" + new URLSearchParams({ [inExam ? "exam" : "item"]: question.id }) + (inExam ? "#challenge" : "#practice");
  return { question: { taskId: version.taskId, versionId, title: question.title }, href };
}

export async function classroomLesson(actor: Actor, lessonId: string): Promise<ClassroomDeck> {
  const topic = await publishedLesson(actor, lessonId);
  const layout = studyLayout(lessonId, topic.version, false);
  ensure(layout, 404, "NOT_FOUND");
  const slides = classroomLessonSlides(topic.summary, layout, await classroomHomework(topic), topic.path + "#practice");
  return { title: topic.title, back: topic.path, lesson: { id: lessonId, version: topic.version },
    minutes: slides.reduce((total, slide) => total + (slide.minutes ?? 0), 0), slides };
}

export async function classroomLessonSolution(actor: Actor, lessonId: string, input: unknown) {
  const topic = await publishedLesson(actor, lessonId);
  const data = z.object({ version: z.string().max(100), kind: z.enum(["example", "check"]), ref: recordId }).strict().parse(input);
  ensure(data.version === topic.version, 409, "QUESTION_CHANGED");
  const steps = data.kind === "example" && /^\d{1,3}$/.test(data.ref) ? studyExampleSolution(lessonId, Number(data.ref), topic.version) : undefined;
  const html = data.kind === "check" ? studyCheckSolution(lessonId, data.ref, topic.version) :
    steps?.length ? "<ol>" + steps.map(step => "<li>" + step + "</li>").join("") + "</ol>" : undefined;
  ensure(html, 404, "NOT_FOUND");
  return { html, assets: [] };
}

export async function classroomSelection(actor: Actor, input: unknown, lang: string): Promise<ClassroomDeck> {
  requirePresentationStaff(actor);
  const { taskId, versionId } = z.object({ taskId: recordId.optional(), versionId: recordId.optional() }).strict().parse(input);
  ensure(!!taskId === !!versionId, 400, "INVALID_INPUT");
  const ids = taskId ? [taskId] : (await basketSelection(actor)).taskIds;
  const tasks = await db().task.findMany({
    where: { AND: [{ id: { in: ids }, archivedAt: null, examArchivedAt: null, ...approvedWhere }, await taskPermission(actor)] },
    select: { id: true, versions: { orderBy: { number: "desc" }, take: 1, select: { id: true, texts: { select: { title: true, locale: true } } } } },
  });
  const byId = new Map(tasks.map(task => [task.id, task.versions[0]]));
  const questions = ids.flatMap(id => {
    const version = byId.get(id);
    return version ? [{ taskId: id, versionId: version.id, title: localized(version.texts, lang).title }] : [];
  });
  ensure(questions.length, 404, "NOT_FOUND");
  ensure(questions.length === ids.length, 409, "TASK_UNAVAILABLE");
  ensure(!versionId || questions[0].versionId === versionId, 409, "QUESTION_CHANGED");
  return { title: taskId ? questions[0].title : "Selected questions", back: "/library",
    slides: questions.flatMap((question, index) => classroomQuestionSlides(question, "Question " + (index + 1))) };
}
