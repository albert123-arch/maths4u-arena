import type { FunctionModel } from "./function-model";

export type FurtherAlgebraLab = "repeated" | "normalise" | "coefficients" | "common_interval";
const poleSafe = (denominator: number, value: () => number) => Math.abs(denominator) > .12 ? value() : NaN;

export const furtherAlgebraLabs: Record<FurtherAlgebraLab, FunctionModel> = {
  repeated: {
    title: "See both terms over a repeated factor",
    context: "Vary A in A/(x − 1) + 2/(x − 1)². The dashed trace is the first term and x = 1 remains excluded.",
    parameter: "Coefficient A", min: -4, max: 4, initial: 1,
    calculate(a) {
      return { readings: [["Coefficient of 1/(x − 1)²", 2], ["Combined numerator at x = 2", a + 2]],
        plot: { bounds: [-2, 4, -7, 9], curves: [
          x => poleSafe(x - 1, () => (a * (x - 1) + 2) / (x - 1) ** 2),
          x => poleSafe(x - 1, () => a / (x - 1))], vertical: 1 } };
    },
  },
  normalise: {
    title: "Normalise before applying the binomial expansion",
    context: "Change q in (4 + qx)⁻¹ᐟ². Compare the original function with its quadratic expansion near zero.",
    parameter: "Coefficient q", min: 1, max: 8, initial: 4,
    calculate(q) {
      const linear = -q / 16;
      const quadratic = 3 * q * q / 256;
      return { readings: [["Constant term", .5], ["Linear coefficient", linear], ["Quadratic coefficient", quadratic],
        ["Strict radius of validity", 4 / q]],
        plot: { bounds: [-1, 1, 0, 2], curves: [x => 1 / Math.sqrt(4 + q * x), x => .5 + linear * x + quadratic * x * x] } };
    },
  },
  coefficients: {
    title: "Collect the cubic coefficient",
    context: "Expand (1 + ax + x²)/(1 − 2x). Use the parameter 2a to include half-integer values.",
    parameter: "Twice the coefficient a", min: -8, max: 6, initial: -2,
    calculate(twice) {
      const a = twice / 2;
      const cubic = 10 + 4 * a;
      return { readings: [["Coefficient a", a], ["Coefficient of x³", cubic]],
        plot: { bounds: [-.45, .45, -1, 8], curves: [x => (1 + a * x + x * x) / (1 - 2 * x),
          x => 1 + (2 + a) * x + (5 + 2 * a) * x * x + cubic * x ** 3] } };
    },
  },
  common_interval: {
    title: "Find the common interval for two geometric factors",
    context: "Vary k in 1/[(1 − x)(1 + kx)]. The dashed line shows the quadratic approximation from multiplying the two series.",
    parameter: "Coefficient k", min: 0, max: 4, initial: 2,
    calculate(k) {
      const radius = 1 / Math.max(1, k);
      return { readings: [["Lower boundary", -radius], ["Upper boundary", radius]],
        plot: { bounds: [-1.1, 1.1, -6, 10], curves: [x => {
          const a = 1 - x, b = 1 + k * x;
          return poleSafe(a, () => poleSafe(b, () => 1 / (a * b)));
        }, x => 1 + (1 - k) * x + (1 - k + k * k) * x * x],
          trail: [[-radius, 0], [radius, 0]] } };
    },
  },
};
