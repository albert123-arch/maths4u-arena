export type AlgebraLab = "graph" | "equations" | "inequalities" | "division" | "remainder";

type Plot = { curve: (x: number) => number; reference?: (x: number) => number; markers?: number[]; shaded?: [number, number] };
type Result = { rows: [string, number | string][]; plot?: Plot };
type Model = { title: string; context: string; parameter: string; min: number; max: number; initial: number;
  calculate: (value: number) => Result };

export const algebraLabs: Record<AlgebraLab, Model> = {
  graph: {
    title: "Reflect a linear graph", context: "Compare y = 2x + b with y = |2x + b| as the intercept b changes.",
    parameter: "Intercept b", min: -10, max: 10, initial: 6,
    calculate(b) {
      const vertex = -b / 2;
      return { rows: [["Vertex x-coordinate", vertex], ["y-intercept", Math.abs(b)]],
        plot: { curve: x => Math.abs(2 * x + b), reference: x => 2 * x + b, markers: [vertex] } };
    },
  },
  equations: {
    title: "Compare the modulus and a horizontal line", context: "Find the intersections of y = |5x − 4| with a line of adjustable height.",
    parameter: "Horizontal line height", min: -3, max: 12, initial: 11,
    calculate(height) {
      const points = height < 0 ? [] : height === 0 ? [4 / 5] : [(4 - height) / 5, (4 + height) / 5];
      return { rows: [["Number of intersections", points.length], ["Solution values", points.map(x => Number(x.toFixed(4))).join(", ") || "None"]],
        plot: { curve: x => Math.abs(5 * x - 4), reference: () => height, markers: points } };
    },
  },
  inequalities: {
    title: "See where the modulus lies below the line", context: "Move the horizontal bound in |3x + 2| ≤ k and identify the permitted x-values.",
    parameter: "Upper bound k", min: -2, max: 12, initial: 8,
    calculate(k) {
      const bounds: [number, number] = [(-k - 2) / 3, (k - 2) / 3];
      return { rows: k < 0 ? [["Solution", "Empty set"]] : [["Lower endpoint", bounds[0]], ["Upper endpoint", bounds[1]]],
        plot: { curve: x => Math.abs(3 * x + 2), reference: () => k,
          ...(k >= 0 && { shaded: bounds, markers: k === 0 ? [bounds[0]] : bounds }) } };
    },
  },
  division: {
    title: "Divide a cubic by a linear expression", context: "The dividend is 2x³ − x² − 7x + 7. Change c in the divisor x − c.",
    parameter: "Divisor root c", min: -4, max: 4, initial: 2,
    calculate(c) {
      const linear = 2 * c - 1;
      const constant = linear * c - 7;
      return { rows: [["Quotient coefficient of x²", 2], ["Quotient coefficient of x", linear],
        ["Quotient constant", constant], ["Remainder", constant * c + 7]] };
    },
  },
  remainder: {
    title: "Read a remainder from the polynomial", context: "P(x) = 4x³ − 3x² + 2x + 7. Change d in the divisor 2x + d.",
    parameter: "Constant d in the divisor", min: -4, max: 4, initial: 1,
    calculate(d) {
      const root = -d / 2;
      const polynomial = (x: number) => ((4 * x - 3) * x + 2) * x + 7;
      return { rows: [["Zero of the divisor", root], ["Remainder", polynomial(root)]],
        plot: { curve: polynomial, markers: [root] } };
    },
  },
};
