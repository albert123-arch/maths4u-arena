import {hookeInputLabels,hookeHtml} from './hooke-math-display';
import {mechanicsOwnerQuestion,circularOwnerFeedback} from './mechanics-owner-presentation';
import {mechanicsInput} from "./mechanics-answer-spec";
import { splitIndependentMatrixDisplays } from "./matrix-display";
// Server-only content. Do not import this module into a client component.
import extension from "../../content/original/quadratics-extension-20261105-v1.json";
import lowerSecondaryDiagrams from "../../content/original/0862/practice-diagrams.json";
import stage8Finish from "../../content/original/0862/stage8-finish.json";
import {stage9View} from "./stage9-visuals";
import stage7Rotation from "../../content/original/0862/stage-7-rotation-visuals.json";
import additionalMathsDiagrams from "../../content/original/0606/practice-diagrams.json";
import circularMeasurePracticeDiagrams from "../../content/original/0606/circular-measure-practice-diagrams.json";
import vectorPracticeDiagrams from "../../content/original/0606/vectors-practice-diagrams.json";
import probabilityPracticeDiagrams from "../../content/original/0580/probability-practice-diagrams.json";
import mensurationPracticeDiagrams from "../../content/original/0580/mensuration-practice-diagrams.json";
import trigonometryPracticeDiagrams from "../../content/original/0580/trigonometry-practice-diagrams.json";
import transformationPracticeDiagrams from "../../content/original/0580/transformations-vectors-practice-diagrams.json";
import { quadraticsTeaching } from "./quadratics-notes";
import pack from "../../content/original/completing-square-20261105-v1.json";
import { monicEquationFeedback, lineEquationFeedback, checkExact, checkRoundedDecimalPlaces, checkThreeSignificantFigures, isExpandedPolynomial, isRoundedNumberAnswer, scalarAnswerValue, AnswerVariableError, type ExactField } from "./exact-answer";
import { displayBankFieldLabel, renderContent } from "./content";
import { mathPattern } from "./math-markup.mjs";
import { purePractice } from "./further-practice";
import { type SquareLesson, type SquareQuestion, type SquareQuestionSummary, type CheckResult, squareVersion, quadraticTopic, type QuadraticTopic, restrictedPaperPractice, igcsePaperFilter } from "./square-model";
import type { MarkingRow, SupportKind } from "./question-support-model";
import { packageQuestions, packageTeaching, packageTopic } from "./content-package-content";
import { legacyQuadraticsStudy, studyLayout } from "./authored-study";
import { answerFormat, exactValueFeedback } from "./square-presentation";
import { isCoordinateField, isIntervalField, rangeOutputs } from "./answer-notation";
import { fourPlaceFeedback, needsFourPlaceFeedback } from "./s1-answer-precision";
import { lessonAnswerInput, lessonAnswerPrecision, type LessonPrecision } from "./lesson-answer-precision";
import { gradeRequiredAnswer } from "./answer-requirement";
import { isExamQuestion, usesExamQuestionViewer } from "./question-viewer-model";
import { gradeTransformationDrawing } from "./transformation-drawing";
import { gradeProbabilityDiagram } from "./igcse-probability-answer";
import { gradeStatisticsChart } from "./igcse-statistics-chart";
import { mixedNumberFeedback } from "./mixed-number";
import { projectSolutionImages } from "./solution-image-display";

type Criterion = { marks: number; code: string; description_html: string; guidance_html?: string };
export type SourceQuestion = { id: string; family_uid: string; title: string; collection: string; prompt_html: string; hint_html: string; solution_html: string; answer_html: string; marks: number; difficulty: number; variant_index?: number; revisedBank?: boolean; paperNumbers?: number[]; fields: ExactField[]; precisionPolicy?: LessonPrecision; marking_criteria?: Criterion[]; parts?: { label: string; marking_criteria: Criterion[] }[]; provenance?: { type: string; past_paper_reference: unknown } };
/** Named proof checkpoints do not replace the complete written argument. */
export function usesWrittenPractice(q: Pick<SourceQuestion,"id"|"collection"|"prompt_html">) {
  return q.collection === "exam" || q.collection === "mixed" || /sketch|explain|justify/i.test(q.prompt_html) || (q.id.startsWith("M4U-9231-ODE-V2-") || q.id.startsWith("M4U-9231-IND-V2-") || q.id.startsWith("M4U-9231-INT-V2-") && /derive|recurrence|by parts/i.test(q.prompt_html) || q.id.startsWith("M4U-9231-CPX-V2-") && /derive|de Moivre|show that|express|using complex|using.*pairing/i.test(q.prompt_html));
}

