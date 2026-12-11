import base from "../../content/original/0862/stage-9-checkpoint-review-v1.json";
import additions from "../../content/original/0862/stage-9-checkpoint-practice-bank.json";
import type { StudyBlock, StudyPaperQuestion } from "./study-lesson-model";

export const checkpointPracticeTitle = "Original Arena Checkpoint-style practice";
export const checkpointPracticeVersion = additions.version;

const papers = {
  "lower-0862-s9-checkpoint-no-calculator": {
    paperNumber: 1,
    minutes: 20,
    suffixes: ["fraction-reasoning", "E02-0", "E03-0", "implicit-plot"],
  },
  "lower-0862-s9-checkpoint-calculator": {
    paperNumber: 2,
    minutes: 16,
    suffixes: ["E02-0", "E06-0", "envelope-draws"],
  },
} as const;

// Clarifications apply to these practice papers. The catalogue retains the source tasks verbatim.
const reusedReview: Record<string, { question?: string; alternative: string; marking: string }> = {
  "lower-0862-s9-checkpoint-no-calculator-E02-0": {
    question: '<p>A triangular court has two perpendicular sides of lengths 9 m and 12 m.</p><ol type="a" class="parts"><li><p>Find the length of the third side.</p><span class="marks">[2]</span></li><li><p>The longest side is divided into three equal sections. How long is each section?</p><span class="marks">[1]</span></li><li><p>Find the area of the court.</p><span class="marks">[2]</span></li></ol>',
    alternative: "You can recognise a 3:4:5 triangle scaled by 3. For the area, fit two copies into a 9 m by 12 m rectangle and halve its area.",
    marking: "<p>(a) 1 mark for adding the squares of the perpendicular sides or using the scaled 3:4:5 triangle. 1 mark for 15 m.</p><p>(b) 1 mark for 5 m, or for correctly dividing the answer to (a) by 3.</p><p>(c) 1 mark for half the product of the perpendicular sides or an equivalent area method. 1 mark for 54 m².</p>",
  },
  "lower-0862-s9-checkpoint-no-calculator-E03-0": {
    question: '<p>A class records 13 wins on Monday, 8 on Tuesday and 6 on Wednesday.</p><ol type="a" class="parts"><li><p>Find the mean number of wins per day.</p><span class="marks">[2]</span></li><li><p>Find the median and the range.</p><span class="marks">[2]</span></li><li><p>Do these three results establish a long-term decline in wins? Give a reason.</p><span class="marks">[1]</span></li></ol>',
    alternative: "For the mean, start from 9. The readings differ from it by +4, −1 and −3, which balance.",
    marking: "<p>(a) 1 mark for adding the readings and dividing by 3 or a valid balancing method. 1 mark for 9.</p><p>(b) 1 mark for a median of 8. 1 mark for a range of 7.</p><p>(c) 1 mark for recognising that three days cannot establish a long-term change and mentioning ordinary variation or the need for evidence over a longer period.</p>",
  },
  "lower-0862-s9-checkpoint-calculator-E02-0": {
    question: '<p>A circular flower bed has a diameter of 8.4 m.</p><ol type="a" class="parts"><li><p>Find its area in square metres, rounded to 2 decimal places.</p><span class="marks">[2]</span></li><li><p>Each pack of soil covers 3 m². What is the smallest number of whole packs needed to cover the bed?</p><span class="marks">[2]</span></li></ol>',
    alternative: "For part (b), compare coverage directly. Eighteen packs cover 54 m². Nineteen cover 57 m², so nineteen packs are needed.",
    marking: "<p>(a) 1 mark for using radius 4.2 m in the circle area formula. 1 mark for 55.42 m².</p><p>(b) 1 mark for dividing the area by 3 and rounding up, or for comparing coverage with the area. 1 mark for 19 packs. A valid rounding-up method can earn a method mark using an area carried forward from (a).</p>",
  },
  "lower-0862-s9-checkpoint-calculator-E06-0": {
    alternative: "The larger block has twice the volume. Both blocks have the same density, so its mass is twice 187.2 g, or 374.4 g.",
    marking: "<p>(a) 1 mark for mass ÷ volume. 1 mark for 1.2 g/cm³ or an equivalent value in those units.</p><p>(b) 1 mark for multiplying density by 312 or doubling the mass because the volume doubles. 1 mark for 374.4 g.</p>",
  },
};

export function checkpointPracticeBlock(lessonId: string): Extract<StudyBlock, { kind: "paperTest" }> | undefined {
  if (!Object.hasOwn(papers, lessonId)) return;
  const { paperNumber, minutes, suffixes } = papers[lessonId as keyof typeof papers];
  const questions: StudyPaperQuestion[] = suffixes.map((suffix, index) => {
    const id = lessonId + "-" + suffix;
    const source = additions.questions.find(q => q.id === id) ?? base.questions.find(q => q.id === id);
    if (!source) throw new Error("Missing Checkpoint practice question " + id);
    const review = reusedReview[id];
    return {
      id, title: `${index + 1}. ${source.title.replace(/^(Non-calculator|Calculator): /, "").replace(/^./, letter => letter.toUpperCase())}`,
      marks: source.marks, question: (review?.question ?? source.prompt_html) + (suffix === "envelope-draws"
        ? "<p>Give each probability as a fraction or as a decimal to at least 3 significant figures.</p>" : ""),
      solution: source.solution_html + (review ? `<p><strong>Another method.</strong> ${review.alternative}</p>` : ""),
      marking: review?.marking ?? source.parts.flatMap(part => part.marking_criteria.map(criterion =>
        `<p>(${part.label}) ${criterion.code} · ${criterion.marks} mark</p>${criterion.description_html}`)).join(""),
    };
  });
  return { kind: "paperTest", id: "checkpoint-practice-paper-" + paperNumber, gated: true, questions, print: { paperNumber, minutes } };
}
