import type {Activity} from "./public-activities";

import {byFigures,decimalString,roundedQuotient} from "./public-rounding-tools";
import {value} from "./public-fractions-tools";
import {placeMove} from "./public-s8-multiplying-and-dividing-by-tenths-and-hundredths-tools";

export function quotientRoute([n,p,d,neg,dp]:number[]){
  const b=neg?-d:d,top=(neg?-n:n)*10,bottom=d*10**p;
  const start=decimalString(n,p),divisor=decimalString(b,1),scaled=placeMove(n,p-1);
  const a=byFigures(n,p,1),c=byFigures(b,1,1);
  return {start,divisor,scaled,b,a,c,estimate:Number((Number(a)/Number(c)).toPrecision(4)),
    exact:value(top,bottom),answer:roundedQuotient(top,bottom,dp)};
}
export function priceTest([cents,length,trial]:number[]){
  const charge=decimalString(trial*length,3),diff=trial*length-cents*10;
  return {cost:decimalString(cents,2),metres:decimalString(length,1),rate:decimalString(trial,2),diff,charge,
    result:diff===0?"Exact price":diff>0?"Too high":"Too low",price:roundedQuotient(cents,10*length,2)};
}
export type EquivalentDivisionsModel="s8DivScale"|"s8UnitRate";
export const equivalentDivisionsLabs:Record<EquivalentDivisionsModel,Activity>={
  s8DivScale:{title:"Change both numbers together",
    fields:[["Dividend digits",-9999,9999,1],["Dividend places",0,4,1],["Divisor in tenths",1,99,1],["Negative divisor",0,1,1],["Answer places",0,4,1],["Stage",0,2,1]],
    guide:["Estimate using one significant figure for each number. Decide the sign. Multiplying both numbers by ten makes the divisor an integer.",
      "Reveal the scaled division and calculate it. Match the estimate against the exact fraction and the rounded report.",
      "Change the divisor sign. Then change just the number of answer places. Explain what changes the exact value."],
    result:v=>{const q=quotientRoute(v);return q.scaled+" ÷ "+q.b+" = "+q.exact+" · "+v[4]+" d.p. "+q.answer;}},
  s8UnitRate:{title:"Check a price per metre",
    fields:[["Total in cents",1,9999,1],["Length in tenths of a metre",1,99,1],["Trial cents per metre",1,9999,1],["Show test",0,1,1]],
    guide:["One credit is one hundred cents. The bar is split into tenths of a metre. Compare the total charge with a proposed price per metre.",
      "Multiply your trial price by the whole length. Reveal the check, then move the trial rate until the total is close.",
      "Some prices cannot be exact to a cent. Compare two consecutive rates and use the exact quotient to round to the nearest cent."],
    result:v=>{const p=priceTest(v);return p.rate+" × "+p.metres+" = "+p.charge+" · "+p.result+" · nearest cent "+p.price;}}
};
export const isEquivalentDivisionsModel=(m:string):m is EquivalentDivisionsModel=>Object.hasOwn(equivalentDivisionsLabs,m);
