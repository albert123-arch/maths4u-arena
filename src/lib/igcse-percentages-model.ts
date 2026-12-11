import { reducedFraction, terminatingDecimal } from "./equivalent-forms-model";
import { roundDecimalPlaces } from "./estimation-model";
import { checkIgcseFormat, compareRationalValues, type IgcseAnswerFormat } from "./igcse-answer-format";

export type PercentagesLab = "percentage-bar" | "reference" | "change" | "interest" | "reverse" | "repeated";
export type PercentagesControl = { key: string; label: string; min: number; max: number; step: number; value: number };
export type PercentagesFigure =
  | { kind: "bars"; labels: string[]; values: number[]; reference?: number }
  | { kind: "interest"; original: number; simple: number[]; compound: number[] }
  | { kind: "reverse"; original: string; final: number; multiplier: string };

type Prediction = {
  prompt: string; answer: string; explanation: string; figure: PercentagesFigure;
  options?: string[]; format?: "percentage-value" | "cents";
};

function fraction(numerator: number | bigint, denominator: number | bigint) {
  const { n,d } = reducedFraction(BigInt(numerator),BigInt(denominator));
  return terminatingDecimal(n,d) ?? n+"/"+d;
}

export function percentagesPrediction(lab: PercentagesLab, values: Record<string,number>): Prediction {
  const { a,b,p,r,n } = values;
  const change = r < 0 ? "decrease" : "increase";
  switch (lab) {
    case "percentage-bar": {
      const whole = values.whole, amount = fraction(whole*p,100);
      return { prompt: `Find ${p}% of ${whole}.`, answer: amount,
        explanation: `One percent is ${fraction(whole,100)}. Multiply it by ${p}.`,
        figure: { kind:"bars", labels: [`Whole · ${whole} (100%)`, `Part · ${amount} (${p}%)`], values: [100,p], reference: 100 } };
    }
    case "reference": {
      const percentA = a*5, percentB = b*2.5;
      return { prompt: `Group A succeeds ${a} times out of 20 and group B ${b} times out of 40. Which has the higher success percentage?`,
        answer: percentA===percentB ? "equal" : percentA>percentB ? "A" : "B", options: ["A","B","equal"],
        explanation: `Group A succeeds ${percentA}% of the time and group B ${percentB}% of the time.`,
        figure: { kind:"bars", labels: [`A · ${a}/20 (${percentA}%)`, `B · ${b}/40 (${percentB}%)`], values: [percentA,percentB], reference: 100 } };
    }
    case "change": {
      const multiplier = fraction(100+r,100), answer = fraction(p*(100+r),100);
      return { prompt: `Start with $${p}. Find the final price in dollars after a ${Math.abs(r)}% ${change}.`, answer,
        explanation: `The final price is ${100+r}% of the original. Multiply ${p} by ${multiplier}.`,
        figure: { kind:"bars", labels: [`Original · $${p}`, `Final · $${answer}`], values: [100,100+r], reference: 100 } };
    }
    case "interest": {
      const principal = BigInt(p), growth = BigInt(100+r), scale = BigInt(100) ** BigInt(n);
      const compoundBalance = principal * growth ** BigInt(n);
      const simpleBalance = fraction(p*(100+r*n),100);
      const interest = roundDecimalPlaces(fraction(compoundBalance-principal*scale,scale),2);
      const compound = roundDecimalPlaces(fraction(compoundBalance,scale),2);
      const years = Array.from({length:n+1},(_,year)=>year);
      return { prompt: `An account starts at $${p} and earns ${r}% each year. Find the compound interest earned after ${n} complete years, to 2 d.p.`,
        answer: interest, format:"cents",
        explanation: `Simple interest gives a balance of $${roundDecimalPlaces(simpleBalance,2)}. Compound interest gives a balance of $${compound}. Subtract the original $${p} to get interest of $${interest}.`,
        figure: { kind:"interest", original:p,
          simple:years.map(year=>p*(100+r*year)/100), compound:years.map(year=>Number(principal*growth**BigInt(year))/Number(BigInt(100)**BigInt(year))) } };
    }
    case "reverse": {
      const final = values.final, multiplier = fraction(100+r,100);
      const original = fraction(final*100,100+r);
      return { prompt: `After a ${Math.abs(r)}% ${change}, the final amount is $${final}. Find the original amount as an exact fraction or decimal.`,
        answer: original, explanation: `The final amount is ${multiplier} times the original. Divide ${final} by ${multiplier}.`,
        figure: { kind:"reverse",original,final,multiplier } };
    }
    case "repeated": {
      const combined = (100+a)*(100+b), result = fraction(combined-10000,100);
      return { prompt: `Start from 100. Apply changes of ${a}% and then ${b}%. Find the signed overall percentage change.`,
        answer: result, format:"percentage-value",
        explanation: `Multiply ${fraction(100+a,100)} by ${fraction(100+b,100)} to get ${fraction(combined,10000)}. The overall change is ${result}%.`,
        figure: { kind:"bars", labels: ["Original · 100",`After first change · ${100+a}`,`After both changes · ${fraction(combined,100)}`],
          values: [100,100+a,combined/100], reference: 100 } };
    }
  }
}

export function checkPercentagesPrediction(prediction: Prediction, input: string) {
  if (prediction.options) return prediction.answer.toLowerCase() === input.trim().toLowerCase();
  const format: IgcseAnswerFormat = prediction.format==="cents" ? {kind:"decimal-form",places:2} : {kind:prediction.format ?? "exact-rational"};
  return checkIgcseFormat(format,input,prediction.answer,(a,b)=>compareRationalValues(a,b)===0);
}
