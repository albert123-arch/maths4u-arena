import type { Evidence, QuadraticTopic, SquareQuestionSummary } from "./square-model";
import { usesSharedCourseReader } from "./learning-rollout";

export const questionBatchSize = 5;
export type QuestionAccountStatus = { saved?: boolean; selfPoints?: number };
export type QuestionActivity = { attempted?: boolean; selfPoints?: number };

export function questionIndicator(question: Pick<SquareQuestionSummary, "manual" | "marks">, evidence?: Pick<Evidence, "correct">, activity?: QuestionActivity, account?: QuestionAccountStatus) {
  const points = activity?.selfPoints ?? account?.selfPoints;
  if (question.manual && points !== undefined && Number.isInteger(points) && points >= 0 && points <= question.marks) {
    return {
      state: points > 0 && points < question.marks ? "partial" as const : "attempted" as const,
      label: `Self-assessed ${points}/${question.marks}`,
    };
  }
  if (evidence && !question.manual) {
    return evidence.correct
      ? { state: "correct" as const, label: "Correct (automatic check)" }
      : { state: "incorrect" as const, label: "Incorrect (automatic check)" };
  }
  return evidence || activity?.attempted
    ? { state: "attempted" as const, label: question.manual ? "Attempted (written work unassessed)" : "Attempted" }
    : { state: "unattempted" as const, label: "Not attempted" };
}

export type QuestionIndicator = ReturnType<typeof questionIndicator>;

export function isExamQuestion(question: Pick<SquareQuestionSummary, "collection">) {
  return question.collection === "exam" || question.collection === "mixed";
}

export function usesExamQuestionViewer(topic: QuadraticTopic) {
  const [, root, slug, section] = topic.path.split("/");
  return !!topic.packageKey && root === "courses" && section === "topics" && usesSharedCourseReader(slug, topic.packageKey, topic.lessonId);
}