export function questionCriteria(q: SourceQuestion) { return q.marking_criteria ?? q.parts?.flatMap(p=>p.marking_criteria.map(c=>({...c,code:p.label + " · " + c.code}))) ?? []; }
export const squareQuestions = pack.questions as SourceQuestion[];
if (pack.version !== squareVersion || squareQuestions.length !== 30 || pack.source.is_official_cambridge_material !== false || squareQuestions.some(q => q.provenance && (q.provenance.type !== "original" || q.provenance.past_paper_reference))) throw Error("SQUARE_ORIGINAL_SOURCE_REQUIRED");
export function squareQuestion(uid: string, key = "completing-square", version?: string) { const q = questionsForTopic(key, version).find(q => q.id === uid); if (!q) throw Error("UNKNOWN_SQUARE_QUESTION"); return q; }
export function questionsForTopic(key = "completing-square", version?: string): SourceQuestion[] {
  const supplied=packageQuestions(key,version);if(supplied)return supplied;
  quadraticTopic(key);
  return key === "completing-square" ? squareQuestions : extension.questions.filter(q => q.skill === key) as SourceQuestion[];
}
if (extension.source.is_official_cambridge_material !== false || extension.questions.length !== 122 || extension.questions.some(q => q.provenance?.type !== "original" || q.provenance.past_paper_reference)) throw Error("ORIGINAL_SOURCE_REQUIRED");
function label(f: ExactField) {
  return ({ a: "Multiplier a", h: "Centre h (the form uses x − h)", k: "Constant c outside the square", form_a: "Multiplier A", form_h: "Centre H in A(x − H)² + C", form_k: "Outside term C", x: "x at the maximum", roots: "All roots (or all ordered pairs when requested)", h_values: "All parameter h-values", allowed: "All x-values in part (c)", parameters: "All parameter k-values", argmin: "x at the minimum" } as Record<string,string>)[f.key] ?? f.label;
}
function topicLabel(f: ExactField) {
  return ({
    u_domain: "Allowed values of u", p16: "All real x-roots when p = 16",
    restriction: "Combined allowed x-values in part (a)", first: "Solutions of the first equation",
    second_restriction: "Allowed x-values for the second equation", second: "Solutions of the second equation",
    model: "Quadratic equation for the width w", width_domain: "Allowed widths w",
    intersection: "Intersection equation (equal to zero)", equation: "Quadratic equation after substitution",
    parameters: "All parameter values satisfying the condition", k: "Parameter k", p: "Parameter p", c: "Line intercept c",
    point: "Point of contact (x,y)", points: "All ordered pairs (x,y)", slopes: "All tangent slopes m",
    linear_root: "Root in the exceptional linear case", fixed_root: "Root shared by every parameter value",
    two_roots: "Parameters p giving two distinct real roots", opposite_sides: "Parameters p with roots on opposite sides of 1",
    f: "All x-values for f(x) ≤ 0", g: "All x-values for g(x) > 0", negative: "All x-values for F(x) < 0",
    parameter_roots: "All (parameter, root) pairs", roots: f.type === "choice" ? "Number of distinct real roots" : "All valid real roots",
    form_a: "Multiplier A", form_h: "Centre H in A(x − H)² + C", form_k: "Outside term C",
  } as Record<string,string>)[f.key] ?? f.label;
}
const notes = String.raw`<h2>The idea</h2><p>Completing the square rewrites a quadratic as one squared term plus a constant. It reveals the vertex and helps with exact roots, ranges and parameter questions.</p><p>For \(a\ne0\),</p>\[ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2+c-\frac{b^2}{4a}.\]
<h3>A reliable three-step method</h3><ol><li>Factor out the coefficient of \(x^2\) from the two variable terms.</li><li>Halve the coefficient of \(x\) inside the bracket, square it, then subtract the same amount.</li><li>Multiply the correction by the outside coefficient and simplify. Expand to check.</li></ol>
<h3>Read the completed square</h3><p>In \(y=a(x-h)^2+k\), the vertex is \((h,k)\) and the axis of symmetry is \(x=h\). If \(a>0\), the minimum is \(k\); if \(a<0\), the maximum is \(k\). These statements assume the vertex lies in the allowed domain.</p>
<h3>Exact roots and restricted domains</h3><p>To solve \(a(x-h)^2+k=t\), isolate the square. A positive right-hand side gives two real roots, so keep both signs. Zero gives one repeated root; a negative value gives no real roots.</p><p>On a closed interval, check both endpoints and the vertex if it is inside the interval. Open endpoints require attention: a boundary value may not be attained. For a question about the number of intersections, count only roots in the stated domain.</p>
<h3>Check these common errors</h3><ul><li>\((x+3)^2\) has centre \(-3\), not \(3\).</li><li>The outside multiplier applies to the correction as well as the square.</li><li>A strict inequality excludes its boundary; an equality may add a repeated-root case.</li><li>A range contains \(y\)-values. The domain contains \(x\)-values.</li></ul>`;
const examples = [
  { title: "1 · A fractional shift", question: String.raw`<p>Complete the square in \(2x^2+6x-1\).</p>`, solution: String.raw`<p>First factor out 2 from the variable terms.</p>\[2(x^2+3x)-1=2\left[\left(x+\frac32\right)^2-\frac94\right]-1=2\left(x+\frac32\right)^2-\frac{11}{2}.\]<p>The correction is \(2\times\frac94\). The vertex is \((-\frac32,-\frac{11}{2})\).</p>` },
  { title: "2 · A maximum on a restricted domain", question: String.raw`<p>Find the range of \(g(x)=-2x^2+8x-1\) on \(0\le x\le3\).</p>`, solution: String.raw`\[g(x)=-2(x-2)^2+7.\]<p>The vertex is inside the domain, so the maximum is \(7\). At the endpoints, \(g(0)=-1\) and \(g(3)=5\). The range is \([-1,7]\), with both endpoints included.</p>` },
  { title: "3 · Keep both exact roots", question: String.raw`<p>Solve \(3x^2-12x+5=0\) by completing the square.</p>`, solution: String.raw`\[3(x-2)^2-7=0\quad\Longrightarrow\quad(x-2)^2=\frac73.\]\[x=2\pm\sqrt{\frac73}=2\pm\frac{\sqrt{21}}3.\]<p>There are two roots. Enter both, for example <strong>{2-sqrt(21)/3, 2+sqrt(21)/3}</strong>. A decimal approximation is not an exact answer.</p>` },
  { title: "4 · Count intersections within the domain", question: String.raw`<p>For \(f(x)=(x-2)^2+1\), \(0\le x\le5\), find all levels \(t\) giving two distinct solutions of \(f(x)=t\).</p>`, solution: String.raw`<p>The vertex level is \(1\); it gives only one solution. The left branch reaches \(f(0)=5\), and the right branch reaches \(f(5)=10\). Both branches meet the level precisely when \(1<t\le5\). At \(t=5\), the roots \(0\) and \(4\) both belong to the domain.</p>` },
];
const lowerSecondaryFigures: Record<string, { src: string; alt: string; width: number; height: number }> = lowerSecondaryDiagrams;
const rotationGrids: Record<string, Omit<NonNullable<SquareQuestion["rotationGrid"]>,"prompt" | "hintLine"> & {
  rotation?: { angle: number; centre: number[]; source: number[] };
}> = stage7Rotation.diagrams;
const rotationOrder = new Map(stage7Rotation.starters.map((id,index) => [id,index]));
const hasRotationVisuals = (topic: QuadraticTopic) => topic.lessonId === "lower-0862-s7-transformations"
  && (topic.version === "1.1.1" || topic.version === stage7Rotation.version || topic.version === "1.2.1");
