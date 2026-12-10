import type { FunctionModel } from "./function-model";

export type IntegrationLab = "standard" | "trig_log" | "partial_fractions" | "substitution" | "parts";

export const integrationLabs: Record<IntegrationLab, FunctionModel> = {
  standard: {
    title: "Move a primitive without changing its derivative",
    context: "Change C in y = x² + C. Every curve has the same derivative, 2x.",
    parameter: "Constant C", min: -3, max: 3, initial: 1,
    calculate(c) {
      return { readings: [["Value at x = 0", c], ["Gradient at x = 1", 2]],
        plot: { bounds: [-2, 2, -4, 8], curves: [x => x * x + c, x => x * x] } };
    },
  },
  trig_log: {
    title: "Evaluate the integral of a squared cosine",
    context: "Move the upper limit in steps of π/12. The two traces represent cos²(2x) and its equivalent double-angle form.",
    parameter: "Number of π/12 steps", min: 0, max: 12, initial: 3,
    calculate(steps) {
      const upper = steps * Math.PI / 12;
      return { readings: [["Upper limit (radians)", upper], ["Definite integral", upper / 2 + Math.sin(4 * upper) / 8]],
        plot: { bounds: [0, Math.PI, -.2, 1.2], curves: [x => Math.cos(2 * x) ** 2, x => (1 + Math.cos(4 * x)) / 2],
          vertical: upper } };
    },
  },
  partial_fractions: {
    title: "Add the integrals of the partial fractions",
    context: "Change A in A/(x + 1) − 1/(x + 4). Compare the integrand with its first term over 0 ≤ x ≤ 3.",
    parameter: "Coefficient A", min: -3, max: 5, initial: 2,
    calculate(a) {
      const first = a * Math.log(4);
      const second = -Math.log(7 / 4);
      return { readings: [["Integral of the first term", first], ["Integral of the second term", second], ["Total integral", first + second]],
        plot: { bounds: [0, 3, -4, 6], curves: [x => a / (x + 1) - 1 / (x + 4), x => a / (x + 1)] } };
    },
  },
  substitution: {
    title: "Follow the limits of a decreasing substitution",
    context: "Integrate 2x√(10 − x²) from x = 1 to the selected upper limit. The substitution u = 10 − x² reverses the limit order.",
    parameter: "Upper x-limit", min: 1, max: 3, initial: 3,
    calculate(upper) {
      const newUpper = 10 - upper * upper;
      return { readings: [["Transformed lower limit", 9], ["Transformed upper limit", newUpper],
        ["Definite integral", 2 * (27 - newUpper ** 1.5) / 3]],
        plot: { bounds: [0, 3.2, -1, 11], curves: [x => 2 * x * Math.sqrt(10 - x * x)], vertical: upper } };
    },
  },
  parts: {
    title: "Compare the boundary term and the remaining integral",
    context: "For the integral of (ax + 1)eˣ from 0 to 1, use u = ax + 1 and dv = eˣ dx.",
    parameter: "Linear coefficient a", min: -3, max: 4, initial: 2,
    calculate(a) {
      const boundary = (a + 1) * Math.E - 1;
      const remaining = a * (Math.E - 1);
      return { readings: [["Boundary term", boundary], ["Remaining integral", remaining], ["Definite integral", Math.E - 1 + a]],
        plot: { bounds: [0, 1, -6, 15], curves: [x => (a * x + 1) * Math.exp(x), x => a * Math.exp(x)] } };
    },
  },
};
