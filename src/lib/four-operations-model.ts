import { commonDivisor, rationalValue } from "./igcse-answer-format";
import { reducedFraction } from "./equivalent-forms-model";

export type OperationsLab = "signed" | "sign" | "decprod" | "decdiv" | "fadd" | "fdiv" | "orderlab" | "methodlab";
export type Operation = "+" | "−" | "×" | "÷";
export type OrderScenario = { name: string; steps: [expression: string, options: string[], correct: string, result: string][] };
type Rational = { n: bigint; d: bigint };

export function calculateRational(left: string, right: string, op: Operation): Rational | undefined {
  const a = rationalValue(left), b = rationalValue(right);
  if (!a || !b) return undefined;
  const l = a.numerator, m = a.denominator, r = b.numerator, n = b.denominator;
  switch (op) {
    case "+": return reducedFraction(l * n + r * m, m * n);
    case "−": return reducedFraction(l * n - r * m, m * n);
    case "×": return reducedFraction(l * r, m * n);
    case "÷": return r ? reducedFraction(l * n, m * r) : undefined;
  }
}

export function rationalText(result: Rational | undefined) {
  return !result ? "undefined" : result.d === BigInt(1) ? String(result.n) : result.n + "/" + result.d;
}

export function commonDenominator(a: number, b: number) {
  return a * b / Number(commonDivisor(BigInt(a), BigInt(b)));
}

export function fractionGroups(a: number, b: number, c: number, d: number) {
  const quotient = calculateRational(`${a}/${b}`, `${c}/${d}`, "÷")!;
  const whole = quotient.n / quotient.d;
  const remainder = reducedFraction(BigInt(a) * BigInt(d) - whole * BigInt(b) * BigInt(c), BigInt(b * d));
  return { quotient, whole, remainder };
}
