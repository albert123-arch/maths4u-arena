import { checkExact } from "./exact-answer";

type Trial = { root: string; quotient: string; discriminant: string };
type Cubic = { label: string; expression: string; trials: Trial[]; roots: string; factors: string };

export const cubicLabCases: Cubic[] = [
  {
    label: "Cubic A", expression: "2x^3-3x^2-12x+20",
    trials: [
      { root: "2", quotient: "2x^2+x-10", discriminant: "81" },
      { root: "-5/2", quotient: "2x^2-8x+8", discriminant: "0" },
    ],
    roots: "{-5/2,2}", factors: "(x-2)^2(2x+5)",
  },
  {
    label: "Cubic B", expression: "3x^3-3x^2-6x",
    trials: [
      { root: "-1", quotient: "3x^2-6x", discriminant: "36" },
      { root: "0", quotient: "3x^2-3x-6", discriminant: "81" },
      { root: "2", quotient: "3x^2+3x", discriminant: "9" },
    ],
    roots: "{-1,0,2}", factors: "3x(x-2)(x+1)",
  },
  {
    label: "Cubic C", expression: "x^3-2x^2-2x+4",
    trials: [
      { root: "2", quotient: "x^2-2", discriminant: "8" },
      { root: "sqrt(2)", quotient: "x^2+(sqrt(2)-2)x-2sqrt(2)", discriminant: "6+4sqrt(2)" },
      { root: "-sqrt(2)", quotient: "x^2-(sqrt(2)+2)x+2sqrt(2)", discriminant: "6-4sqrt(2)" },
    ],
    roots: "{2,sqrt(2),-sqrt(2)}", factors: "(x-2)(x^2-2)",
  },
  {
    label: "Cubic D", expression: "2x^3+8x^2+9x+9",
    trials: [{ root: "-3", quotient: "2x^2+2x+3", discriminant: "-20" }],
    roots: "{-3}", factors: "(x+3)(2x^2+2x+3)",
  },
];

export type CubicLabEntries = { root: string; quotient: string; delta: string; roots: string; factors: string };
type StageResult = { stage: number; feedback: string };

export function checkCubicLab(cubic: Cubic, entries: CubicLabEntries, stage: number): StageResult {
  const compare = (expected: string, value: string, type = "number", form?: "factorised") =>
    checkExact({ key: "value", label: "Value", expected, type, form, variables: type === "polynomial" ? ["x"] : undefined }, value);
  try {
    const trial = cubic.trials.find(({ root }) => compare(root, entries.root));
    if (!trial) return { stage: 0, feedback: "This trial value is not a zero. Substitute it in the original polynomial, or test another value." };
    if (stage === 0) return { stage: 1, feedback: "That trial value gives zero. Write the quotient after dividing by the corresponding monic linear factor." };
    if (!compare(trial.quotient, entries.quotient, "polynomial")) {
      return { stage: 1, feedback: "Check the quotient. Multiplying it by x minus your trial root should give the original cubic, including its leading coefficient." };
    }
    if (stage === 1) return { stage: 2, feedback: "The quotient reconstructs the cubic. Now check its discriminant and find all the original roots." };
    if (!compare(trial.discriminant, entries.delta)) {
      return { stage: 2, feedback: "Check the discriminant of your quotient. Use the coefficients of the quotient you entered." };
    }
    if (!compare(cubic.roots, entries.roots, "set")) {
      return { stage: 2, feedback: "List every distinct real root of the cubic. Include your first trial root and any real roots of the quotient." };
    }
    if (stage === 2) return { stage: 3, feedback: "The discriminant and the complete real-root set are correct." };
    if (!compare(cubic.factors, entries.factors, "polynomial", "factorised")) {
      return { stage: 3, feedback: "Check the factors and the leading coefficient. Leave any quadratic with no rational roots as one factor." };
    }
    return { stage: 4, feedback: "Complete. Your trial root, quotient, discriminant, full real-root set and rational factorisation all agree." };
  } catch {
    return { stage, feedback: "Check the input format. Use exact fractions or sqrt(…) where needed, and separate distinct roots with commas." };
  }
}
