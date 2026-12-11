import { checkExact, type AlgebraicAnswerForm } from "./exact-answer";
import { commonDivisor } from "./igcse-answer-format";

export type ManipulationLab = "like" | "distribute" | "double" | "hcf" | "diffsquare" | "group" | "ac" | "three" | "square-area" | "vertex";
export type ManipulationControl = { key: string; label: string } & (
  { values: string[]; value: string } | { min: number; max: number; step: number; value: number }
);
export type ManipulationFigure =
  | { kind:"grid"; left:string[]; right:string[]; cells:string[][] }
  | { kind:"difference"; first:number; second:number }
  | { kind:"tiles"; half:number }
  | { kind:"vertex"; coefficient:number; horizontal:number; vertical:number };
type Prediction = { prompt:string; problem:string; answer:string; form:AlgebraicAnswerForm;
  rows:[string,string][]; figure?:ManipulationFigure };

function term(coefficient:number,variable="") {
  if (!coefficient) return "";
  if (!variable || Math.abs(coefficient)!==1) return coefficient+variable;
  return (coefficient===-1 ? "-" : "")+variable;
}
const sum = (...terms:string[]) => terms.filter(Boolean).join("+").replace(/\+-/g,"-") || "0";
const bracket = (coefficient:number,constant:number) => `(${sum(term(coefficient,"x"),term(constant))})`;
const quadratic = (a:number,b:number,c:number) => sum(term(a,"x^2"),term(b,"x"),term(c));
const gcd = (a:number,b:number) => Number(commonDivisor(BigInt(a),BigInt(b)));

export function manipulationPrediction(lab:ManipulationLab, values:Record<string,string|number>): Prediction {
  const a = Number(values.a), b = Number(values.b), c = Number(values.c), d = Number(values.d);
  switch (lab) {
    case "like":
      return {prompt:"Collect the like terms.",problem:sum(term(a,"x"),term(b,"x"),term(c,"y")),
        answer:sum(term(a+b,"x"),term(c,"y")),form:"collected",rows:[["Combine the x coefficients",`${a}+(${b})=${a+b}`],
          ["Keep the y coefficient",String(c)]]};
    case "distribute":
      return {prompt:"Expand and collect.",problem:a+bracket(b,c),answer:sum(term(a*b,"x"),term(a*c)),form:"collected",
        rows:[["Multiply each term by the outside factor",`${a}\\times ${b}x=${term(a*b,"x")||"0"}`]],
        figure:{kind:"grid",left:[String(a)],right:[`${b}x`,String(c)],cells:[[term(a*b,"x")||"0",String(a*c)]]}};
    case "double":
      return {prompt:"Expand both brackets and collect.",problem:bracket(a,b)+bracket(c,d),answer:quadratic(a*c,a*d+b*c,b*d),form:"collected",
        rows:[["Add the middle coefficients",`${a*d}+(${b*c})=${a*d+b*c}`]],
        figure:{kind:"grid",left:[term(a,"x"),String(b)],right:[term(c,"x"),String(d)],
          cells:[[term(a*c,"x^2"),term(a*d,"x")||"0"],[term(b*c,"x")||"0",String(b*d)]]}};
    case "hcf": {
      const g = Number(values.g), common = gcd(a,b), signed = values.sign==="-" ? -b : b;
      return {prompt:"Factorise fully.",problem:quadratic(g*a,g*signed,0),answer:`${g*common}x${bracket(a/common,signed/common)}`,
        form:"factorised",rows:[["Highest common factor",term(g*common,"x")],["Divide each term by the common factor",bracket(a/common,signed/common)]]};
    }
    case "diffsquare": {
      const common = gcd(a,b), left = term(a/common,"x"), right = term(b/common,"y");
      return {prompt:"Factorise the difference of squares fully.",problem:`${a*a}x^2-${b*b}y^2`,
        answer:`${common===1?"":common*common}(${left}-${right})(${left}+${right})`,form:"factorised",
        rows:[["Identify the two squares",`(${a}x)^2-(${b}y)^2`],["Extract the numerical common factor",String(common*common)]],
        figure:{kind:"difference",first:a,second:b}};
    }
    case "group": {
      const common = gcd(a,b);
      return {prompt:"Factorise fully by grouping.",problem:sum(term(a,"xz"),term(a*c,"x"),term(b,"yz"),term(b*c,"y")),
        answer:`${common===1?"":common}(${sum(term(a/common,"x"),term(b/common,"y"))})(z+${c})`,form:"factorised",
        rows:[["Group the repeated bracket",`${term(a,"x")}(z+${c})+${term(b,"y")}(z+${c})`]],
        figure:{kind:"grid",left:[term(a,"x"),term(b,"y")],right:["z",String(c)],
          cells:[[term(a,"xz"),term(a*c,"x")],[term(b,"yz"),term(b*c,"y")]]}};
    }
    case "ac": {
      const middle = a*d+b, constant = b*d, common = gcd(a,b);
      const first = b===0 ? "x" : bracket(a/common,b/common);
      const second = d===0 ? "x" : bracket(1,d);
      return {prompt:"Factorise the quadratic fully.",problem:quadratic(a,middle,constant),
        answer:`${common===1?"":common+"*"}${first}*${second}`,form:"factorised",
        rows:[["Product of leading and constant coefficients",`${a}\\times(${constant})=${a*constant}`],
          ["Split the middle coefficient",`${a*d}+(${b})=${middle}`]]};
    }
    case "three": {
      const firstSum = a+b, firstProduct = a*b;
      return {prompt:"Expand the three brackets and collect.",problem:bracket(1,a)+bracket(1,b)+bracket(1,c),
        answer:sum("x^3",term(firstSum+c,"x^2"),term(firstProduct+firstSum*c,"x"),term(firstProduct*c)),form:"collected",
        rows:[["Expand the first two brackets",quadratic(1,firstSum,firstProduct)],["Multiply by the remaining bracket",bracket(1,c)]]};
    }
    case "square-area": {
      const half = Number(values.h), correction = c-half*half;
      return {prompt:"Complete the square.",problem:quadratic(1,2*half,c),answer:sum(bracket(1,half)+"^2",term(correction)),form:"completed-square",
        rows:[["Half the linear coefficient",`\\frac{${2*half}}{2}=${half}`],["Compensate for the added square",`${c}-${half*half}=${correction}`]],
        figure:{kind:"tiles",half}};
    }
    case "vertex": {
      const horizontal = Number(values.h), vertical = Number(values.k);
      return {prompt:"Write the quadratic in completed-square form.",problem:quadratic(a,-2*a*horizontal,a*horizontal**2+vertical),
        answer:sum(term(a,bracket(1,-horizontal)+"^2"),term(vertical)),form:"completed-square",
        rows:[["Factor the leading coefficient",String(a)],["Half the linear coefficient inside the bracket",String(-horizontal)]],
        figure:{kind:"vertex",coefficient:a,horizontal,vertical}};
    }
  }
}

export function checkManipulationPrediction(prediction:Prediction,input:string) {
  const variables = [...new Set(prediction.problem.match(/[a-z]/g) ?? [])].sort();
  try {
    return checkExact({key:"answer",label:"Answer",expected:prediction.answer,type:"polynomial",form:prediction.form,
      variables:variables.length ? variables : ["x"]},input);
  } catch { return false; }
}
