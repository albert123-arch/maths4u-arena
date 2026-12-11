import { reducedFraction, terminatingDecimal } from "./equivalent-forms-model";
import { roundDecimalPlaces } from "./estimation-model";
import { checkIgcseFormat, compareRationalValues } from "./igcse-answer-format";

export type MoneyLab = "receipt" | "bill" | "wages" | "exchange" | "trip" | "pack";
export type MoneyControl = { key: string; label: string } & (
  { values: string[]; value: string } | { min: number; max: number; step: number; value: number }
);
export type MoneyFigure =
  | { kind: "table"; rows: [string,string][] }
  | { kind: "bill"; fixed: number; usage: number }
  | { kind: "wages"; hours: number; minutes: number; rate: number };

type Prediction = { prompt: string; answer: string; explanation: string; figure: MoneyFigure; options?: string[] };

function cents(amount: number) {
  return roundDecimalPlaces(amount+"/100",2);
}

function fraction(numerator: number, denominator: number) {
  const {n,d} = reducedFraction(BigInt(numerator),BigInt(denominator));
  return terminatingDecimal(n,d) ?? n+"/"+d;
}

export function moneyPrediction(lab: MoneyLab, values: Record<string,string | number>): Prediction {
  const n = Number(values.n);
  switch (lab) {
    case "receipt": {
      const price = Number(values.price), paid = Number(values.cash)*100;
      const total = n*price, change = paid-total;
      const enough = change >= 0;
      return { prompt:`Buy ${n} ${n===1 ? "item" : "items"} at $${cents(price)} each and pay $${cents(paid)}. ${enough ? "Find the change" : "Find the extra amount needed"} in dollars, to 2 d.p.`,
        answer:cents(Math.abs(change)),
        explanation:enough ? "Find the purchase total and subtract it from the amount paid."
          : "The purchase costs more than the cash paid. Subtract the payment from the purchase total.",
        figure:{kind:"table",rows:[["Cost","$"+cents(total)],["Cash paid","$"+cents(paid)],
          [enough ? "Change" : "Extra amount needed","$"+cents(Math.abs(change))]]} };
    }
    case "bill": {
      const fixed = Number(values.f)*100, rate = Number(values.r), usage = rate*n;
      return { prompt:`A fixed charge of $${cents(fixed)} and a rate of $${cents(rate)} per unit apply to ${n} units. Find the bill to 2 d.p.`,
        answer:cents(fixed+usage), explanation:`Multiply ${n} by the unit price to get the usage charge, then add the fixed charge once.`,
        figure:{kind:"bill",fixed,usage} };
    }
    case "wages": {
      const hours = Number(values.h), minutes = Number(values.m), rate = Number(values.r);
      const duration = 60*hours+minutes;
      return { prompt:`A worker is paid $${rate} per hour for ${hours} h ${minutes} min. Find the earnings in dollars, to 2 d.p.`,
        answer:roundDecimalPlaces(duration*rate+"/60",2),
        explanation:`Divide the ${duration} minutes by 60 to get ${fraction(duration,60)} hours. Multiply by the hourly pay.`,
        figure:{kind:"wages",hours,minutes,rate} };
    }
    case "exchange": {
      const amount = Number(values.amount), rate = Number(values.rate);
      const outward = values.mode === "GBP to EUR";
      const given = outward ? "GBP" : "EUR", destination = outward ? "EUR" : "GBP";
      const exchangeRate = cents(rate);
      const converted = outward ? cents(amount*rate) : roundDecimalPlaces(amount*100+"/"+rate,2);
      return { prompt:`At the given rate £1 = €${exchangeRate}, convert ${amount} ${given} into ${destination}. Give 2 d.p.`,
        answer:converted, explanation:`${outward ? "Multiply" : "Divide"} by ${exchangeRate}, the number of euros per pound.`,
        figure:{kind:"table",rows:[["Source",`${amount} ${given}`],["Operation",(outward ? "× " : "÷ ")+exchangeRate],
          ["Destination",`${converted} ${destination}`]]} };
    }
    case "trip": {
      const pounds = Number(values.a), outward = Number(values.r1), spent = Number(values.spend), back = Number(values.r2);
      const initialCoins = pounds*outward, left = initialCoins*(100-spent);
      const returned = roundDecimalPlaces(left+"/"+(100*back),2);
      return { prompt:`Exchange £${pounds} at ${outward} coins per pound. Spend ${spent}% of the coins and change the remainder back at ${back} coins per pound. Find the pounds received to 2 d.p.`,
        answer:returned, explanation:`Use the outward rate to find the initial coins. Subtract the coins spent and divide by the return rate, ${back}.`,
        figure:{kind:"table",rows:[["Outward exchange",initialCoins+" coins"],["Spent",fraction(initialCoins*spent,100)+" coins"],
          ["Remaining",fraction(left,100)+" coins"],["Return exchange","£"+returned]]} };
    }
    case "pack": {
      const need = Number(values.need), a = Number(values.a), b = Number(values.b);
      const priceA = Number(values.pa), priceB = Number(values.pb);
      const packsA = Math.ceil(need/a), packsB = Math.ceil(need/b), costA = packsA*priceA, costB = packsB*priceB;
      return { prompt:`You need at least ${need} items. Pack A holds ${a} for $${cents(priceA)} and pack B holds ${b} for $${cents(priceB)}. Which type is cheaper if you buy only one type of pack?`,
        answer:costA===costB ? "equal" : costA<costB ? "A" : "B", options:["A","B","equal"],
        explanation:"Round the number of packs up to meet the order. Then compare the full costs.",
        figure:{kind:"table",rows:[["Pack A",`${packsA} packs cost $${cents(costA)}`],["Pack B",`${packsB} packs cost $${cents(costB)}`]]} };
    }
  }
}

export function checkMoneyPrediction(prediction: Prediction,input: string) {
  if (prediction.options) return input.trim().toLowerCase() === prediction.answer.toLowerCase();
  return checkIgcseFormat({kind:"decimal-form",places:2},input,prediction.answer,(left,right)=>compareRationalValues(left,right)===0);
}
