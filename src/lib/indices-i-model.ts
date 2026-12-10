import { rationalValue } from "./igcse-answer-format";
import { reducedFraction } from "./equivalent-forms-model";

export type IndicesLab = "factor" | "stairs" | "cancel" | "groups" | "common" | "reciprocal" | "fractional" | "method";
export type IndexMethod = [prompt: string, method: string, explanation: string, tier: "Core" | "Extended", alternatives: string[]];
type IndexOperation = "×" | "÷" | "power";

export function integerPower(base: string, exponent: number) {
  const value = rationalValue(base);
  if (!value || !Number.isInteger(exponent) || Math.abs(exponent) > 100
    || value.numerator === BigInt(0) && exponent <= 0) return undefined;
  const power = BigInt(Math.abs(exponent));
  const [n, d] = exponent < 0 ? [value.denominator, value.numerator] : [value.numerator, value.denominator];
  return reducedFraction(n ** power, d ** power);
}

export function combineIndices(left: number, right: number, operation: IndexOperation) {
  switch (operation) {
    case "×": return left + right;
    case "÷": return left - right;
    case "power": return left * right;
  }
}

export function commonBaseIndex(leftPower: number, leftIndex: number, rightPower: number, rightIndex: number, operation: "×" | "÷") {
  return combineIndices(leftPower * leftIndex, rightPower * rightIndex, operation);
}

export function perfectRootPower(root: number, numerator: number, denominator: number) {
  if (!Number.isInteger(root) || root <= 0 || !Number.isInteger(denominator) || denominator < 2) {
    return { base: undefined, value: undefined };
  }
  return { base: integerPower(String(root), denominator), value: integerPower(String(root), numerator) };
}