type PracticeFigures = {
  prompt?: string;
  solution?: string;
  promptImages?: Record<string, string>;
  solutionImages?: Record<string, string>;
};
const practiceFigures: Record<string, PracticeFigures> = {
  ...additionalMathsDiagrams, ...circularMeasurePracticeDiagrams, ...vectorPracticeDiagrams,
  ...probabilityPracticeDiagrams, ...mensurationPracticeDiagrams, ...trigonometryPracticeDiagrams, ...transformationPracticeDiagrams,
};

function replacePracticeImages(html: string, images?: Record<string, string>) {
  if (!images) return html;
  return html.replace(/<img\b[^>]*?\bsrc=(["'])([^"']+)\1[^>]*>/g,
    (tag, _quote, src: string) => Object.hasOwn(images, src) ? images[src] : tag);
}

function displayPairs(id:string, html:string) {
  if (!/^lower-0862-s7-explain-with-models-(P03-0|P06-1|E06-[0-3])$/.test(id)) return html;
  return html.replace("1 books on their own", "one book on its own")
    .replace("1 single cones", "one single cone").replace("1 single counters", "one single counter")
    .replaceAll("the 1 singles", "the one unpaired item")
    .replace("The singles also leave one unmatched object when put into twos.", "Exactly one counter is left over.")
    .replace("The fixed number of singles is odd, so the total is odd.", "One more than an even number is odd.");
}
function statisticsUnits(html: string) {
  return html.replace(/(?<![\d.])\b1 minutes\b/g, "1 minute").replace(/(?<![\d.])\b1 items\b/g, "1 item");
}

// Keep all precision and sampling instructions. Put optional syllabus references
// after the actual problem so the first screen gives students something to do.
function statisticsPrompt(html: string) {
  const prerequisite = html.match(/^<p><strong>Mixed-topic prerequisite:<\/strong>.*?<\/p>/)?.[0];
  const task = prerequisite ? html.slice(prerequisite.length) + prerequisite : html;
  return statisticsUnits(task)
    .replace("Raw-data quartiles: medians of halves, excluding the overall median when n is odd.",
      "For raw data, find the median of each half. Leave out the middle value when the count is odd.")
    .replace("Grouped graph readings are estimates; accept sensible readings of a carefully drawn graph.",
      "Use your graph to estimate values for grouped data.")
    .replace("Numerical estimates: 3 significant figures unless specified otherwise.",
      "Give estimates to 3 significant figures unless told otherwise.")
    .replace("All stated summary values are exact unless described as estimates. Keep unrounded intermediate totals. Descriptive variance and SD use divisor n, not n−1. Non-exact numerical answers: 3 significant figures; exact equivalent forms are accepted.",
      "Treat summaries as exact unless marked as estimates. For variance or SD, divide by n. Round only final answers to 3 significant figures or give exact values.")
    .replace("Give exact probabilities. Only use independence when stated or established. The condition determines the sample space; changing contents changes branch probabilities.",
      "Give exact probabilities. Use independence only if given or proved. Count only outcomes that meet the condition. Update the chances after each change.")
    .replace("Counts are exact integers. Distinguish physical objects, identical patterns and group labels. For probabilities, match the stated equally likely and conditional sample space.",
      "Give whole-number counts. Check whether swapping objects or groups changes the outcome. For probabilities, count equally likely outcomes that meet the condition.");
}
function practicePrompt(question: SourceQuestion,topic:QuadraticTopic) {
  // A lesson may present the same givens in a new way without changing the
  // original prompt used for grading, assignments or historical versions.
  const view=stage9View(topic.lessonId);
  if(view && view.version===topic.version && Object.hasOwn(view.practice,question.id)){
    question={...question,prompt_html:view.practice[question.id]};
  }
  if (topic.version === "1.1.0" && topic.lessonId.startsWith("lower-0862-s8-") && Object.hasOwn(stage8Finish.practice,question.id)) {
    question = {...question,prompt_html:stage8Finish.practice[question.id as keyof typeof stage8Finish.practice]};
  }
  if (topic.packageKey === "9231-mechanics-equilibrium" && question.id.startsWith("eqb9231-")) {
    // A multiplier of one means equal densities. Keep the source and grading data intact.
    question = { ...question, prompt_html: question.prompt_html
      .replace(/has 1 times the (linear density|volume density|mass per unit area) of the /, "has the same $1 as the ")
      .replace("has 1 times the cylinder density", "has the same density as the cylinder")
      .replace("Cone density is 1 times hemisphere density", "The cone and hemisphere have the same density")
      .replace("The hemisphere density is 1 times that of the cylinder", "The hemisphere and cylinder have the same density") };
  }
  if (question.id.startsWith("M4U-9709-S1-")) {
    question = { ...question, prompt_html: statisticsPrompt(question.prompt_html) };
  }
  if (question.id === "M4U-9709-P1-SR-CHECK-GP_CONDITIONS-4-1") {
    question = { ...question, prompt_html: "<p>One triple follows the same rule at both steps. Multiply each term by a fixed number to get the next term. Select that triple and give the common ratio.</p>" };
  }
  const statement = question.id.startsWith("addmaths-0606-circular-compound-circular-shapes-")
    ? question.prompt_html.replace("with a semicircle added to each shorter edge.", "with a semicircle added to each edge whose length is the stated width.")
    : question.id === "igcse-0580-mensuration-notch-E1-3"
      ? question.prompt_html.replace("into the middle of one long edge.", "into the middle of one short edge.")
      : displayPairs(question.id,question.prompt_html);
  const prompt = question.fields.some(field => field.type === "ratio")
    ? statement.replace("Enter its numerator and denominator separately with a semicolon", "Give the inverse as a single fraction")
      .replace("as numerator ; denominator", "as a single fraction")
    : statement;
  const figure = lowerSecondaryFigures[question.id];
  const illustration = figure ? `<p><img src="${figure.src}" alt="${figure.alt.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}" width="${figure.width}" height="${figure.height}"></p>` : "";
  // A revised prompt carries its own figure. An older overlay can depict different values.
  const figures = question.revisedBank ? undefined : practiceFigures[question.id];
  const physicalAssumption=/^cm9231-(?:mc|short|written)-\d{3}$/.test(question.id)?String.raw`<p>For numerical calculations, take \(g=10\,\mathrm{m\,s^{-2}}\), unless stated otherwise.</p>`:"";
  return renderContent(physicalAssumption+replacePracticeImages(prompt, figures?.promptImages) + illustration + (figures?.prompt ?? "")).replace(/class="marks"/g, 'class="square-marks"').replace(/<\/p>\s*\[(\d{1,2})\]<\/li>/g, '</p><span class="square-marks">[$1]</span></li>').replace(/\s*\[(\d{1,2})\]\s*<\/li>/g,'<span class="square-marks">[$1]</span></li>');
}

function practiceChoiceText(uid: string, field: ExactField, option: string, text: string) {
  const ambiguousHorizontalContact = uid === "M4U-9709-M1-FORCES-FORCE-MODELS-02-0" &&
    field.key === "decision" && field.expected === "normal" && option === "vertical" && text === "It always acts vertically upwards.";
  return ambiguousHorizontalContact ? "It acts horizontally along the table." : text;
}

type LessonSelection = { item?: string; exam?: string; paper?: number };

export function squarePublicLesson(topic?: QuadraticTopic, visible?: ReadonlyMap<string, string>): SquareLesson;
export function squarePublicLesson(topic: QuadraticTopic, visible: ReadonlyMap<string, string>, defer: LessonSelection): SquareLesson<SquareQuestionSummary>;
export function squarePublicLesson(topic: QuadraticTopic = quadraticTopic(), visible?: ReadonlyMap<string, string>, defer?: LessonSelection): SquareLesson<SquareQuestionSummary> {
  const packaged=packageTeaching(topic);
  const layout = topic.packageKey ? studyLayout(topic.lessonId, topic.version) : undefined;
  const paper = igcsePaperFilter(topic) ? defer?.paper : undefined;
  const allowed = (papers?: readonly number[]) => !paper || !papers || papers.includes(paper);
  if (layout && paper) layout.study.sections = layout.study.sections.filter(s => allowed(s.paperNumbers)).map(s => ({
    ...s, blocks: s.blocks.map(b => b.kind === "paperTest" ? { ...b, questions: b.questions.filter(q => allowed(q.paperNumbers)) } : b),
  }));
  if (layout && topic.packageKey === "0580-geometry" && (paper === 1 || paper === 3)) {
    const examples = new Set(layout.study.sections.flatMap(s => s.blocks.flatMap(b => b.kind === "example" ? [b.index] : [])));
    layout.examples = layout.examples.map((example,index) => examples.has(index) ? example : { title: "", question: "", solution: "", steps: [] });
  }
  const teaching = (layout ? undefined : legacyQuadraticsStudy(topic.lessonId)) ?? packaged ?? (topic.code === "CS" ? { notes, examples } : quadraticsTeaching[topic.key]);
  const summaryHtml = topic.summary.match(mathPattern)
    ? renderContent((/^fm_(?:hooke|variable|momentum)_/.test(topic.lessonId)?hookeHtml(topic.summary):topic.summary).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;"))
    : undefined;
  const legacyPapers = paper ? restrictedPaperPractice(topic)?.papers : undefined;
  const source = questionsForTopic(topic.key, topic.version).filter(q =>
    (!visible || visible.has(q.id)) && allowed(q.paperNumbers ?? legacyPapers));
  if (hasRotationVisuals(topic)) source.sort((a,b)=>(rotationOrder.get(a.id)??Infinity)-(rotationOrder.get(b.id)??Infinity));
  const plan = purePractice(topic.lessonId,topic.version);
  if (plan) {
    const order = new Map([...plan.core,plan.written].map((id,i)=>[id,i]));
    source.sort((a,b)=>(order.get(a.id) ?? 10) - (order.get(b.id) ?? 10));
  }
  const pilot = !!defer && usesExamQuestionViewer(topic);
  const requested = defer?.item ? source.find(q => q.id === defer.item) : undefined;
  const initial = requested ?? source.find(q => q.collection === "diagnostic") ?? source.find(q => q.collection === "short") ?? source[0];
  const explicitExam = !!defer?.exam && /^(0862-|9231-(fp[12]|stats)-)/.test(topic.packageKey ?? "");
  const exam = pilot || explicitExam ? source.filter(isExamQuestion) : [];
  // An older item link already opens its written-work form in Practice.
  const legacyWrittenItem = requested && isExamQuestion(requested) && !defer?.exam;
  const selectedExam = legacyWrittenItem ? undefined
    : exam.find(q => q.id === defer?.exam) ?? (pilot ? exam.find(q => !q.variant_index) : undefined);
  const questions = source.map(q => !defer || (!layout && !pilot) || q === initial || q === selectedExam || q.id === defer.item
    ? renderSquareQuestion(q, topic) : questionSummary(q));
  const dto:SquareLesson<SquareQuestionSummary> = { topic, version: topic.version, title: topic.title, summaryHtml,...(packaged?{navigation:packaged.navigation}:{}), ...(layout ? { notes: "", ...layout } : { notes: renderContent(teaching.notes), examples: teaching.examples.map(e => ({ title: e.title, question: renderContent(e.question), solution: renderContent(e.solution) })) }), questions };
  if (requested) dto.initialUid = requested.id;
  else if (defer?.item) dto.unavailableItem = true;
  if (paper) dto.practicePaper = paper;
  if (selectedExam) dto.initialExamUid = selectedExam.id;
  return /^fm_(?:hooke|variable|momentum)_/.test(topic.lessonId) ? hookeInputLabels(dto) : dto;
}

export function questionSummary(q: SourceQuestion): SquareQuestionSummary {
  return { uid: q.id, family: q.family_uid, title: q.title, collection: q.collection, ...(q.variant_index!==undefined?{variantIndex:q.variant_index}:{}), marks: q.marks, manual: usesWrittenPractice(q) };
}

function renderSquareQuestion(q: SourceQuestion, topic: QuadraticTopic): SquareQuestion {
  const question: SquareQuestion = { ...questionSummary(q), prompt: practicePrompt(q,topic), fields: q.fields.map(f => ({ key: f.key, label: topic.packageKey ? displayBankFieldLabel(f.type === "ratio" ? f.label.replace(/: numerator ; denominator/i, " as a fraction") : f.label, f.key) :topic.code === "CS" ? label(f) : topicLabel(f), type: f.type, ...(f.igcse_format?.kind === "statistics-chart" && { statisticsChart:f.igcse_format.chart }), ...(f.igcse_format?.kind === "probability-diagram" && { probabilityDiagram:f.igcse_format.diagram }), ...(f.igcse_format?.kind === "transformation-drawing" && { drawing:f.igcse_format.grid }), ...(f.mechanics ? {mechanicsInput:mechanicsInput(f.mechanics)} : {}), ...(f.dimension ? { dimension: f.dimension } : {}), ...(f.complex ? { complex: true as const } : {}), ...(f.pgf ? { pgf: true as const } : {}), ...(f.rows && f.columns ? { rows: f.rows, columns: f.columns } : {}), ...(f.vectorMode ? { vectorMode:f.vectorMode } : {}), ...(f.geometry ? { geometry:f.geometry } : {}), ...(f.constant ? { constantKind: f.constant.kind } : {}), ...(f.factor_variable ? { factor_variable: f.factor_variable } : {}), ...(f.variables ? { variables: f.variables } : {}), ...(f.options ? { options: Object.fromEntries(Object.entries(f.options).map(([k,v]) => [k, renderContent(practiceChoiceText(q.id, f, k, v))])) } : {}), ...lessonAnswerPrecision(q.precisionPolicy, q.id, f, q.prompt_html) })) };
  const partMarks = q.parts?.filter(part => part.label.trim()).map(part => ({
    label: part.label.replace(/^\((.+)\)$/, "$1"), marks: part.marking_criteria.reduce((sum, criterion) => sum + criterion.marks, 0),
  }));
  if (partMarks?.length) question.partMarks = partMarks;
  const grid = hasRotationVisuals(topic) ? rotationGrids[q.id] : undefined;
  if (grid) question.rotationGrid = {
    extent:grid.extent, step:grid.step, file:grid.file, description:grid.description, controls:grid.controls,
    prompt:renderContent(q.prompt_html.replace(/<figure>[\s\S]*?<\/figure>/g,figure=>figure.includes("/api/files/"+grid.file)?"":figure)),
    ...(grid.rotation && {hintLine:{centre:grid.rotation.centre,source:grid.rotation.source}}),
  };
  return /^fm_(?:hooke|variable|momentum)_/.test(topic.lessonId) ? hookeInputLabels(question) : question;
}

export function squarePublicQuestion(topic: QuadraticTopic, uid: string, paper?: number) {
  const question = questionsForTopic(topic.key, topic.version).find(q => q.id === uid);
  const papers = question?.paperNumbers ?? restrictedPaperPractice(topic)?.papers;
  if (paper && papers && !papers.includes(paper)) return undefined;
  return question && renderSquareQuestion(question, topic);
}

export function learningTopic(key:string){return packageTopic(key)??quadraticTopic(key);}
// Feedback describes an identifiable answer pattern, not an assumed thought process.
// This is server-only: none of the expected values are added to the public DTO.
function matchesFeedbackPattern(f: ExactField, input: string) {
  try { return checkExact(f, input); } catch { return false; }
}
function retryMessage(q: SourceQuestion, f: ExactField, input: string, precision: ReturnType<typeof lessonAnswerPrecision>) {
  if (f.igcse_format?.kind === "three-figure-bearing") return "Measure clockwise from north and use three digits, including any leading zero.";
  if (f.igcse_format?.kind === "geometry-term") return answerFormat({...f,...precision}).en;
  if (precision.sketchFeature) return answerFormat({...f,...precision}).en;
  if (precision.graphReading || precision.orderedValues) return answerFormat({...f,...precision}).en;
  if (f.graph_estimate) return "Check both axis scales. Use two well-separated points on the straight tangent and divide rise by run.";
  if (precision.algebraicForm) return answerFormat({...f,...precision}).en;
  if (precision.simplifiedSurd || precision.indexMonomial || precision.exponentialSequence) return answerFormat({...f,...precision}).en;
  if(f.constant && /^[+-]?(?:\d*\.\d+|\d+)$/.test(input.trim()))return "Give the exact expression, using pi, e^(...) or ln(...) as needed. Keep brackets around a whole denominator.";
  if (isRoundedNumberAnswer(f, input, q.precisionPolicy === "mechanics" || !!precision.classroom)) {
    if (precision.mixedNumber || precision.significantFigures || precision.decimalPlaces !== undefined) return answerFormat({ ...f, ...(f.constant && {constantKind:f.constant.kind}), ...precision }).en;
    return precision.classroom ? "Give the exact value. Use a fraction if the decimal does not terminate." : exactValueFeedback;
  }
  const rotation = rotationGrids[q.id]?.rotation;
  if (rotation && f.type === "pairs") {
    const [cx,cy] = rotation.centre;
    const [sx,sy] = rotation.source;
    const turn = (x: number, y: number, angle: number) =>
      angle === 180 ? [-x,-y] : angle === 90 ? [-y,x] : [y,-x];
    const matches = (x: number, y: number) => checkExact({...f,expected:`(${x},${y})`},input,q.prompt_html);
    if (rotation.angle!==180) {
      const [x,y] = turn(sx-cx,sy-cy,-rotation.angle);
      if (matches(cx+x,cy+y)) return "That is a quarter turn in the opposite direction. Look at the direction given in the question.";
    }
    const [x,y] = turn(sx,sy,rotation.angle);
    if ((cx || cy) && matches(x,y)) return "This matches a turn about the origin. Start at the marked centre O.";
    return rotation.angle===180
      ? "A and A′ must be on opposite sides of O, on one straight line and the same distance from O."
      : "Compare OA and OA′. The distances stay the same and the angle between them must be 90°.";
  }
  const circularFeedback=circularOwnerFeedback(q,f);if(circularFeedback)return circularFeedback;
  const monicHint = monicEquationFeedback(f, input) ?? lineEquationFeedback(f, input);
  if (monicHint) return monicHint;
  const multiplier = q.fields.find(x => /^(a|form_a)$/.test(x.key));
  const centre = q.fields.find(x => /^(h|form_h)$/.test(x.key));
  if (multiplier && /^(h|form_h)$/.test(f.key)) {
    if (matchesFeedbackPattern(f, `-(${scalarAnswerValue(f, input)})`)) return "This is the opposite centre. The form uses x − h; check the sign of h.";
    return "Halve the coefficient of x inside the bracket, then match the form x − h.";
  }
  if (multiplier && centre && /^(k|form_k)$/.test(f.key)) {
    const a = multiplier.expected, h = centre.expected, k = f.expected;
    if (typeof a === "string" && typeof h === "string" && typeof k === "string" && !matchesFeedbackPattern(multiplier, "1") && !matchesFeedbackPattern(centre, "0")) {
      // Original constant = k + a*h². Subtracting h² instead of a*h² gives this value.
      const missingMultiplier = `(${k})+((${a})-1)*(${h})^2`;
      if (matchesFeedbackPattern({ ...f, expected: missingMultiplier }, input)) return "This matches a correction without the outside multiplier. Multiply the square correction by that coefficient.";
    }
    return "Subtract the square you added inside the bracket, then simplify the outside constant.";
  }
  if (rangeOutputs(f)) return "Check the lowest and highest outputs and whether the boundary values are attained.";
  if (f.type === "set" && isIntervalField(f)) return "Check each interval and whether its endpoints belong to the solution set.";
  if (f.type === "pairs" && isCoordinateField(f)) return "Match each x-coordinate to its y-coordinate and include every required point.";
  return ["set", "integers"].includes(f.type) ? "Recheck every value in the set." : "Recheck this complete answer.";
}
export function gradeSquare(q: SourceQuestion, answers: Record<string,string>): CheckResult {
  const fields: CheckResult["fields"] = {};
  if(!q.fields.length)return {valid:false,correct:false,fields,error:"This written problem needs working on paper and self-assessment."};
  if (Object.keys(answers).length !== q.fields.length || Object.keys(answers).some(k => !q.fields.some(f => f.key === k))) return { valid: false, correct: false, fields, error: "Complete every labelled field." };
  let valid = true;
  for (const f of q.fields) {
    if (f.answer_requirement && typeof f.expected === "string") {
      const result = gradeRequiredAnswer(f.answer_requirement, f.expected, answers[f.key]);
      const formatError = result.status === "notation" || result.status === "invalid";
      valid &&= !formatError;
      fields[f.key] = { correct: result.status === "correct", message: result.message, ...(formatError && { formatError: true }) };
      continue;
    }
    if (f.igcse_format?.kind==="statistics-chart") {
      const result=gradeStatisticsChart(f.igcse_format.chart,f.expected as string,answers[f.key]);
      fields[f.key]={correct:result.correct,message:result.message};
      continue;
    }
    if (f.igcse_format?.kind==="probability-diagram") {
      const result=gradeProbabilityDiagram(f.igcse_format.diagram,f.expected as string,answers[f.key]);
      valid &&= result.complete;
      fields[f.key]={correct:result.correct,message:result.message};
      continue;
    }
    if (f.igcse_format?.kind==="transformation-drawing") {
      const result=gradeTransformationDrawing(f.igcse_format.grid,f.expected as string,answers[f.key]);
      if (!result) {
        valid=false;
        fields[f.key]={correct:false,formatError:true,message:"Place the corners on the question grid."};
      } else {
        fields[f.key]={correct:result.correct,message:result.feedback,intermediateCorrect:result.stage};
      }
      continue;
    }
    const precision = lessonAnswerPrecision(q.precisionPolicy, q.id, f, q.prompt_html);
    const typed = answers[f.key];
    const mixedFeedback = mixedNumberFeedback(precision.mixedNumber, typed);
    if (mixedFeedback) {
      fields[f.key] = { correct: false, message: mixedFeedback };
      continue;
    }
    const classroomNotation = q.id.startsWith("igcse-0580-") || q.id.startsWith("lower-0862-");
    const answer = lessonAnswerInput(q.precisionPolicy, f, typed, q.prompt_html, classroomNotation);
    try {
      const { decimalPlaces } = precision;
      const correct = precision.significantFigures ? checkThreeSignificantFigures(f, answer, q.prompt_html, q.precisionPolicy === "mechanics")
        : decimalPlaces === 0 || decimalPlaces === 1 || decimalPlaces === 2 ? checkRoundedDecimalPlaces(f, answer, decimalPlaces, q.prompt_html)
        : checkExact(f, answer, q.prompt_html);
      fields[f.key] = decimalPlaces === 4 && needsFourPlaceFeedback(f, answer, correct)
        ? { correct: false, message: fourPlaceFeedback }
        : { correct, message: correct ? "Correct." : retryMessage(q, f, answer, precision) };
    }
    catch (error) {
      if (error instanceof AnswerVariableError && !error.formatOnly) fields[f.key] = { correct: false, message: error.message };
      else {
        valid = false;
        fields[f.key] = { correct: false, formatError: true, message: "Check the format. " +
          (error instanceof AnswerVariableError ? error.message : answerFormat({ ...f, ...(f.constant && {constantKind:f.constant.kind}), ...precision }).en) };
      }
    }
    if (f.key === "expanded" && fields[f.key].correct && !isExpandedPolynomial(answers[f.key], f.variables ?? [])) fields[f.key] = { correct: false, message: "This is equivalent, but this field asks for expanded form. Multiply out the brackets." };
  }
  return { valid, correct: valid && Object.values(fields).every(f => f.correct), fields, ...(!valid ? { error: "Some answers could not be read; no result has been recorded yet." } : {}) };
}
export function squareMarkingRows(q: SourceQuestion): MarkingRow[] {
  const parts = q.parts?.length ? q.parts : [{ label: "", marking_criteria: q.marking_criteria ?? [] }];
  return parts.flatMap((p, i) => p.marking_criteria.map((c, j) => ({ id: `${i}-${j}`, part: p.label, code: c.code, marks: c.marks, html: renderContent(c.description_html), ...(c.guidance_html ? { guidance: renderContent(c.guidance_html) } : {}) })));
}
export function squareHelp(q: SourceQuestion, kind: SupportKind) {
  if (kind === "hint") {
    if (q.id.startsWith("lower-0862-s7-") && q.hint_html.trim() === q.answer_html.trim()) {
      if (q.title === "Identify a solid by its features") return "<p>Start with the bases. Are there two matching ends, or does the surface taper to a single vertex? Match the flat and curved faces to the options.</p>";
      if (q.title === "Choosing a type of data") return "<p>Decide whether the answer is a label, a count or a measurement. Can a value lie between two whole numbers?</p>";
    }
    return renderContent(q.hint_html);
  }
  if (kind !== "solution") return "";
  const figures = q.revisedBank ? undefined : practiceFigures[q.id];
  const solution = projectSolutionImages(displayPairs(q.id,q.solution_html), q.id).html;
  const html = (mechanicsOwnerQuestion(q.id) ? "" : q.answer_html) + replacePracticeImages(solution, figures?.solutionImages) + (figures?.solution ?? "");
  if (q.id.startsWith("M4U-9709-S1-")) return renderContent(statisticsUnits(html));
  if (q.id.startsWith("m4u_p3_alg_v1_")) {
    return renderContent(html.replace(/solve \\\((-?\d+)=0\\\); retain \\\(\\emptyset\\\)/g,
      "the equation becomes \\($1=0\\). This is impossible, so there is no solution in this interval"));
  }
  // Natural logarithms in these new exact-answer exercises use Cambridge ln notation.
  const typeset = q.id.startsWith("M4U-9231-POL-V1-") && q.fields.some(f=>f.constant?.kind==="log") ? html.replace(/\\log\b/g,"\\ln") : html;
  return renderContent(q.id.startsWith("M4U-9231-MAT-V1-") ? splitIndependentMatrixDisplays(typeset) : typeset);
}
