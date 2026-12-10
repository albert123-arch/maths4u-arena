export type LogarithmLab = "laws" | "log_equations" | "exp_equations_inequalities" | "natural" | "linearisation";

type Curve = (x: number) => number;
export type LogarithmPlot = {
  bounds: [number, number, number, number];
  curves: Curve[];
  axes?: [string, string];
};
type LogarithmModel = {
  title: string;
  context: string;
  parameter: string;
  min: number;
  max: number;
  initial: number;
  calculate: (value: number) => { readings: [string, number | string][]; plot: LogarithmPlot };
};

export const logarithmLabs: Record<LogarithmLab, LogarithmModel> = {
  laws: {
    title: "Read the logarithm as an exponent",
    context: "Change the integer exponent r. The point on y = 2ˣ has coordinates (r, 2ʳ).",
    parameter: "Exponent r", min: -3, max: 3, initial: 2,
    calculate(r) {
      const argument = 2 ** r;
      return { readings: [["Argument", argument], ["Logarithm to base 2", r]],
        plot: { bounds: [-4, 4, -1, 10], curves: [x => 2 ** x, () => argument] } };
    },
  },
  log_equations: {
    title: "Filter roots using the original log arguments",
    context: "Solve ln(x − h) + ln(x − 1) = ln 6. The dashed line shows the target product.",
    parameter: "Shift h", min: -3, max: 5, initial: 4,
    calculate(h) {
      const lower = Math.max(h, 1);
      const discriminant = Math.sqrt((h - 1) ** 2 + 24);
      const invalid = (h + 1 - discriminant) / 2;
      const valid = (h + 1 + discriminant) / 2;
      return { readings: [["Common domain", `x > ${lower}`], ["Rejected root", invalid], ["Admissible root", valid]],
        plot: { bounds: [-6, 8, -9, 12], curves: [x => (x - h) * (x - 1), () => 6] } };
    },
  },
  exp_equations_inequalities: {
    title: "Compare an exponential with 4",
    context: "Change k in 2ᵏˣ < 4. The dashed line shows where the boundary value is reached.",
    parameter: "Exponent coefficient k", min: -4, max: 4, initial: -1,
    calculate(k) {
      return { readings: [["Solution", k === 0 ? "All real x" : k < 0 ? `x > ${2 / k}` : `x < ${2 / k}`]],
        plot: { bounds: [-4, 4, -1, 8], curves: [x => 2 ** (k * x), () => 4] } };
    },
  },
  natural: {
    title: "Reflect a natural exponential in y = x",
    context: "Compare y = eᵏˣ and its inverse. A zero coefficient produces the constant function y = 1.",
    parameter: "Rate k", min: -3, max: 3, initial: 1,
    calculate(k) {
      const inverse: Curve = x => x > 0 ? Math.log(x) / k : NaN;
      return { readings: [["Behaviour", k === 0 ? "Constant" : k > 0 ? "Increasing" : "Decreasing"],
        ["Inverse", k === 0 ? "None" : `y = ln(x) / (${k})`]],
        plot: { bounds: [-4, 4, -4, 4], curves: [x => Math.exp(k * x), x => x, ...(k ? [inverse] : [])] } };
    },
  },
  linearisation: {
    title: "Vary the gradient of a log-log line",
    context: "For y = 3xⁿ, use X = ln x and Y = ln y. The intercept stays fixed as the power changes.",
    parameter: "Power n", min: -4, max: 4, initial: 2,
    calculate(n) {
      const intercept = Math.log(3);
      return { readings: [["Gradient", n], ["Vertical intercept", intercept], ["Recovered A", 3]],
        plot: { bounds: [-2, 2, -8, 10], axes: ["ln x", "ln y"], curves: [x => intercept + n * x] } };
    },
  },
};
