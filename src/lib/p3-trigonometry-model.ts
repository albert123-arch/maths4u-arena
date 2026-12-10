import type { FunctionModel } from "./function-model";

export type TrigonometryLab = "reciprocal" | "compound" | "double" | "r_form" | "identities";
const radians = (degrees: number) => degrees * Math.PI / 180;
const degrees = (angle: number) => angle * 180 / Math.PI;
const clean = (value: number) => Math.abs(value) < 1e-12 ? 0 : value;

export const trigonometryLabs: Record<TrigonometryLab, FunctionModel> = {
  reciprocal: {
    title: "Locate the poles of a secant graph",
    context: "Vary k in y = sec(kx). The dashed curve is cos(kx), whose zeros give the poles.",
    parameter: "Frequency k", min: 1, max: 4, initial: 2,
    calculate(k) {
      return { readings: [["Period (radians)", 2 * Math.PI / k], ["First positive pole (radians)", Math.PI / (2 * k)]],
        plot: { bounds: [-Math.PI, Math.PI, -4, 4], curves: [x => {
          const denominator = Math.cos(k * x);
          return Math.abs(denominator) > .15 ? 1 / denominator : NaN;
        }, x => Math.cos(k * x)] } };
    },
  },
  compound: {
    title: "Vary the shift and read the compound-angle coefficients",
    context: "Compare sin(x + a) with the dashed curve sin x. In the expansion, the coefficients of sin x and cos x are cos a and sin a.",
    parameter: "Shift a (degrees)", min: -180, max: 180, initial: 30,
    calculate(a) {
      const angle = radians(a);
      return { readings: [["Coefficient of sin x", clean(Math.cos(angle))], ["Coefficient of cos x", clean(Math.sin(angle))]],
        plot: { bounds: [-180, 180, -1.3, 1.3], axes: ["x (°)", "y"],
          curves: [x => Math.sin(radians(x) + angle), x => Math.sin(radians(x))] } };
    },
  },
  double: {
    title: "Compare the two cosine double-angle identities",
    context: "Move the angle to compare 1 − 2 sin² x and 2 cos² x − 1 with the graph of cos(2x).",
    parameter: "Angle x (degrees)", min: 0, max: 180, initial: 30,
    calculate(a) {
      const angle = radians(a);
      const value = clean(Math.cos(2 * angle));
      return { readings: [["Sine-only value", clean(1 - 2 * Math.sin(angle) ** 2)],
        ["Cosine-only value", clean(2 * Math.cos(angle) ** 2 - 1)], ["Value of cos(2x)", value]],
        plot: { bounds: [0, 180, -1.3, 1.3], axes: ["x (°)", "y"],
          curves: [x => Math.cos(2 * radians(x)), () => value] } };
    },
  },
  r_form: {
    title: "Read amplitude and phase by matching coefficients",
    context: "Vary a in a sin x + 4 cos x. The curve is R cos(x − α), where the phase is given in [0°, 360°).",
    parameter: "Sine coefficient a", min: -8, max: 8, initial: 3,
    calculate(a) {
      const amplitude = Math.hypot(a, 4);
      const phase = (degrees(Math.atan2(a, 4)) + 360) % 360;
      return { readings: [["Amplitude R", amplitude], ["Phase α (degrees)", phase], ["Minimum value", -amplitude]],
        plot: { bounds: [-180, 180, -10, 10], axes: ["x (°)", "y"],
          curves: [x => amplitude * Math.cos(radians(x - phase))] } };
    },
  },
  identities: {
    title: "Count roots on the original interval",
    context: "Solve 2 sin(2x) = c for 0° ≤ x < 360°. Compare the curve with the dashed level and check the endpoint.",
    parameter: "Target c", min: -3, max: 3, initial: 1,
    calculate(c) {
      const principal = degrees(Math.asin(c / 2));
      const roots = new Set<number>();
      for (const angle of [principal, 180 - principal]) {
        for (const turn of [-1, 0, 1, 2]) {
          const x = (angle + turn * 360) / 2;
          if (x >= 0 && x < 360) roots.add(x);
        }
      }
      return { readings: [["Number of roots", roots.size], ["Roots (degrees)", [...roots].sort((a, b) => a - b)
        .map(x => Number(x.toPrecision(6))).join(", ") || "None"]],
        plot: { bounds: [0, 360, -3.2, 3.2], axes: ["x (°)", "y"],
          curves: [x => 2 * Math.sin(2 * radians(x)), () => c] } };
    },
  },
};
