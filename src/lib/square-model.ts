import type { StudyLesson } from "./study-lesson-model";
import { nextReview, type ReviewState } from "./pure1-review-policy.mjs";
export const squarePath = "/courses/maths4u-9709-p1/topics/orig_quadratics_completing_square";
export const squareLessonId = "orig_quadratics_completing_square";
export const squareVersion = "2026-11-05.1";
export type QuadraticTopic = { key: string; code: string; lessonId: string; path: string; title: string; summary: string; version: string; sourceProject: string; storage: string; api: string; packageKey?: string; compatibleVersions?: string[]; previousBankVersion?: string; revisedQuestions?: string[]; retiredQuestions?: string[] };
export const quadraticTopics: QuadraticTopic[] = [
  { key: "equations", code: "EQ", lessonId: "orig_quadratics_factorisation", title: "Equations, factorisation and valid roots", summary: "Choose a method, keep every valid root and check the original equation." },
  { key: "completing-square", code: "CS", lessonId: squareLessonId, title: "Completing the square", summary: "Turn a quadratic into a form that tells you its vertex, roots and range." },
  { key: "discriminant", code: "DR", lessonId: "orig_quadratics_roots", title: "Discriminant, parameters and tangency", summary: "Count real roots, handle exceptional parameter values and locate tangents." },
  { key: "inequalities", code: "IN", lessonId: "orig_quadratics_inequalities", title: "Quadratic inequalities and constraints", summary: "Find the whole solution set, including the right boundaries and restrictions." },
  { key: "simultaneous", code: "SY", lessonId: "orig_quadratics_simultaneous", title: "Linear and quadratic simultaneous equations", summary: "Find every matched pair and connect algebra with intersections and tangency." },
].map(t => ({ ...t, path: "/courses/maths4u-9709-p1/topics/" + t.lessonId, version: t.code === "CS" ? squareVersion : "2026-11-05.quadratics.1", sourceProject: t.code === "CS" ? "arena-original-square" : "arena-original-quadratics-20261105", storage: t.code === "CS" ? "maths4u.square" : "maths4u.quadratics." + t.key, api: t.code === "CS" ? "learning/square" : "learning/quadratics/" + t.key }));
export function quadraticTopic(key = "completing-square") { const t = quadraticTopics.find(t => t.key === key); if (!t) throw Error("UNKNOWN_QUADRATICS_TOPIC"); return t; }
export type SquareField = { answerRequirement?: import("./answer-requirement").AnswerRequirement; mechanicsInput?:import("./mechanics-answer-spec").MechanicsInput; key: string; label: string; type: string; variables?: string[]; options?: Record<string, string>; dimension?: number; complex?: true; pgf?: true; rows?: number; columns?: number; vectorMode?: "direction"|"unit"; geometry?: "line"|"plane"; constantKind?: "pi"|"log"|"exp"; graph_estimate?: true; graphReading?: "value" | "roots"; orderedValues?: true; sketchFeature?: "number" | "roots" | "pair"; factor_variable?: string; significantFigures?: 3; decimalPlaces?: 0 | 1 | 2 | 4; classroom?: import("./igcse-number-input").ClassroomAnswerKind; vectorComponents?: true; simplifiedSurd?: true; indexMonomial?: true; exponentialSequence?: true; algebraicForm?: import("./exact-answer").AlgebraicAnswerForm; mixedNumber?: import("./mixed-number").MixedNumberFormat; drawing?: import("./transformation-drawing").DrawingGrid; probabilityDiagram?: import("./igcse-probability-answer").ProbabilityDiagram; statisticsChart?: import("./igcse-statistics-chart").StatisticsChart };
export type SquareQuestionSummary = { uid: string; family: string; title: string; collection: string; variantIndex?: number; marks: number; manual: boolean };
export type SquareQuestion = SquareQuestionSummary & { prompt: string; fields: SquareField[]; partMarks?: { label: string; marks: number }[]; rotationGrid?: { extent: number; step: number; file: string; description: string; controls: string[]; prompt: string; hintLine?: { centre: number[]; source: number[] } } };
export type SquareExample = { title: string; question: string; solution: string; steps?: string[] };
export type SquareLesson<Q extends SquareQuestionSummary = SquareQuestion> = { version: string; topic: QuadraticTopic; title: string; summaryHtml?: string; notes: string; examples: SquareExample[]; study?: StudyLesson; initialUid?: string; unavailableItem?: boolean; relatedWritten?: {href:string; title:string}[]; initialExamUid?: string; questions: Q[]; practicePaper?: number; draft?:boolean; navigation?:{directionPath:string;directionTitle:string;coursePath:string;courseTitle:string;courseCode?:string;chapterTitle:string;chapterPath?:string;topics:{key:string;title:string;path:string}[]} };
export const igcsePaperNumbers = [1, 2, 3, 4] as const;
const igcseCalculatorPapers = [3, 4] as const;
const igcseExtendedPapers = [2, 4] as const;
const equationsCoreLessons: Record<string,string|undefined> = {
  fractional:"linear",quadratic:"linear",nonlinear:"linear-simultaneous","advanced-formulae":"formulae",
};
const coordinateCoreLessons: Record<string,string|undefined> = {
  "coordinate-gradients":"grid-gradients", "midpoint-length":"coordinates", "general-form-lines":"equations",
  perpendicular:"parallel", "perpendicular-bisectors":"parallel",
};
const geometryCoreLessons: Record<string,string|undefined> = {
  "similar-areas-volumes":"similar-lengths", "solid-symmetry":"plane-symmetry",
  "circle-angle-theorems":"circle-core-theorems", "circle-chords-tangents":"circle-core-theorems",
};
function calculatorChapterPaperPractice(topic: QuadraticTopic) {
  return topic.packageKey === "0580-number-calculator" && topic.version === "1.1.0";
}
function extendedOnlyPaperPractice(topic: QuadraticTopic) {
  return topic.version === "1.1.0"
    && (topic.packageKey === "0580-number-exponential-growth-decay" || topic.packageKey === "0580-number-surds"
      || topic.packageKey === "0580-algebraic-fractions" || topic.packageKey === "0580-algebra-proportion"
      || topic.packageKey === "0580-differentiation" || topic.packageKey === "0580-functions");
}
export function igcsePaperOptions(topic: QuadraticTopic) {
  if (calculatorChapterPaperPractice(topic)) return igcseCalculatorPapers;
  if (extendedOnlyPaperPractice(topic)) return igcseExtendedPapers;
  return igcsePaperNumbers;
}
export function igcsePaperPracticeNumber(topic: QuadraticTopic, paper: typeof igcsePaperNumbers[number]) {
  if (calculatorChapterPaperPractice(topic) && (paper === 1 || paper === 2)) return igcseCalculatorPapers[paper-1];
  if (extendedOnlyPaperPractice(topic) && (paper === 1 || paper === 3)) return igcseExtendedPapers[(paper-1)/2];
  return paper;
}
export function igcsePaperFilter(topic: QuadraticTopic) {
  switch (topic.packageKey) {
    case "0580-number-standard-form": return topic.version !== "1.0.0" ? "Standard form paper practice" : undefined;
    case "0580-number-estimation": return topic.version !== "1.0.0" ? "Estimation paper practice" : undefined;
    case "0580-number-limits-of-accuracy": return topic.version !== "1.0.1" ? "Limits of accuracy paper practice" : undefined;
    case "0580-number-ratio-proportion": return topic.version !== "1.0.1" ? "Ratio and proportion paper practice" : undefined;
    case "0580-number-rates": return topic.version !== "1.0.0" ? "Rates paper practice" : undefined;
    case "0580-number-percentages": return topic.version === "1.1.0" ? "Percentages paper practice" : undefined;
    case "0580-number-calculator": return calculatorChapterPaperPractice(topic) ? "Calculator paper practice" : undefined;
    case "0580-number-time": return topic.version === "1.1.0" ? "Time paper practice" : undefined;
    case "0580-number-money":
      return topic.version === "1.1.0" && /-(?:totals-and-change|exchange-rates)$/.test(topic.lessonId)
        ? "Money paper practice" : undefined;
    case "0580-number-exponential-growth-decay":
      return extendedOnlyPaperPractice(topic) ? "Exponential growth and decay paper practice" : undefined;
    case "0580-number-surds":
      return extendedOnlyPaperPractice(topic) ? "Surds paper practice" : undefined;
    case "0580-algebra-introduction":
      return topic.version === "1.1.0" ? "Introduction to algebra paper practice" : undefined;
    case "0580-algebraic-manipulation":
      return topic.version === "1.1.0" ? "Algebraic manipulation paper practice" : undefined;
    case "0580-algebraic-fractions":
      return extendedOnlyPaperPractice(topic) ? "Algebraic fractions paper practice" : undefined;
    case "0580-algebra-indices-ii":
      return topic.version === "1.1.0" ? "Indices II paper practice" : undefined;
    case "0580-algebra-equations":
      return topic.version === "1.1.0" ? "Equations and formulae paper practice" : undefined;
    case "0580-algebra-inequalities":
      return topic.version === "1.1.0" ? "Inequalities paper practice" : undefined;
    case "0580-sequences":
      return topic.version === "1.1.0" ? "Sequences paper practice" : undefined;
    case "0580-algebra-proportion":
      return extendedOnlyPaperPractice(topic) ? "Direct and inverse proportion paper practice" : undefined;
    case "0580-algebra-practical-graphs":
      return topic.version === "1.1.0" ? "Practical graphs paper practice" : undefined;
    case "0580-algebra-graphs-functions":
      return topic.version === "1.1.0" ? "Graphs of functions paper practice" : undefined;
    case "0580-algebra-sketching-curves":
      return topic.version === "1.1.0" ? "Sketching curves paper practice" : undefined;
    case "0580-differentiation":
      return extendedOnlyPaperPractice(topic) ? "Differentiation paper practice" : undefined;
    case "0580-functions":
      return extendedOnlyPaperPractice(topic) ? "Functions paper practice" : undefined;
    case "0580-coordinate-geometry":
      return topic.version === "1.2.0" ? "Coordinate geometry paper practice" : undefined;
    case "0580-geometry":
      return topic.version === "1.1.0" ? "Geometry paper practice" : undefined;
    case "0580-mensuration":
      return /^1\.3\.[01]$/.test(topic.version) ? "Mensuration paper practice" : undefined;
    case "0580-trigonometry":
      return topic.version === "1.1.0" ? "Trigonometry paper practice" : undefined;
    case "0580-statistics":
      return topic.version === "1.1.0" ? "Statistics paper practice" : undefined;
    case "0580-probability":
      return topic.version === "1.1.0" ? "Probability paper practice" : undefined;
    case "0580-transformations-vectors":
      return topic.version === "1.1.0" ? "Transformations and vectors paper practice" : undefined;
  }
}
export function restrictedPaperPractice(topic: QuadraticTopic): { papers: readonly number[]; fallback?: string } | undefined {
  if (calculatorChapterPaperPractice(topic)) return { papers: igcseCalculatorPapers };
  if (extendedOnlyPaperPractice(topic)) return { papers: igcseExtendedPapers };
  if (topic.packageKey === "0580-algebra-indices-ii" && topic.version === "1.1.0") {
    if (topic.lessonId.endsWith("-algebraic-fractional"))
      return { papers: igcseExtendedPapers, fallback: "igcse-0580-indices-ii-zero-negative-powers" };
    if (topic.lessonId.endsWith("-common-base-equations"))
      return { papers: igcseExtendedPapers, fallback: "igcse-0580-indices-ii-direct-index-equations" };
  }
  if (topic.packageKey === "0580-algebra-equations" && topic.version === "1.1.0") {
    const lesson = topic.lessonId.replace("igcse-0580-equations-","");
    const coreLesson = equationsCoreLessons[lesson];
    if (coreLesson) return { papers: igcseExtendedPapers, fallback: "igcse-0580-equations-"+coreLesson };
  }
  if (topic.packageKey === "0580-algebra-inequalities" && topic.version === "1.1.0"
    && /-(?:solving-linear|chained-inequalities|graph-one-boundary|graph-regions)$/.test(topic.lessonId)) {
    return { papers: igcseExtendedPapers, fallback: "igcse-0580-inequalities-bounded-number-line" };
  }
  if (topic.packageKey === "0580-sequences" && topic.version === "1.1.0") {
    const id=topic.lessonId;
    if (id.endsWith("-higher-differences")) return { papers: igcseExtendedPapers, fallback: "igcse-0580-sequences-simple-powers" };
    if (id.endsWith("-exponential")) return { papers: igcseExtendedPapers, fallback: "igcse-0580-sequences-patterns" };
    if (id.endsWith("-combined-sequences")) return { papers: igcseExtendedPapers, fallback: "igcse-0580-sequences-linear-nth" };
  }
  if (topic.packageKey === "0580-algebra-practical-graphs" && topic.version === "1.1.0"
    && /-(?:speed|tangents)$/.test(topic.lessonId)) {
    return { papers: igcseExtendedPapers, fallback: "igcse-0580-practical-graphs-distance" };
  }
  if (topic.packageKey === "0580-algebra-graphs-functions" && topic.version === "1.1.0"
    && /-(?:cubic-plots|fractional-power-plots|exponential-plots)$/.test(topic.lessonId)) {
    return { papers: igcseExtendedPapers, fallback: "igcse-0580-graphs-functions-graphical-equations" };
  }
  if (topic.packageKey === "0580-algebra-sketching-curves" && topic.version === "1.1.0"
    && /-(?:turning-points|cubics|reciprocals|exponentials)$/.test(topic.lessonId)) {
    return { papers: igcseExtendedPapers, fallback: "igcse-0580-sketch-parabolas" };
  }
  if (topic.packageKey === "0580-coordinate-geometry" && topic.version === "1.2.0") {
    const coreLesson = coordinateCoreLessons[topic.lessonId.replace("igcse-0580-coordinate-","")];
    if (coreLesson) return { papers: igcseExtendedPapers, fallback: "igcse-0580-coordinate-"+coreLesson };
  }
  if (topic.packageKey === "0580-geometry" && topic.version === "1.1.0") {
    const coreLesson = geometryCoreLessons[topic.lessonId.replace("igcse-0580-geometry-","")];
    if (coreLesson) return { papers: igcseExtendedPapers, fallback: "igcse-0580-geometry-"+coreLesson };
  }
  if (topic.packageKey === "0580-mensuration" && /^1\.3\.[01]$/.test(topic.version)) {
    if (topic.lessonId === "igcse-0580-mensuration-sectors")
      return { papers: igcseExtendedPapers, fallback: "igcse-0580-mensuration-circles" };
    if (topic.lessonId === "igcse-0580-mensuration-frustum")
      return { papers: igcseExtendedPapers, fallback: "igcse-0580-mensuration-solids" };
  }
  if (topic.packageKey === "0580-trigonometry" && topic.version === "1.1.0"
    && !/-(?:pythagoras|right-triangle-ratios|bearings-and-two-dimensions)$/.test(topic.lessonId)) {
    return { papers:igcseExtendedPapers, fallback:"igcse-0580-trigonometry-"+
      (topic.lessonId.endsWith("-three-dimensional-trigonometry") ? "pythagoras" : "right-triangle-ratios") };
  }
  if (topic.packageKey === "0580-statistics" && topic.version === "1.1.0"
    && /^igcse-0580-statistics-(?:quartiles-and-spread|grouped-data|cumulative-frequency|percentiles-from-graphs|histograms)$/.test(topic.lessonId)) {
    return {papers:igcseExtendedPapers,fallback:"igcse-0580-statistics-data-and-tables"};
  }
  if (topic.packageKey === "0580-probability" && topic.version === "1.1.0"
    && /^igcse-0580-prob-(?:extended-venn|trees-without-replacement|conditional-groups|conditional-trees)$/.test(topic.lessonId)) {
    return {papers:igcseExtendedPapers,fallback:"igcse-0580-prob-single-events"};
  }
  if (topic.packageKey === "0580-transformations-vectors" && topic.version === "1.1.0"
    && !/^igcse-0580-tv-(?:translations|reflections|rotations|positive-enlargements)$/.test(topic.lessonId)) {
    return {papers:igcseExtendedPapers,fallback:"igcse-0580-tv-translations"};
  }
  if (topic.packageKey === "0580-algebraic-manipulation" && topic.version === "1.1.0"
    && /-(?:extended-products|grouping-identities|quadratic-cubic-factors|complete-square)$/.test(topic.lessonId))
    return { papers: igcseExtendedPapers, fallback: "igcse-0580-manipulation-common-factors" };
  if (topic.packageKey === "0580-number-standard-form" && /-(?:multiply-divide|add-subtract)$/.test(topic.lessonId))
    return { papers: [2, 3, 4], fallback: "igcse-0580-standard-form-large-numbers" };
  if (topic.packageKey === "0580-number-limits-of-accuracy" && /-(?:sums-products|quotients-decisions)$/.test(topic.lessonId))
    return { papers: [2, 4], fallback: "igcse-0580-bounds-error-intervals" };
  if (topic.packageKey === "0580-number-percentages" && /-(?:reverse|successive)$/.test(topic.lessonId))
    return { papers: [2, 4], fallback: "igcse-0580-percentages-change-and-points" };
}
export function paperPracticePath(topic: QuadraticTopic, paper: number) {
  const restriction = restrictedPaperPractice(topic);
  return restriction?.fallback && !restriction.papers.includes(paper)
    ? topic.path.replace(topic.lessonId,restriction.fallback) : topic.path;
}
export type CheckEvent = { eventKey: string; uid: string; answers: Record<string, string>; helpUsed: boolean; at: number };
export type CheckResult = { valid: boolean; correct: boolean; fields: Record<string, { correct: boolean; message: string; formatError?: true; intermediateCorrect?:boolean }>; error?: string };
export type Evidence = { eventKey: string; uid: string; family: string; correct: boolean; helpUsed: boolean; at: number; imported?: boolean };
export type SquareSnapshot = { states: Record<string, ReviewState>; seen: Record<string, number>; evidence: Evidence[]; notesRead?: boolean };
export function squareSnapshot(evidence: Evidence[]): SquareSnapshot {
  const states: Record<string, ReviewState> = {}, seen: Record<string, number> = {};
  for (const e of [...evidence].sort((a,b) => a.at - b.at || a.eventKey.localeCompare(b.eventKey))) {
    states[e.family] = nextReview(states[e.family], { at: e.at, correct: e.correct, helpUsed: e.helpUsed });
    // Device history helps choose practice, but cannot certify spaced mastery.
    if (e.imported && states[e.family].streak > 1) states[e.family] = { ...states[e.family], streak: 1, dueAt: e.at + 86400000 };
    seen[e.uid] = Math.max(seen[e.uid] ?? 0, e.at);
  }
  return { states, seen, evidence };
}
export function nextSquareReview<Q extends SquareQuestionSummary>(questions: Q[], snapshot: SquareSnapshot, now = Date.now()) {
  const families = [...new Set(questions.filter(q => q.collection === "short").map(q => q.family))];
  return families.filter(f => snapshot.states[f]?.dueAt <= now).sort((a,b) => Number(snapshot.states[a].correct) - Number(snapshot.states[b].correct) || snapshot.states[a].dueAt - snapshot.states[b].dueAt).map(f =>
    questions.filter(q => q.family === f).sort((a,b) => (snapshot.seen[a.uid] ?? 0) - (snapshot.seen[b.uid] ?? 0) || a.uid.localeCompare(b.uid))[0]);
}
