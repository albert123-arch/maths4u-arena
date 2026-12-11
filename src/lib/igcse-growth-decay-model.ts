import { reducedFraction, terminatingDecimal } from "./equivalent-forms-model";
import { roundDecimalPlaces } from "./estimation-model";
import { checkIgcseFormat, compareRationalValues } from "./igcse-answer-format";

export type GrowthDecayLab = "multiplier" | "linear-exp" | "doubling" | "decay" | "reverse" | "threshold";
export type GrowthDecayControl = { key: string; label: string } & (
  { values: string[]; value: string } | { min: number; max: number; step: number; value: number }
);
export type GrowthDecayFigure =
  | { kind: "series"; amounts: number[]; fixedAmounts?: number[]; target?: number }
  | { kind: "reverse"; rows: [string, string][] };

type Prediction = { prompt: string; answer: string; explanation: string; figure: GrowthDecayFigure; places?: 2 };

function modelTerm(initial: number, factor: number, period: number) {
  return reducedFraction(BigInt(initial) * BigInt(factor) ** BigInt(period), BigInt(100) ** BigInt(period));
}

function exact({n,d}: ReturnType<typeof modelTerm>) {
  return terminatingDecimal(n,d) ?? `${n}/${d}`;
}

function series(initial: number, factor: number, periods: number) {
  return Array.from({length:periods+1},(_,i)=>{
    const {n,d} = modelTerm(initial,factor,i);
    return Number(n)/Number(d);
  });
}

export function growthDecayPrediction(lab: GrowthDecayLab, values: Record<string,string | number>): Prediction {
  const initial = Number(values.P), periods = Number(values.n), rate = Number(values.r);
  switch (lab) {
    case "multiplier": {
      const factor = 100+Number(values.p);
      const answer = roundDecimalPlaces(exact(modelTerm(initial,factor,periods)),2);
      return { prompt:"Find the final amount to 2 d.p.",answer,places:2,
        explanation:`Multiply by ${factor/100} each period for ${periods} complete periods. Round the final amount.`,
        figure:{kind:"series",amounts:series(initial,factor,periods)} };
    }
    case "linear-exp": {
      const factor = 100+rate;
      const fixed = modelTerm(initial,100+rate*periods,1);
      const amount = modelTerm(initial,factor,periods);
      const difference = reducedFraction(amount.n*fixed.d-fixed.n*amount.d,amount.d*fixed.d);
      return { prompt:"How much larger is the fixed-percentage model than the fixed-amount model at the final period? Give 2 d.p.",
        answer:roundDecimalPlaces(exact(difference),2),places:2,
        explanation:`The fixed increment is ${exact(modelTerm(initial,rate,1))}. The fixed-amount model reaches ${exact(fixed)} and the fixed-percentage model reaches ${exact(amount)}. Subtract the two final values.`,
        figure:{kind:"series",amounts:series(initial,factor,periods),
          fixedAmounts:Array.from({length:periods+1},(_,i)=>initial*(100+rate*i)/100)} };
    }
    case "doubling": {
      const hours = Number(values.period), elapsed = hours*periods;
      return { prompt:`Find the population after ${elapsed} hours.`,answer:exact(modelTerm(initial,200,periods)),
        explanation:`Divide ${elapsed} hours by ${hours} hours per doubling to get ${periods} complete periods. Double the starting population once per period.`,
        figure:{kind:"series",amounts:series(initial,200,periods)} };
    }
    case "decay": {
      const factor = 100-rate;
      const remaining = modelTerm(initial,factor,periods);
      return { prompt:"Find the total loss to 2 d.p.",places:2,
        answer:roundDecimalPlaces(`${BigInt(initial)*remaining.d-remaining.n}/${remaining.d}`,2),
        explanation:`The retention factor is ${factor/100}. The final amount is ${exact(remaining)}. Subtract it from the initial value, then round.`,
        figure:{kind:"series",amounts:series(initial,factor,periods)} };
    }
    case "reverse": {
      const start = 50*Number(values.scenario)+50, factor = 100+rate;
      const final = exact(modelTerm(start,factor,periods));
      const overall = exact(modelTerm(1,factor,periods));
      return { prompt:`The final value is ${final}. Recover the initial value using the stated rate and periods.`,
        answer:String(start),explanation:`The overall multiplier for ${periods} periods is ${overall}. Divide the final value by this multiplier.`,
        figure:{kind:"reverse",rows:[["Final value",final],["Overall multiplier",overall],["Initial value",String(start)]]} };
    }
    case "threshold": {
      const growing = values.mode==="growth", strict = values.strict==="strict";
      const factor = growing ? 100+rate : 100-rate, target = Number(values.target);
      const boundary = growing ? "above" : "below";
      let period = 0;
      let term = modelTerm(100,factor,period);
      const qualifies = ({n,d}: typeof term) => {
        const difference = (n-BigInt(target)*d)*BigInt(growing ? 1 : -1);
        return strict ? difference>BigInt(0) : difference>=BigInt(0);
      };
      // Every offered rate moves monotonically towards the selected positive threshold.
      while (!qualifies(term)) term = modelTerm(100,factor,++period);
      const prior = period>0 ? `Period ${period-1} gives ${exact(modelTerm(100,factor,period-1))} and does not qualify. ` : "";
      return { prompt:`Starting at 100, find the first complete period ${strict ? "strictly " : "at or "}${boundary} ${target}.`,
        answer:String(period),explanation:prior+`Period ${period} gives ${exact(term)} and qualifies.`,
        figure:{kind:"series",amounts:series(100,factor,Math.max(5,period+1)),target} };
    }
  }
}

export function checkGrowthDecayPrediction(prediction: Prediction,input: string) {
  const format = prediction.places ? {kind:"decimal-form" as const,places:prediction.places} : {kind:"exact-rational" as const};
  return checkIgcseFormat(format,input,prediction.answer,(a,b)=>compareRationalValues(a,b)===0);
}
