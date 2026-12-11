import { checkExact } from "./exact-answer";

export type IntroAlgebraLab = "language" | "coefficient" | "substitution" | "sign-square" | "formula";
export type IntroAlgebraControl = { key: string; label: string } & (
  { values: string[]; value: string } | { min: number; max: number; step: number; value: number }
);

type Prediction = { prompt: string; problem: string; answer: string; tex: string; rows: [string,string][];
  trapezium?: { first: number; second: number; height: number }; variable?: "x" };

const squareForms = {
  "-x²": {tex: "-x^2", base: "x", multiplier: -1},
  "(-x)²": {tex: "(-x)^2", base: "-x", multiplier: 1},
  "(-2x)²": {tex: "(-2x)^2", base: "-2x", multiplier: 4},
  "-2x²": {tex: "-2x^2", base: "x", multiplier: -2},
} as const;

function polynomialTerm(coefficient: number, variable = "") {
  if (!coefficient) return "";
  if (!variable || Math.abs(coefficient)!==1) return coefficient+variable;
  return (coefficient===-1 ? "-" : "")+variable;
}

export function introAlgebraPrediction(lab: IntroAlgebraLab, values: Record<string,string | number>): Prediction {
  const a = Number(values.a), b = Number(values.b), c = Number(values.c);
  switch (lab) {
    case "language": {
      const multiplyFirst = values.order==="multiply then add";
      const operations: [string,string][] = multiplyFirst
        ? [["First step",`x\\times ${a}`],["Second step",`${a}x+${b}`]]
        : [["First step",`x+${b}`],["Second step",`${a}(x+${b})`]];
      return {prompt:"Write the final output as an expression in x.",
        problem:multiplyFirst ? `x\\;\\xrightarrow{\\times ${a}}\\;\\square\\;\\xrightarrow{+${b}}\\;?`
          : `x\\;\\xrightarrow{+${b}}\\;\\square\\;\\xrightarrow{\\times ${a}}\\;?`,
        answer:operations[1][1],tex:operations[1][1],variable:"x",rows:operations};
    }
    case "coefficient": {
      const terms = [polynomialTerm(a,"x^2"),polynomialTerm(b,"y"),polynomialTerm(c)];
      const expression = terms.filter(Boolean).join("+").replace(/\+-/g,"-") || "0";
      const answer = values.ask==="x² coefficient" ? a : values.ask==="y coefficient" ? b : c;
      return {prompt:`Find the ${values.ask}. A missing term has coefficient zero.`,problem:expression,
        answer:String(answer),tex:String(answer),rows:[["Coefficient of x²",String(a)],["Coefficient of y",String(b)],["Constant term",String(c)]]};
    }
    case "substitution": {
      const square = a*a, value = c*square-b;
      return {prompt:"Evaluate the expression for the given values.",problem:`${polynomialTerm(c,"x^2")}-y,\\quad x=${a},\\ y=${b}`,
        answer:String(value),tex:String(value),rows:[["Substitute",`${c}\\times(${a})^2-(${b})`],["Square before multiplying",`(${a})^2=${square}`]]};
    }
    case "sign-square": {
      const x = Number(values.x), form = squareForms[values.form as keyof typeof squareForms];
      const value = x*x*form.multiplier;
      return {prompt:"Evaluate the expression for the given value.",problem:`${form.tex},\\quad x=${x}`,
        answer:String(value),tex:String(value),rows:[["Base of the square",form.base],
          ["Substitute in the expression",form.tex.replace("x",`(${x})`)]]};
    }
    case "formula": {
      const height = Number(values.h), value = (a+b)*height/2;
      return {prompt:"Use the formula to find the area in square centimetres.",problem:`A=\\frac{(a+b)h}{2}`,
        answer:String(value),tex:`${value}\\,\\mathrm{cm}^2`,rows:[["Add the parallel sides",`${a}+${b}=${a+b}`],
          ["Multiply by the height and halve",`\\frac{(${a}+${b})\\times${height}}{2}=${value}`]],trapezium:{first:a,second:b,height}};
    }
  }
}

export function checkIntroAlgebraPrediction(prediction: Prediction, input: string) {
  const field = {key:"answer",label:"Answer",expected:prediction.answer,
    ...(prediction.variable ? {type:"polynomial",variables:[prediction.variable]}
      : {type:"number",igcse_format:{kind:"exact-rational" as const}})};
  try { return checkExact(field,input); } catch { return false; }
}
