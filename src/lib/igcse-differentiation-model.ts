import type { ExactField } from "./exact-answer";
import type { Coordinate } from "./igcse-function-graphs-model";

type Parameter = { label: string; min: number; max: number; step: number; initial: number };
export type DifferentiationLab = "tangent-estimates" | "power-rule" | "stationary-coordinates" | "classify-turns" | "sketching-with-turns";
export const differentiationParameters: Record<DifferentiationLab, readonly [Parameter, Parameter]> = {
  "tangent-estimates": [
    { label: "Contact x-coordinate", min: -2, max: 2, step: .25, initial: 1 },
    { label: "Secant step h", min: .05, max: 1.5, step: .05, initial: 1 },
  ],
  "power-rule": [
    { label: "Coefficient", min: -3, max: 3, step: .5, initial: 1.5 },
    { label: "Power", min: 0, max: 5, step: 1, initial: 3 },
  ],
  "stationary-coordinates": [
    { label: "Left stationary x", min: -3, max: -1, step: .5, initial: -2 },
    { label: "Right stationary x", min: 1, max: 3, step: .5, initial: 2 },
  ],
  "classify-turns": [
    { label: "Half the gap between turns", min: 1, max: 3, step: .5, initial: 2 },
    { label: "Leading coefficient", min: -2, max: 2, step: .5, initial: 1 },
  ],
  "sketching-with-turns": [
    { label: "Positive root divided by 3", min: 1, max: 3, step: .5, initial: 2 },
    { label: "Leading coefficient", min: -2, max: 2, step: .5, initial: 1 },
  ],
};

export const differentiationNumber = (value: number) => String(Number(value.toFixed(4)));
const numeric = (label: string, value: number): ExactField => ({
  type: "number", key: "prediction", label, expected: String(value), igcse_format: { kind: "exact-feature" },
});

function polynomial(coefficients: number[], tex = false) {
  return coefficients.map((coefficient, power) => ({ coefficient, power })).reverse().filter(term => term.coefficient !== 0)
    .map(({ coefficient, power }, i) => {
      const magnitude = Math.abs(coefficient);
      const sign = coefficient < 0 ? "-" : i === 0 ? "" : "+";
      const denominator = [1, 2, 4, 8].find(d => Number.isInteger(d * magnitude))!;
      const factor = magnitude === 1 && power ? "" : denominator === 1 ? String(magnitude)
        : tex ? `\\frac{${magnitude * denominator}}{${denominator}}` : `(${magnitude * denominator}/${denominator})`;
      return sign + factor + (power ? ("x" + (power > 1 ? "^" + power : "")) : "");
    }).join("") || "0";
}

type DifferentiationModel = {
  rule: string;
  derivative: string;
  window: readonly [number, number, number, number];
  valueAt: (x: number) => number;
  slopeAt: (x: number) => number;
  prediction: ExactField;
  explanation: string;
  stationary?: Coordinate[];
  secant?: { contact: Coordinate; second: Coordinate; slope: number; tangentSlope: number };
  tangentEquation?: string;
};

export function differentiationModel(lab: DifferentiationLab, a: number, b: number): DifferentiationModel {
  let coefficients: number[], xWindow: readonly [number, number] = [-4, 4];
  let stationaryX: number[] = [];
  switch (lab) {
    case "tangent-estimates": coefficients = [0, 0, 1]; break;
    case "power-rule":
      coefficients = Array<number>(b + 1).fill(0);
      coefficients[b] = a;
      xWindow = [-2.5, 2.5];
      break;
    case "stationary-coordinates":
      coefficients = [0, 6 * a * b, -3 * (a + b), 2];
      stationaryX = [a, b];
      break;
    case "classify-turns":
      coefficients = [0, -3 * b * a ** 2, 0, b];
      stationaryX = [-a, a];
      break;
    case "sketching-with-turns":
      coefficients = [0, 0, -3 * a * b, b];
      stationaryX = [0, 2 * a];
      xWindow = [-2, 3 * a + 1];
      break;
  }
  const derivative = coefficients.slice(1).map((coefficient, i) => coefficient * (i + 1));
  const valueAt = (x: number) => coefficients.reduce((total, coefficient, power) => total + coefficient * x ** power, 0);
  const slopeAt = (x: number) => derivative.reduce((total, coefficient, power) => total + coefficient * x ** power, 0);
  const stationary: Coordinate[] = stationaryX.map(x => [x, valueAt(x)]);
  const [left, right] = xWindow;
  const samples = [...stationaryX, 0, left, right, (left + right) / 2];
  const yValues = samples.flatMap(x => [0, valueAt(x), slopeAt(x)]);
  const lo = Math.min(...yValues), hi = Math.max(...yValues);
  const pad = Math.max((hi - lo) * .12, 1);
  const window = [left, right, lo - pad, hi + pad] as const;
  const model = { rule: polynomial(coefficients, true), derivative: polynomial(derivative, true), window, valueAt, slopeAt };
  switch (lab) {
    case "tangent-estimates": {
      const slope = 2 * a + b, tangentSlope = 2 * a;
      return { ...model, prediction: numeric("Tangent gradient at P", tangentSlope),
        explanation: `The secant step is ${differentiationNumber(b)}. The tangent gradient is ${differentiationNumber(tangentSlope)}. The dashed triangle uses a run of 1 and a signed rise of ${differentiationNumber(tangentSlope)}.`,
        secant: { contact: [a, valueAt(a)], second: [a + b, valueAt(a + b)], slope, tangentSlope } };
    }
    case "power-rule":
      return { ...model, prediction: { label: "Derivative expression", type: "polynomial", key: "prediction", expected: polynomial(derivative), variables: ["x"] },
        explanation: b === 0 ? "The function is constant, so its gradient is zero." : "Multiply the coefficient by the power, then reduce the power by one." };
    case "stationary-coordinates":
      return { ...model, stationary, prediction: numeric("Left stationary y-coordinate", valueAt(a)),
        explanation: `Set the derivative to zero. The two stationary x-values are ${a} and ${b}. Substitute them into the original function for the y-coordinates.` };
    case "classify-turns": {
      const left = b > 0 ? "maximum" : "minimum";
      return { ...model, stationary,
        prediction: { label: "Left stationary point type", key: "prediction", type: "choice", expected: left, options: { maximum: "Maximum", minimum: "Minimum" } },
        explanation: `Gradient signs from left to right are ${b > 0 ? "+, −, +" : "−, +, −"}. The left turn is a ${left}.` };
    }
    case "sketching-with-turns": {
      const root = 3 * a;
      return { ...model, stationary, prediction: numeric("Nonzero stationary x-coordinate", 2 * a),
        explanation: `The left turn touches the x-axis at the origin. The curve crosses at x = ${root}. The other turn is at x = ${2*a}. The tangent at the crossing uses the gradient ${slopeAt(root)} and the point (${root}, 0).`,
        tangentEquation: polynomial([-slopeAt(root) * root, slopeAt(root)], true) };
    }
  }
}
