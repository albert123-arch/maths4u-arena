import type { FunctionModel } from "./function-model";

export type ComplexNumbersLab = "argand" | "transformations" | "square_roots" | "extrema";
const axes: [string, string] = ["Re", "Im"];

export const complexNumbersLabs: Record<ComplexNumbersLab, FunctionModel> = {
  argand: {
    title: "Read modulus and principal argument from a point",
    context: "Change the real part of z = a + 2i and compare the vector with the positive real axis.",
    parameter: "Real part a", min: -5, max: 5, initial: -2,
    calculate(a) {
      return { readings: [["Modulus", Math.hypot(a, 2)], ["Principal argument (radians)", Math.atan2(2, a)]],
        plot: { bounds: [-6, 6, -6, 6], curves: [], axes, trail: [[0, 0], [a, 2]] } };
    },
  },
  transformations: {
    title: "Rotate a complex number by multiplication",
    context: "Rotate 2 + i in steps of π/4 about the origin. A rotation keeps its modulus fixed.",
    parameter: "Number of π/4 steps", min: -4, max: 4, initial: 1,
    calculate(steps) {
      const angle = steps * Math.PI / 4;
      const a = 2 * Math.cos(angle) - Math.sin(angle);
      const b = 2 * Math.sin(angle) + Math.cos(angle);
      return { readings: [["New real part", a], ["New imaginary part", b], ["Modulus", Math.sqrt(5)]],
        plot: { bounds: [-3, 3, -3, 3], curves: [], axes, trail: [[2, 1], [0, 0], [a, b]] } };
    },
  },
  square_roots: {
    title: "Keep the two signs linked when taking square roots",
    context: "Vary b in z = 5 + bi. The two roots are opposite vectors and both square to the same number.",
    parameter: "Imaginary part b", min: -12, max: 12, initial: -12,
    calculate(b) {
      const real = Math.sqrt((Math.hypot(5, b) + 5) / 2);
      const imaginary = b / (2 * real);
      return { readings: [["Positive real component", real], ["Matching imaginary component", imaginary],
        ["Other real component", -real], ["Other imaginary component", -imaginary]],
        plot: { bounds: [-4, 4, -4, 4], curves: [], axes, trail: [[real, imaginary], [0, 0], [-real, -imaginary]] } };
    },
  },
  extrema: {
    title: "Find the extreme distances to a closed disk",
    context: "Move the centre c of |z − c| ≤ 3 on the real axis. The disk includes its circular boundary.",
    parameter: "Real centre c", min: -4, max: 4, initial: 4,
    calculate(c) {
      const upper = (x: number) => Math.sqrt(9 - (x - c) ** 2);
      return { readings: [["Least modulus", Math.max(0, Math.abs(c) - 3)], ["Greatest modulus", Math.abs(c) + 3]],
        plot: { bounds: [-8, 8, -8, 8], curves: [upper, x => -upper(x)], axes, solid: true } };
    },
  },
};
