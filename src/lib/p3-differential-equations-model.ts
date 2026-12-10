import type { FunctionModel } from "./function-model";

export type DifferentialEquationsLab = "family" | "limits" | "stocks" | "geometry";

const temperature = (time: number) => 18 + 54 * Math.exp(-time / 8);
const production = (time: number) => {
  const ratio = 1.5 * Math.exp(time / 4);
  return (4 * ratio - 6) / (ratio - 1);
};
const depth = (time: number) => Math.cbrt(Math.max(0, 216 - 54 * time));

export const differentialEquationsLabs: Record<DifferentialEquationsLab, FunctionModel> = {
  family: {
    title: "Include the equilibrium in the solution family",
    context: "Vary C in y = 5 + Ceˣ, which satisfies y′ = y − 5. The dashed line is the equilibrium y = 5.",
    parameter: "Integration constant C", min: -3, max: 3, initial: 2,
    calculate(c) {
      return { readings: [["Initial value", 5 + c], ["Initial gradient", c], ["Equilibrium solution", c === 0 ? "Yes" : "No"]],
        plot: { bounds: [-2, 2, -18, 28], curves: [x => 5 + c * Math.exp(x), () => 5] } };
    },
  },
  limits: {
    title: "Find when a cooling object reaches a target",
    context: "For T(t) = 18 + 54e⁻ᵗᐟ⁸, move the dashed target and determine whether it is reachable in finite time.",
    parameter: "Target temperature (°C)", min: 18, max: 72, initial: 24,
    calculate(target) {
      return { readings: [["Limiting temperature (°C)", 18], ["Time (minutes)", target === 18 ? "No finite time" : 8 * Math.log(54 / (target - 18))]],
        plot: { bounds: [0, 36, 0, 76], axes: ["t", "T"], curves: [temperature, () => target] } };
    },
  },
  stocks: {
    title: "Track the two remaining stocks",
    context: "Stocks start at 4 and 6 units. Each produced unit consumes one of each. The output rate is (4 − x)(6 − x)/8.",
    parameter: "Elapsed time (hours)", min: 0, max: 12, initial: 4,
    calculate(time) {
      const output = production(time);
      return { readings: [["Output", output], ["Smaller stock remaining", 4 - output], ["Larger stock remaining", 6 - output], ["Limiting output", 4]],
        plot: { bounds: [0, 12, 0, 5], axes: ["t", "x"], curves: [production, () => 4], vertical: time } };
    },
  },
  geometry: {
    title: "Determine how long a cone takes to drain",
    context: "The water starts 6 cm deep. The cone has radius h/3 at depth h and loses 2π cubic centimetres each second until empty.",
    parameter: "Elapsed time (seconds)", min: 0, max: 6, initial: 2,
    calculate(time) {
      const height = depth(time);
      return { readings: [["Depth (cm)", height], ["Volume (cm³)", Math.PI * height ** 3 / 27], ["Emptying time (seconds)", 4]],
        plot: { bounds: [0, 6, 0, 7], axes: ["t", "h"], curves: [depth], vertical: time } };
    },
  },
};
