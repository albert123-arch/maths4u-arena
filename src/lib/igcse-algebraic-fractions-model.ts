import { reducedFraction } from "./equivalent-forms-model";
import { checkExact } from "./exact-answer";
import { commonDivisor } from "./igcse-answer-format";

export type AlgebraicFractionsLab = "cancel" | "domain" | "multiply-divide" | "align" | "subtract" | "quadratic" | "variable-lcd";
export type AlgebraicFractionsControl = { key:string; label:string } & (
  { values:string[]; value:string } | { min:number; max:number; step:number; value:number }
);
type Prediction = { prompt:string; problem:string; answer:string; tex:string; variable:string;
  rows:[string,string][]; exclusions?:number[]; numeric?:true };

const fraction = (numerator:string|number,denominator:string|number) => `\\frac{${numerator}}{${denominator}}`;
const fractionAnswer = (numerator:string,denominator:string) => denominator==="1" ? numerator
  : `(${numerator})/(${denominator})`;
const ratio = (numerator:number,denominator:number) => reducedFraction(BigInt(numerator),BigInt(denominator));
const gcd = (a:number,b:number) => Number(commonDivisor(BigInt(a),BigInt(b)));

function term(coefficient:number,variable="") {
  if (!coefficient) return "";
  if (!variable || Math.abs(coefficient)!==1) return coefficient+variable;
  return (coefficient===-1 ? "-" : "")+variable;
}

const sum = (...terms:string[]) => terms.filter(Boolean).join("+").replace(/\+-/g,"-") || "0";
const factor = (root:number) => `(${sum("x",term(-root))})`;
const polynomial = (a:number,b:number,c=0) => sum(term(a,"x^2"),term(b,"x"),term(c));

function reduced(numerator:string,denominator:string) {
  return {answer:fractionAnswer(numerator,denominator),tex:denominator==="1" ? numerator : fraction(numerator,denominator)};
}

export function algebraicFractionsPrediction(lab:AlgebraicFractionsLab,values:Record<string,string|number>): Prediction {
  const a = Number(values.a), b = Number(values.b), c = Number(values.c), d = Number(values.d);
  const r = Number(values.r), s = Number(values.s), t = Number(values.t);
  switch (lab) {
    case "cancel": {
      const g = Number(values.g), variable = String(values.var), result = ratio(a,b);
      return {prompt:"Simplify fully.",problem:fraction(term(g*a,variable),term(g*b,variable)),
        ...reduced(String(result.n),String(result.d)),variable,exclusions:[0],
        rows:[["Factor numerator and denominator",fraction(`${g}${variable}\\times${a}`,`${g}${variable}\\times${b}`)],
          ["Cancel the nonzero common factor",fraction(a,b)]]};
    }
    case "domain": {
      const simplified = sum("x",term(-s));
      return {prompt:"Find the value excluded by the original denominator.",problem:fraction(polynomial(1,-r-s,r*s),sum("x",term(-r))),
        answer:String(r),tex:`x=${r}`,variable:"x",exclusions:[r],numeric:true,
        rows:[["Factor the numerator",fraction(factor(r)+factor(s),factor(r))],
          ["Simplified expression",simplified]]};
    }
    case "multiply-divide": {
      const dividing = values.op==="divide";
      const first = fraction(term(a,"x"),b), second = fraction(term(c,"x"),d);
      const result = dividing ? ratio(a*d,b*c) : ratio(a*c,b*d);
      const numerator = term(Number(result.n),dividing ? "" : "x^2");
      return {prompt:"Write one fraction in simplest form.",problem:`${first}${dividing ? "\\div" : "\\times"}${second}`,
        ...reduced(numerator,String(result.d)),variable:"x",...(dividing && {exclusions:[0]}),
        rows:dividing ? [["Invert the divisor",`${first}\\times${fraction(d,term(c,"x"))}`],
          ["Cancel x and reduce",fraction(a*d,b*c)]]
          : [["Multiply across",fraction(term(a*c,"x^2"),b*d)]]};
    }
    case "align": {
      const common = b*d/gcd(b,d), left = a*(common/b), right = c*(common/d);
      const result = ratio(left+right,common);
      return {prompt:"Write the sum as one fraction in simplest form.",problem:`${fraction(term(a,"x"),b)}+${fraction(term(c,"x"),d)}`,
        ...reduced(term(Number(result.n),"x"),String(result.d)),variable:"x",
        rows:[["Least common denominator",String(common)],
          ["Scale both numerators",`${fraction(term(left,"x"),common)}+${fraction(term(right,"x"),common)}`]]};
    }
    case "subtract": {
      const coefficient = 2*a-3*c, constant = 2*b-3*d, common = gcd(gcd(coefficient,constant),6);
      const numerator = sum(term(coefficient/common,"x"),term(constant/common));
      const first = sum(term(a,"x"),term(b)), second = sum(term(c,"x"),term(d));
      return {prompt:"Write the difference as one fraction in simplest form.",problem:`${fraction(first,3)}-${fraction(second,2)}`,
        ...reduced(numerator,String(6/common)),variable:"x",
        rows:[["Rewrite over the common denominator",fraction(`2(${first})-3(${second})`,6)],
          ["Distribute the minus sign",fraction(sum(term(coefficient,"x"),term(constant)),6)]]};
    }
    case "quadratic":
      return {prompt:"Factorise and simplify the fraction.",problem:fraction(polynomial(1,-r-s,r*s),polynomial(1,-r-t,r*t)),
        ...(s===t ? reduced("1","1") : reduced(factor(s),factor(t))),variable:"x",exclusions:[...new Set([r,t])],
        rows:[["Factor before cancelling",fraction(factor(r)+factor(s),factor(r)+factor(t))],
          ["Common factor",factor(r)]]};
    case "variable-lcd": {
      const constant = b-a*s, numerator = sum(term(a,"x"),term(constant));
      const denominator = factor(r)+factor(s);
      return {prompt:"Combine the fractions into one reduced fraction.",problem:`${fraction(a,factor(r))}+${fraction(b,denominator)}`,
        ...(a*r+constant===0 ? reduced(String(a),factor(s)) : reduced(numerator,denominator)),
        variable:"x",exclusions:[...new Set([r,s])],rows:[["Use the existing common denominator",denominator],
          ["Combine the scaled numerators",fraction(`${a}${factor(s)}+${b}`,denominator)]]};
    }
  }
}

export function checkAlgebraicFractionsPrediction(prediction:Prediction,input:string) {
  const field = {key:"answer",label:"Answer",expected:prediction.answer,
    ...(prediction.numeric ? {type:"number",igcse_format:{kind:"exact-rational" as const}}
      : {type:"polynomial",form:"reduced-fraction" as const,variables:[prediction.variable]})};
  try { return checkExact(field,input); } catch { return false; }
}
