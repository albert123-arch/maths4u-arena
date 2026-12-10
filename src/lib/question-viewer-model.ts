import type { QuadraticTopic, SquareQuestionSummary } from "./square-model";

export function isExamQuestion(question: Pick<SquareQuestionSummary, "collection">) {
  return question.collection === "exam" || question.collection === "mixed";
}

export function usesExamQuestionViewer(topic: QuadraticTopic) {
  return !!topic.packageKey && topic.path.startsWith("/courses/maths4u-9231-mechanics/topics/");
}
