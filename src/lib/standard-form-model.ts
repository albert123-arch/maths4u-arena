import { terminatingDecimal } from "./equivalent-forms-model";
import { calculateRational, type Operation } from "./four-operations-model";
import { rationalValue } from "./igcse-answer-format";

export type StandardFormLab = "shuttle" | "convert" | "balance" | "compare" | "product" | "power" | "root" | "align" | "method";
export type StandardFormCase = [coefficient: string, exponent: number];
export type StandardFormMethod = [question: string, method: string, explanation: string];

export function scaleDecimal(coefficient: string, exponent: number) {
  const value = rationalValue(coefficient)!;
  const factor = BigInt(10) ** BigInt(Math.abs(exponent));
  return terminatingDecimal(
    value.numerator * (exponent < 0 ? BigInt(1) : factor),
    value.denominator * (exponent < 0 ? factor : BigInt(1)),
  )!;
}

export function normalizeDecimal(ordinary: string): StandardFormCase | undefined {
  const [whole, fractional = ""] = ordinary.split(".");
  const digits = whole + fractional;
  const first = digits.search(/[1-9]/);
  if (first < 0 || ordinary.startsWith("-")) return;
  const remainder = digits.slice(first + 1).replace(/0+$/, "");
  return [digits[first] + (remainder ? "." + remainder : ""), whole.length - first - 1];
}

export function standardFormOperation(left: StandardFormCase, right: StandardFormCase, operator: Operation) {
  const [a, m] = left, [b, n] = right;
  const aligns = operator === "+" || operator === "−";
  const exponent = aligns ? Math.max(m, n) : operator === "×" ? m + n : m - n;
  const x = aligns ? scaleDecimal(a, m - exponent) : a;
  const y = aligns ? scaleDecimal(b, n - exponent) : b;
  const value = calculateRational(x, y, operator);
  if (!value) return;
  const coefficient = terminatingDecimal(value.n, value.d);
  if (coefficient === undefined) return;
  const ordinary = scaleDecimal(coefficient, exponent);
  return { x, y, coefficient, exponent, ordinary, standard: normalizeDecimal(ordinary) };
}
