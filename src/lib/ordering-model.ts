import { compareRationalValues } from "./igcse-answer-format";

export type OrderingLab = "line" | "decimal" | "fraction" | "sort" | "boundary" | "method";
export type OrderingMethod = [prompt: string, correct: string, distractorA: string, distractorB: string, explanation: string];

export function relation(left: string, right: string) {
  const comparison = compareRationalValues(left, right);
  return comparison === undefined ? undefined : comparison < 0 ? "<" : comparison > 0 ? ">" : "=";
}

export function ordered(values: string[], descending = false) {
  return values.every((value, i) => {
    if (i === 0) return true;
    const order = compareRationalValues(values[i - 1], value);
    return order !== undefined && (descending ? order >= 0 : order <= 0);
  });
}

export function integerInterval(lower: number, upper: number, includeLower: boolean, includeUpper: boolean) {
  const first = lower + Number(!includeLower), last = upper - Number(!includeUpper);
  return Array.from({ length: Math.max(0, last - first + 1) }, (_, i) => i + first);
}
