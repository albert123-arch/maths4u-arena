import type { FunctionModel, FunctionPlot } from "./function-model";

export type NumericalMethodsLab = "bracketing" | "sign_limits" | "accuracy" | "iteration" | "convergence";

function steps(update: (x: number) => number, start: number, count: number) {
  const values = [start];
  const trail: NonNullable<FunctionPlot["trail"]> = [[start, 0]];
  for (let i = 0; i < count; i++) {
    const current = values[i];
    const next = update(current);
    values.push(next);
    trail.push([current, next], [next, next]);
  }
  return { values, trail };
}

const cubic = (x: number) => x ** 3 + 2 * x - 5;
const accuracyFunction = (x: number) => x ** 2 - x - 7;

export const numericalMethodsLabs: Record<NumericalMethodsLab, FunctionModel> = {
  bracketing: {
    title: "Find consecutive integers that enclose a root",
    context: "Choose the left endpoint of a unit interval for f(x) = x³ + 2x − 5. Check the two endpoint signs.",
    parameter: "Left endpoint", min: -1, max: 3, initial: 1,
    calculate(left) {
      const a = cubic(left), b = cubic(left + 1);
      return { readings: [["Left value", a], ["Right value", b], ["Opposite signs", a * b < 0 ? "Yes" : "No"]],
        plot: { bounds: [-1, 4, -9, 12], curves: [cubic], trail: [[left, a], [left, 0], [left + 1, 0], [left + 1, b]] } };
    },
  },
  sign_limits: {
    title: "Compare a crossing, a touch, and a pole",
    context: "Select 0 for x − 2, 1 for (x − 2)² or 2 for 1/(x − 2). Compare the signs at 1 and 3 with the graph.",
    parameter: "Function choice", min: 0, max: 2, initial: 0,
    calculate(value) {
      const functions = [(x: number) => x - 2, (x: number) => (x - 2) ** 2,
        (x: number) => Math.abs(x - 2) < .2 ? NaN : 1 / (x - 2)];
      const curve = functions[value];
      return { readings: [["f(1)", curve(1)], ["f(3)", curve(3)], ["Root in (1, 3)", value === 2 ? "None" : "x = 2"]],
        plot: { bounds: [0, 4, -4, 5], curves: [curve], vertical: 2 } };
    },
  },
  accuracy: {
    title: "Test a reported value at both rounding boundaries",
    context: "For x² − x − 7 = 0, vary the proposed report in steps of 0.001 and test its half-unit boundaries.",
    parameter: "Reported value in thousandths", min: 3190, max: 3196, initial: 3193,
    calculate(thousandths) {
      const centre = thousandths / 1000;
      const a = centre - .0005, b = centre + .0005;
      return { readings: [["Lower boundary", a], ["Upper boundary", b],
        ["Rounding confirmed", accuracyFunction(a) * accuracyFunction(b) < 0 ? "Yes" : "No"]],
        plot: { bounds: [3.188, 3.199, -.03, .04], curves: [accuracyFunction], vertical: centre } };
    },
  },
  iteration: {
    title: "Watch a logarithmic iteration approach a fixed point",
    context: "Start at 1.8 and apply xₙ₊₁ = ln(8 − xₙ). The dashed diagonal is y = x.",
    parameter: "Number of updates", min: 0, max: 6, initial: 3,
    calculate(count) {
      const update = (x: number) => Math.log(8 - x);
      const { values, trail } = steps(update, 1.8, count);
      return { readings: [["Latest iterate (4 d.p.)", values.at(-1)!.toFixed(4)]],
        plot: { bounds: [1.79, 1.84, 1.79, 1.84], curves: [update, x => x], trail } };
    },
  },
  convergence: {
    title: "Compare convergence, a two-cycle and divergence",
    context: "Starting at 1, apply xₙ₊₁ = 2 + m(xₙ − 2). Change m in tenths and observe the first five updates.",
    parameter: "Multiplier in tenths", min: -15, max: 15, initial: -5,
    calculate(tenths) {
      const multiplier = tenths / 10;
      const update = (x: number) => 2 + multiplier * (x - 2);
      const { values, trail } = steps(update, 1, 5);
      return { readings: [["First update", values[1]], ["Fifth update", values[5]], ["Behaviour",
        multiplier === -1 ? "Two-cycle" : multiplier === 1 ? "Constant at the starting value"
          : Math.abs(multiplier) < 1 ? "Approaches 2" : "Moves away from 2"]],
        plot: { bounds: [-6, 10, -6, 10], curves: [update, x => x], trail } };
    },
  },
};
