import type { AnswerRequirement } from "./answer-requirement";

const prefix = "lower-0862-s7-";
const exact = { kind: "exact-value" } as const;
const fraction = { kind: "fraction" } as const;
const simplestRatio = { kind: "simplest-ratio" } as const;
const decimalPlaces = (places: 1 | 2): AnswerRequirement => ({ kind: "decimal-places", places });

const pairs = (numbers: number[]) => numbers.flatMap(n => {
  const family = "P" + String(n).padStart(2, "0");
  return [family + "-0", family + "-1"];
});
const entries = (ids: string[], requirement: AnswerRequirement) => ids.map(id => [id, requirement] as const);
const practice = (lesson: string, requirements: (readonly [string, AnswerRequirement])[]) =>
  new Map(requirements.map(([id, requirement]) => [prefix + lesson + "-" + id, requirement]));
const checkIds = (section: number) => ["try", "more"].flatMap(group => [1, 2].map(index => `s${section}-${group}-${index}`));

export const stage7AnswerEditions = [
  {
    key: "0862-s7-number-calculation", version: "1.1.2", previousVersion: "1.1.1",
    lessons: ["place-value", "signed-integers", "powers-order", "factors-multiples"],
    focus: "place-value",
    questions: practice("place-value", [
      ...entries(pairs([1, 2, 4, 5, 7, 8, 10, 11]), exact),
      ...entries(["P03-0", "P06-1", "P09-0", "P12-1"], decimalPlaces(1)),
      ...entries(["P03-1", "P06-0", "P09-1", "P12-0"], decimalPlaces(2)),
    ]),
    checks: new Map([
      ...entries([...checkIds(1), ...checkIds(2)], exact),
      ...entries(["s3-try-2", "s3-more-2"], decimalPlaces(1)),
      ...entries(["s3-try-1", "s3-more-1"], decimalPlaces(2)),
    ]),
  },
  {
    key: "0862-s7-fractions-ratio", version: "1.3.2", previousVersion: "1.3.1",
    lessons: ["fraction-links", "calculating-decimals", "calculating-fractions", "ratio-proportion"],
    focus: "ratio-proportion",
    questions: practice("ratio-proportion", entries([...pairs([1, 4, 7, 10]), "wall-0", "wall-1"], simplestRatio)),
    checks: new Map(entries(checkIds(1), simplestRatio)),
  },
  {
    key: "0862-s7-probability", version: "1.1.2", previousVersion: "1.1.1",
    lessons: ["probability-language", "probability-experiments"],
    focus: "probability-language",
    questions: practice("probability-language", entries(pairs([2, 5, 8, 11]), fraction)),
    checks: new Map(entries(checkIds(2), fraction)),
  },
];

export function withAnswerInstruction(prompt: string, requirement: AnswerRequirement) {
  if (requirement.kind !== "exact-value" && requirement.kind !== "decimal-places") return prompt;
  const instruction = requirement.kind === "exact-value"
    ? "<p>Give the exact value without rounding.</p>"
    : "<p>Write the decimal with the requested number of places. Include a final zero if needed.</p>";
  const figureStart = prompt.search(/<figure>[^]*?<\/figure>\s*$/);
  return figureStart === -1 ? prompt + instruction : prompt.slice(0, figureStart) + instruction + prompt.slice(figureStart);
}
