import type { FunctionModel } from "./function-model";

export type FurtherCalculusLab = "numerator" | "substitution" | "parts" | "geometry";

export const furtherCalculusLabs: Record<FurtherCalculusLab, FunctionModel> = {
  numerator: {
    title: "Separate the logarithm and inverse tangent terms",
    context: "Vary a in (ax + 4)/(x² + 4) and integrate from 0 to 2. The dashed curve is the contribution from ax.",
    parameter: "Numerator coefficient a", min: -4, max: 6, initial: 2,
    calculate(a) {
      const logarithm = a * Math.log(2) / 2;
      const inverseTangent = Math.PI / 2;
      return { readings: [["Logarithm contribution", logarithm], ["Inverse tangent contribution", inverseTangent],
        ["Integral", logarithm + inverseTangent]],
        plot: { bounds: [0, 2, -1, 3], curves: [x => (a * x + 4) / (x * x + 4), x => a * x / (x * x + 4)] } };
    },
  },
  substitution: {
    title: "Follow the endpoints of a decreasing substitution",
    context: "Use u = 4 − x² in the integral of 2x(4 − x²)² from 1 to an upper limit between 1 and 2.",
    parameter: "Upper x-limit in tenths", min: 10, max: 20, initial: 15,
    calculate(tenths) {
      const upper = tenths / 10;
      const u = 4 - upper * upper;
      return { readings: [["Lower u-limit", 3], ["Upper u-limit", u], ["Integral", (27 - u ** 3) / 3]],
        plot: { bounds: [0, 2, -1, 20], curves: [x => 2 * x * (4 - x * x) ** 2], vertical: upper } };
    },
  },
  parts: {
    title: "Compare the boundary product with the remaining integral",
    context: "For x ln x on [1, b], take u = ln x and dv = x dx. The dashed curve shows the remaining integrand x/2.",
    parameter: "Upper limit b", min: 1, max: 5, initial: 3,
    calculate(b) {
      const boundary = b * b * Math.log(b) / 2;
      const remaining = (b * b - 1) / 4;
      return { readings: [["Boundary product", boundary], ["Remaining integral", remaining], ["Integral", boundary - remaining]],
        plot: { bounds: [1, 5, 0, 9], curves: [x => x * Math.log(x), x => x / 2], vertical: b } };
    },
  },
  geometry: {
    title: "Distinguish geometric area from volume",
    context: "Vary b for the region between y = x² − 1 and the horizontal axis on [0, b]. The volume uses disks about the x-axis.",
    parameter: "Upper boundary b", min: 0, max: 3, initial: 2,
    calculate(b) {
      const signed = b ** 3 / 3 - b;
      const area = b <= 1 ? -signed : signed + 4 / 3;
      const volume = Math.PI * (b ** 5 / 5 - 2 * b ** 3 / 3 + b);
      return { readings: [["Signed integral", signed], ["Geometric area", area], ["Volume about the x-axis", volume]],
        plot: { bounds: [0, 3, -2, 9], curves: [x => x * x - 1], vertical: b } };
    },
  },
};
