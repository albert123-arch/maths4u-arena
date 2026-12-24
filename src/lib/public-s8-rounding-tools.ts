import type {Activity} from "./public-activities";

import {byFigures,byPlaces,decimalString,exponent} from "./public-rounding-tools";

export function roundingCuts([digits,places,count]:number[]){
  const source=decimalString(digits,places),first=source.search(/[1-9]/);
  const dp=byPlaces(digits,places,count),sf=byFigures(digits,places,count);
  return {source,first,dp,sf,agree:Number(dp)===Number(sf),cut:count-1-exponent(digits,places)};
}
export function measureAreas([w,h,k]:number[]){
  const a=byFigures(w,2,k),b=byFigures(h,2,k);
  const area=decimalString(w*h,4),estimate=Number((Number(a)*Number(b)).toFixed(4));
  return {a,b,area,estimate,final:byFigures(w*h,4,k)};
}
export const cards=["4","0","0","6","9","5"];
export function cardTrial([start,place,figures,reverse]:number[]){
  const order=cards.slice(start).concat(cards.slice(0,start));
  if(reverse)order.reverse();
  const digits=Number(order.join("")),source=order.slice(0,place).join("")+"."+order.slice(place).join("");
  return {order,source,answer:byFigures(digits,6-place,figures)};
}
export type SignificantRoundingModel="s8CutCompare"|"s8AreaPrecision"|"s8Shuffle";
export const significantRoundingLabs:Record<SignificantRoundingModel,Activity>={
  s8CutCompare:{title:"Two rules on one number",
    fields:[["Digits",1,9999999,1],["Source places",0,7,1],["Number to keep",1,4,1],["Show answers",0,1,1]],
    guide:["The first line counts significant figures from the first non-zero digit. The second counts decimal places from the point. The vertical bars show the cuts.",
      "Predict whether the rounded values match. Show the answers, then move the point without changing the digits.",
      "Test a value close to zero, one between 0.1 and 1 and a number above 10. Find one example for each side of your claim."],
    result:v=>{const r=roundingCuts(v);return "s.f. "+r.sf+" · d.p. "+r.dp+" · "+(r.agree?"same value":"different values");}},
  s8AreaPrecision:{title:"Round before or after?",
    fields:[["Width in hundredths",1,999,1],["Height in hundredths",1,999,1],["Significant figures",1,3,1],["Show areas",0,1,1]],
    guide:["Read the original dimensions and predict the area. Select the number of significant figures for the estimate.",
      "Compare the original rectangle with a dashed rectangle using rounded lengths. Multiply the exact dimensions before reporting the final area.",
      "Find a case where rounding each length gives an overestimate, then one where it gives an underestimate."],
    result:v=>{const a=measureAreas(v);return "Exact area "+Number(a.area)+" · estimate "+a.estimate+" · rounded once "+a.final;}},
  s8Shuffle:{title:"Create a rounding challenge",
    fields:[["Rotate digits",0,5,1],["Point after card",1,5,1],["Figures",1,4,1],["Reverse order",0,1,1],["Reveal answer",0,1,1]],
    guide:["Keep all six cards, including both zeros. Rotate or reverse the row and move the decimal point. Extra zeros on the far left do not change the value.",
      "Ask a partner to locate the deciding digit and round to the chosen accuracy before revealing the result.",
      "Design a number that rounds to the next ten. Keep the same digits and move the point. Does the same card still decide?"],
    result:v=>{const r=cardTrial(v);return r.source+" to "+v[2]+" s.f. gives "+r.answer;}}
};
export const isSignificantRoundingModel=(m:string):m is SignificantRoundingModel=>Object.hasOwn(significantRoundingLabs,m);
