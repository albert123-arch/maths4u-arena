import { compareRationalValues, commonDivisor } from "./igcse-answer-format";
import { sameIndexMonomial } from "./igcse-index-answer";

export type IndicesIILab = "idx-stair" | "idx-cancel" | "idx-power" | "idx-root" | "idx-common" | "idx-affine";
export type IndicesIIControl = { key: string; label: string } & (
  { min: number; max: number; step: number; value: number } | { values: string[]; value: string }
);
type Prediction = {
  prompt: string; problem: string; answer: string; tex: string; rows: [string, string][];
  monomial?: true;
};

function ratio(n: number, d: number) {
  const divisor = Number(commonDivisor(BigInt(n), BigInt(d)));
  n /= divisor;
  d /= divisor;
  return { answer: d === 1 ? String(n) : `${n}/${d}`,
    tex: d === 1 ? String(n) : `${n < 0 ? "-" : ""}\\frac{${Math.abs(n)}}{${d}}` };
}

function integerPower(base: number, index: number) {
  return index < 0 ? ratio(1, base ** -index) : ratio(base ** index, 1);
}

const power = (base: string | number, index: string | number) => `${base}^{${index}}`;
const indexedX = (index: number) => index === 0 ? "" : index === 1 ? "x" : power("x", index);

function monomial(a: number, b: number, index: number) {
  const divisor = Number(commonDivisor(BigInt(a), BigInt(b)));
  a /= divisor;
  b /= divisor;
  const numerator = indexedX(Math.max(0, index));
  const denominator = indexedX(Math.max(0, -index));
  const top = (a === 1 && numerator ? "" : a) + numerator;
  const bottom = (b === 1 && denominator ? "" : b) + denominator;
  return {
    answer:`${ratio(a,b).answer}*x^(${index})`,
    tex: bottom === "1" ? top : `\\frac{${top}}{${bottom}}`,
    monomial:true as const,
  };
}

export function indicesIIPrediction(lab: IndicesIILab, controls: Record<string, string | number>): Prediction {
  const { a, b, m, n, p, q, h, base } = Object.fromEntries(Object.entries(controls).map(([key,value])=>[key,Number(value)]));
  switch (lab) {
    case "idx-stair": {
      const result = integerPower(b,n);
      return { prompt:"Evaluate exactly.", problem:power(b,n), ...result, rows:[
        ["Divide by the base to decrease the index", `${power(b,n+1)}\\div${b}=${power(b,n)}`],
        ["Zero index", `${power(b,0)}=1`],
        ["Reciprocal rule", `a^{-k}=\\frac{1}{a^k}\\quad(a\\ne 0)`],
      ] };
    }
    case "idx-cancel": {
      const divide = controls.op === "divide";
      const coefficient = divide ? ratio(a,b) : ratio(a*b,1);
      const index = divide ? m-n : m+n;
      return { prompt:"Simplify for positive x.",
        problem:`${a}${power("x",m)}${divide ? "\\div" : "\\times"}${b}${power("x",n)}`,
        ...monomial(divide ? a : a*b,divide ? b : 1,index), rows:[
          ["Combine coefficients", `${a}${divide ? "\\div" : "\\times"}${b}=${coefficient.tex}`],
          ["Combine indices", `${m}${divide ? "-" : "+"}(${n})=${index}`],
        ] };
    }
    case "idx-power":
      return { prompt:"Simplify for positive x.", problem:power(`(${a}${power("x",m)})`,n),
        ...monomial(a**n,1,m*n), rows:[
          ["Raise the coefficient", `${power(a,n)}=${a**n}`],
          ["Multiply the indices", `${m}\\times${n}=${m*n}`],
        ] };
    case "idx-root": {
      const negative = controls.sg === "negative";
      const result = integerPower(a,negative ? -p : p);
      const rows: Prediction["rows"] = [["Take the root", `\\sqrt[${q}]{${a**q}}=${a}`],
        ["Raise to the numerator", `${power(a,p)}=${a**p}`]];
      if (negative) rows.push(["Take the reciprocal",result.tex]);
      return { prompt:"Evaluate exactly.", problem:power(a**q,`${negative ? "-" : ""}\\frac{${p}}{${q}}`),
        ...result, rows };
    }
    case "idx-common":
      return { prompt:"Solve for x.", problem:`${power(base,"x")}=${integerPower(base,n).tex}`,
        ...ratio(n,1), rows:[
          ["Rewrite with the same base", `${power(base,"x")}=${power(base,n)}`],
          ["Equate indices", `x=${n}`],
        ] };
    case "idx-affine": {
      const index = h === 0 ? "x" : h > 0 ? `x+${h}` : `x-${-h}`;
      return { prompt:"Solve for x.", problem:`${power(b,index)}=${power(b**p,"x")}`,
        ...ratio(h,p-1), rows:[
          ["Rewrite the right-hand base", `${b**p}=${power(b,p)}`],
          ["Equate indices", `${index}=${p}x`],
          ["Divide to isolate x", `x=${ratio(h,p-1).tex}`],
        ] };
    }
  }
}

export function checkIndicesIIPrediction(prediction: Prediction, answer: string) {
  return prediction.monomial ? sameIndexMonomial(answer,prediction.answer,["x"])
    : compareRationalValues(answer,prediction.answer) === 0;
}
