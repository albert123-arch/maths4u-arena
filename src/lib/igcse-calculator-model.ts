import { reducedFraction, terminatingDecimal } from "./equivalent-forms-model";
import { roundDecimalPlaces } from "./estimation-model";
import { calculateRational, rationalText } from "./four-operations-model";
import { checkIgcseFormat, compareRationalValues, type IgcseAnswerFormat } from "./igcse-answer-format";

export type CalculatorLab = "grouping" | "signroot" | "exp" | "precision" | "decimalhours" | "interpret";
export type CalculatorControl = { key: string; label: string } & (
  { values: string[]; value: string } | { min: number; max: number; step: number; value: number }
);
export type CalculatorFigure =
  | { kind: "math"; tex: string }
  | { kind: "display"; value: string; label: string }
  | { kind: "precision"; roundedInput: string; unroundedResult: string; roundedResult: string }
  | { kind: "hour"; minutes: number };

type Prediction = {
  prompt: string; answer: string; explanation: string; format?: IgcseAnswerFormat;
  promptFigure?: CalculatorFigure; resultFigure?: CalculatorFigure;
};

function fraction(numerator: number | bigint, denominator: number | bigint) {
  const { n,d } = reducedFraction(BigInt(numerator),BigInt(denominator));
  return terminatingDecimal(n,d) ?? n+"/"+d;
}

export function calculatorPrediction(lab: CalculatorLab, values: Record<string,string | number>): Prediction {
  const a = Number(values.a), b = Number(values.b);
  switch (lab) {
    case "grouping": {
      const c = Number(values.c), d = Number(values.d);
      const answer = fraction(a+b,c-d);
      const ungrouped = fraction((a-d)*c+b,c);
      return { prompt:"Evaluate the displayed fraction. Give an exact fraction or decimal.", answer,
        explanation:`Enter (${a} + ${b}) ÷ (${c} − ${d}). With the brackets removed, division occurs first and the result is ${ungrouped}.`,
        promptFigure:{kind:"math",tex:`\\frac{${a}+${b}}{${c}-${d}}`} };
    }
    case "signroot": {
      const mode = values.mode;
      if (mode === "root of sum of squares") {
        const radicand = a*a+b*b;
        return { prompt:"Evaluate the expression to 3 decimal places.", answer:Math.sqrt(radicand).toFixed(3),
          explanation:`Add the squares to get ${radicand} under the radical. Then take its square root and round once.`,
          format:{kind:"decimal-form",places:3}, promptFigure:{kind:"math",tex:`\\sqrt{${a}^2+${b}^2}`} };
      }
      const negative = mode === "negative square";
      const answer = String(negative ? a*a : (a+b)**2);
      return { prompt:"Evaluate the expression exactly.", answer,
        explanation: negative ? `The negative sign belongs to the base. The product (−${a}) × (−${a}) is positive.`
          : `Add the terms first, then square their sum, ${a+b}.`,
        promptFigure: { kind:"math",tex:negative ? `(-${a})^2` : `(${a}+${b})^2` } };
    }
    case "exp": {
      const coefficient = Number(values.c), exponent = Number(values.e);
      const position = BigInt(1+Math.max(0,-exponent));
      const answer = fraction(BigInt(coefficient)*BigInt(10)**BigInt(Math.max(0,exponent)),BigInt(10)**position);
      const coefficientText = fraction(coefficient,10);
      return { prompt:"Write the displayed value as an ordinary number.", answer, format:{kind:"ordinary-decimal"},
        explanation:`The E introduces a power of 10. The coefficient is ${coefficientText} and the exponent is ${exponent}.`,
        promptFigure:{kind:"display",value:`${coefficientText}E${exponent}`,label:"Scientific display"} };
    }
    case "precision": {
      const k = Number(values.k);
      const rounded = roundDecimalPlaces(fraction(a,b),2);
      const exactResult = roundDecimalPlaces(fraction(a*k,b),2);
      const reentered = roundDecimalPlaces(rationalText(calculateRational(rounded,String(k),"×")),2);
      return { prompt:`Multiply the full fraction ${a}/${b} by ${k}. Give the result to 2 decimal places.`, answer:exactResult,
        format:{kind:"decimal-form",places:2}, explanation:`Use the original fraction or store its full value in Ans. Round after multiplying by ${k}.`,
        resultFigure:{kind:"precision",roundedInput:rounded,unroundedResult:exactResult,roundedResult:reentered} };
    }
    case "decimalhours": {
      const hours = Number(values.h), minutes = Number(values.m);
      return { prompt:`Enter ${hours} h ${minutes} min in hours. Give an exact fraction or decimal.`, answer:fraction(60*hours+minutes,60),
        explanation:`Divide ${minutes} by 60 to convert minutes into hours. Add ${hours} whole hours.`,
        promptFigure:{kind:"hour",minutes} };
    }
    case "interpret": {
      const mode = values.mode;
      const quantity = fraction(a,10), capacity = fraction(b,10);
      if (mode === "money") {
        const money = fraction(a*b,100), answer = roundDecimalPlaces(money,2);
        return { prompt:`${quantity} kg costs $${capacity} per kg. Find the total cost in dollars to 2 decimal places.`, answer,
          format: {kind:"decimal-form",places:2}, explanation:"Multiply the quantity by the price per kilogram. Report the cost to cents.",
          resultFigure:{kind:"display",value:money,label:"Money display"} };
      }
      const allFit = mode === "all items fit";
      const quotient = a/b;
      return { prompt:allFit ? `All ${quantity} L must fit in ${capacity} L containers. Find the number needed.`
          : `Cut pieces of ${capacity} m from ${quantity} m. How many complete pieces can be cut?`,
        answer:String(allFit ? Math.ceil(quotient) : Math.floor(quotient)),
        explanation:allFit ? "Round the quotient up so the remaining liquid has a container."
          : "Round the quotient down to count only the complete pieces.",
        resultFigure:{kind:"display",value:roundDecimalPlaces(fraction(a,b),6).replace(/0+$/,"").replace(/\.$/,""),
          label:allFit ? "All liquid must fit" : "Only complete pieces count"} };
    }
  }
}

export function checkCalculatorPrediction(prediction: Prediction, input: string) {
  return checkIgcseFormat(prediction.format ?? {kind:"exact-rational"},input,prediction.answer,
    (left,right)=>compareRationalValues(left,right)===0);
}
