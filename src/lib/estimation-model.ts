import { calculateRational, rationalText, type Operation } from "./four-operations-model";
import { compareRationalValues, rationalValue } from "./igcse-answer-format";

export type EstimationLab = "line" | "dp" | "sf" | "carry" | "estimate" | "direction" | "context" | "reasonable" | "method";
type BinaryEstimation = "product" | "quotient";
type EstimateOperation = BinaryEstimation | "sum_div" | "difference_product" | "square_product" | "product_div";
export type EstimateCase = [first: string, second: string, third: string, operation: EstimateOperation];
export type EstimateDirection = [first: string, second: string, operation: BinaryEstimation];
export type EstimateReport = [...EstimateDirection, reported: string];
export type EstimateMethod = [problem: string, method: string, explanation: string];
export type EstimationScenarios = {
  dpCases?: string[]; sfCases?: string[]; carryCases?: string[];
  estimateCases?: EstimateCase[]; directionCases?: EstimateDirection[];
  reasonableCases?: EstimateReport[]; methodCases?: EstimateMethod[];
};

function roundAt(value: string, exponent: number, multiple = BigInt(1)) {
  const fraction = rationalValue(value)!;
  const magnitude = fraction.numerator < BigInt(0) ? -fraction.numerator : fraction.numerator;
  const factor = BigInt(10) ** BigInt(Math.abs(exponent));
  const numerator = exponent < 0 ? magnitude * factor : magnitude;
  const denominator = fraction.denominator * multiple * (exponent < 0 ? BigInt(1) : factor);
  const units = numerator / denominator + (BigInt(2) * (numerator % denominator) >= denominator ? BigInt(1) : BigInt(0));
  const rounded = units * multiple;
  const sign = fraction.numerator < BigInt(0) && rounded ? "-" : "";
  if (exponent >= 0) return sign + rounded * factor;
  const digits = rounded.toString().padStart(1 - exponent, "0");
  return sign + digits.slice(0, exponent) + "." + digits.slice(exponent);
}

export function roundDecimalPlaces(value: string, places: number) {
  return roundAt(value, -places);
}

export function roundToMultiple(value: string, multiple: number) {
  return roundAt(value, 0, BigInt(multiple));
}

export function roundSignificantFigures(value: string, figures: number) {
  const { numerator, denominator } = rationalValue(value)!;
  if (!numerator) return "0";
  const positive = numerator < BigInt(0) ? -numerator : numerator;
  let order = String(positive).length - String(denominator).length;
  const power = BigInt(10) ** BigInt(Math.abs(order));
  if (order < 0 ? positive * power < denominator : positive < denominator * power) order--;
  const exponent = order - figures + 1;
  const rounded = roundAt(value, exponent);
  const limit = order < -1 ? "0." + "0".repeat(-order - 2) + "1" : "1" + "0".repeat(order + 1);
  return compareRationalValues(rounded.replace(/^-/, ""), limit) === 0 ? roundAt(value, exponent + 1) : rounded;
}

const arithmetic = (a: string, b: string, op: Operation) => rationalText(calculateRational(a, b, op));
function evaluate([a,b,c,op]: EstimateCase) {
  switch (op) {
    case "product": return arithmetic(a, b, "×");
    case "quotient": return arithmetic(a, b, "÷");
    case "sum_div": return arithmetic(arithmetic(a, b, "+"), c, "÷");
    case "difference_product": return arithmetic(arithmetic(a, b, "−"), c, "×");
    case "square_product": return arithmetic(arithmetic(a, a, "×"), b, "×");
    case "product_div": return arithmetic(arithmetic(a, b, "×"), c, "÷");
  }
}

export function estimateExpression([a,b,c,operation]: EstimateCase) {
  const inputs: EstimateCase = [roundSignificantFigures(a, 1), roundSignificantFigures(b, 1), roundSignificantFigures(c, 1), operation];
  const estimate = evaluate(inputs), exact = evaluate([a,b,c,operation]);
  return { inputs, estimate, exact, direction: compareRationalValues(estimate, exact)! };
}

export function estimateNotation([a,b,c,op]: EstimateCase) {
  switch (op) {
    case "product": return `${a} \\times ${b}`;
    case "quotient": return `\\frac{${a}}{${b}}`;
    case "sum_div": return `\\frac{${a}+${b}}{${c}}`;
    case "difference_product": return `(${a}-${b}) \\times ${c}`;
    case "square_product": return `${a}^{2} \\times ${b}`;
    case "product_div": return `\\frac{${a}\\times${b}}{${c}}`;
  }
}

export function groupQuantities(quantity: string, size: string) {
  const quotient = calculateRational(quantity, size, "÷")!;
  const full = quotient.n / quotient.d;
  const remaining = arithmetic(quantity, arithmetic(String(full), size, "×"), "−");
  const needed = full + (remaining === "0" ? BigInt(0) : BigInt(1));
  return { full: String(full), remaining, needed: String(needed) };
}

export function reasonableMagnitude(estimate: string, reported: string) {
  const ratio = arithmetic(reported, estimate, "÷");
  const lower = compareRationalValues(ratio, "1/3"), upper = compareRationalValues(ratio, "3");
  return lower !== undefined && upper !== undefined && lower >= 0 && upper <= 0;
}
