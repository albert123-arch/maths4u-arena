import { z } from "zod";
import { checkIgcseFormat } from "./igcse-answer-format";
import { compareRationalValues, rationalValue } from "./rational-answer";

export const answerRequirementSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("exact-value") }).strict(),
  z.object({ kind: z.literal("fraction") }).strict(),
  z.object({ kind: z.literal("simplest-ratio") }).strict(),
  z.object({ kind: z.literal("decimal-places"), places: z.union([z.literal(1), z.literal(2)]) }).strict(),
]);
export type AnswerRequirement = z.infer<typeof answerRequirementSchema>;

export function answerRequirementFormat(requirement: AnswerRequirement) {
  switch (requirement.kind) {
    case "exact-value":
      return { en: "Enter the exact value without rounding.", ru: "Введите точное значение без округления.", placeholder: "" };
    case "fraction":
      return { en: "Enter a fraction with a slash between the numerator and denominator.", ru: "Введите обыкновенную дробь через косую черту.", placeholder: "" };
    case "simplest-ratio":
      return { en: "Use a colon and reduce the ratio to the smallest whole numbers.", ru: "Сократите отношение до наименьших целых чисел и разделите их двоеточием.", placeholder: "" };
    case "decimal-places":
      return requirement.places === 1
        ? { en: "Enter a number with exactly 1 decimal place. Include a final zero if needed.", ru: "Введите число с одним знаком после запятой. Если последний знак — ноль, запишите его.", placeholder: "" }
        : { en: "Enter a number with exactly 2 decimal places. Include a final zero if needed.", ru: "Введите число с двумя знаками после запятой. Если последний знак — ноль, запишите его.", placeholder: "" };
  }
}

function ratioValue(text: string) {
  const parts = text.split(/\s*[:;∶]\s*/);
  if (parts.length !== 2) return undefined;
  const [a, b] = parts.map(rationalValue);
  if (!a || !b || a.numerator <= BigInt(0) || b.numerator <= BigInt(0)) return undefined;
  return [a.numerator * b.denominator, b.numerator * a.denominator] as const;
}

export function gradeRequiredAnswer(requirement: AnswerRequirement, expected: string, input: string) {
  const format = answerRequirementFormat(requirement);
  const invalid = { status: "invalid", message: format.en } as const;
  const correct = { status: "correct", message: "Correct." } as const;
  const wrong = { status: "wrong", message: "Check your calculation and try again." } as const;
  if (!input.trim() || input.length > 200) return invalid;
  const raw = input.trim().replace(/[−–]/g, "-").replace(/⁄/g, "/").replaceAll(",", ".");

  if (requirement.kind === "simplest-ratio") {
    const given = ratioValue(raw), target = ratioValue(expected);
    if (!given || !target) return invalid;
    const [a, b] = given, [c, d] = target;
    if (a * d !== b * c) return a * c === b * d
      ? { status: "wrong", message: "Check the order of the two quantities in the question." } as const
      : wrong;
    return checkIgcseFormat({ kind: "integer-ratio" }, raw, expected.replace(";", ":"), () => false)
      ? correct : { status: "notation", message: "The ratios are equivalent. Write the ratio with the smallest whole numbers and use a colon." } as const;
  }

  const comparison = compareRationalValues(raw, expected);
  if (comparison === undefined) return invalid;
  if (comparison !== 0) return wrong;
  if (requirement.kind === "fraction" && !/^[+-]?\d+\s*\/\s*[+-]?\d+$/.test(raw)) {
    return { status: "notation", message: "Your value is right. Write it as a fraction." } as const;
  }
  if (requirement.kind === "decimal-places" && /^[+-]?\d*\.(\d+)$/.exec(raw)?.[1].length !== requirement.places) {
    return { status: "notation", message: "Your value is right. " + format.en } as const;
  }
  return correct;
}

/** Expose only the required presentation, never the immutable answer key. */
export function readAnswerRequirement(key?: string) {
  if (!key?.startsWith('{"checker":"arena-exact-v1"')) return undefined;
  try {
    const result = answerRequirementSchema.safeParse(JSON.parse(key).field?.answer_requirement);
    return result.data;
  } catch {
    return undefined;
  }
}
