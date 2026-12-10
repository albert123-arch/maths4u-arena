import type { FunctionModel } from "./function-model";

export type DifferentiationLab = "chain" | "product_quotient" | "implicit" | "parametric" | "applications";

const tangent = (x: number, y: number, slope: number) => (value: number) => y + slope * (value - x);
const upperEllipse = (x: number) => Math.sqrt(16 - x * x) / 2;

export const differentiationLabs: Record<DifferentiationLab, FunctionModel> = {
  chain: {
    title: "See the inner derivative change the tangent",
    context: "Vary k in y = sin(kx). The dashed line is the tangent at the origin.",
    parameter: "Inner coefficient k", min: -3, max: 3, initial: 2,
    calculate(k) {
      return { readings: [["Derivative of the inner function", k], ["Tangent gradient at x = 0", k]],
        plot: { bounds: [-2, 2, -2, 2], curves: [x => Math.sin(k * x), x => k * x] } };
    },
  },
  product_quotient: {
    title: "Compare the two contributions to a product derivative",
    context: "For y = x²e⁻ᵏˣ, compare the derivative terms at x = 1. Their sum gives the slope of the dashed tangent.",
    parameter: "Decay coefficient k", min: 0, max: 4, initial: 1,
    calculate(k) {
      const factor = Math.exp(-k);
      const slope = (2 - k) * factor;
      return { readings: [["Contribution from x²", 2 * factor], ["Contribution from the exponential", -k * factor], ["Tangent gradient", slope]],
        plot: { bounds: [-.5, 3, -.5, 3], curves: [x => x * x * Math.exp(-k * x), tangent(1, factor, slope)] } };
    },
  },
  implicit: {
    title: "Follow the tangent on the upper half of an ellipse",
    context: "Choose x on x² + 4y² = 16 with y ≥ 0. At an endpoint the tangent is vertical.",
    parameter: "Coordinate x", min: -4, max: 4, initial: 2,
    calculate(x) {
      const y = upperEllipse(x);
      const slope = y === 0 ? undefined : x === 0 ? 0 : -x / (4 * y);
      const reference = slope === undefined ? () => NaN : tangent(x, y, slope);
      return { readings: [["Coordinate y", y], ["Tangent", slope ?? "Vertical"]],
        plot: { bounds: [-5, 5, -3, 3], curves: [upperEllipse, reference, v => -upperEllipse(v)],
          vertical: slope === undefined ? x : undefined } };
    },
  },
  parametric: {
    title: "Determine a tangent from two parametric rates",
    context: "Choose t for x = t² + 1 and y = t³ − 2t. At t = 0 the x-rate vanishes and the y-rate is nonzero.",
    parameter: "Parameter t", min: -2, max: 2, initial: 1,
    calculate(t) {
      const position = t * t + 1;
      const y = t * (t * t - 2);
      const dx = 2 * t;
      const dy = 3 * t * t - 2;
      const curve = (x: number) => Math.sqrt(x - 1) * (x - 3);
      return { readings: [["dx/dt", dx], ["dy/dt", dy], ["Tangent", dx === 0 ? "Vertical" : dy / dx]],
        plot: { bounds: [0, 5.2, -5, 5], curves: [curve, dx === 0 ? () => NaN : tangent(position, y, dy / dx), x => -curve(x)],
          vertical: dx === 0 ? position : undefined } };
    },
  },
  applications: {
    title: "Read the tangent and normal of y = xeˣ",
    context: "Choose a point and compare the dashed tangent with its perpendicular normal. At x = −1 the normal is vertical.",
    parameter: "Coordinate x", min: -3, max: 2, initial: 0,
    calculate(x) {
      const curve = (value: number) => value * Math.exp(value);
      const y = curve(x);
      const slope = (x + 1) * Math.exp(x);
      return { readings: [["Tangent gradient", slope], ["Normal", slope === 0 ? "Vertical" : -1 / slope]],
        plot: { bounds: [-3.5, 2.5, -4, 17], curves: [curve, tangent(x, y, slope), ...(slope ? [tangent(x, y, -1 / slope)] : [])],
          vertical: slope === 0 ? x : undefined } };
    },
  },
};
