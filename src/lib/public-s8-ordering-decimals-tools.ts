import type {Activity} from "./public-activities";

import {decimalString} from "./public-rounding-tools";

const sign=(x:number,y:number)=>x===y?"=":x>y?">":"<";
export function cardValues([n,d,z,p]:number[]){
  const den=10**p,left=n*den,right=z*d;
  return {a:n/d,b:z/den,left,right,relation:sign(left,right),rule:n+"/"+d+" "+sign(left,right)+" "+decimalString(z,p)};
}
export function commonUnits([n,p,m,q,scale]:number[]){
  const a=n/10**p,b=m/10**q;
  const smallA=Number((a*10**scale).toFixed(4)),smallB=Number(b.toFixed(4));
  return {a,b,smallA,smallB,gap:Number(Math.abs(smallA-smallB).toFixed(4)),relation:sign(smallA,smallB)};
}
export function swimTimes(v:number[]){
  const best=Math.min(...v.slice(0,3)),worst=Math.max(...v.slice(0,3));
  return {best,worst,spread:decimalString(worst-best,2),winners:v.slice(0,3).flatMap((n,i)=>n===best?[i+1]:[])};
}
export function decimalRun([a,r,b,s,n]:number[]){
  const terms=(x:number,y:number)=>Array.from({length:5},(_,i)=>decimalString(x+i*y,2));
  const first=terms(a,r),second=terms(b,s),left=first[n-1],right=second[n-1];
  return {first,second,left,right,rule:left+" "+sign(+left,+right)+" "+right};
}
export type CompareQuantitiesModel="s8SignedCards"|"s8UnitMatch"|"s8SwimClock"|"s8DecimalSteps";
export const compareQuantitiesLabs:Record<CompareQuantitiesModel,Activity>={
  s8SignedCards:{title:"Two cards on one scale",
    fields:[["Numerator",-999,999,1],["Denominator",1,1000,1],["Decimal digits",-99999,99999,1],["Decimal places",0,4,1],["Show comparison",0,1,1]],
    guide:["Read the fraction and the signed decimal. The number line zooms to keep both positions visible. Values increase towards the right.",
      "Predict the order, then show the comparison. Both numerators are rewritten with the same positive denominator.",
      "Choose two negative values close together. Swap the signs and explain what happens to their order."],
    result:v=>cardValues(v).rule},
  s8UnitMatch:{title:"Choose a common unit",
    fields:[["Large-unit digits",0,99999,1],["Large-unit places",0,4,1],["Small-unit digits",0,99999,1],["Small-unit places",0,4,1],["Factor · 1 for 10, 2 for 100, 3 for 1000",1,3,1],["Convert",0,1,1]],
    guide:["Choose the number of small units per large unit. Read the first amount in large units and the second in small units.",
      "Convert the first amount to the smaller unit before comparing. Check the lengths of the two bars.",
      "Set the amounts equal by adjusting the second card. How does the comparison change if the conversion factor changes?"],
    result:v=>{const a=commonUnits(v);return a.smallA+" "+a.relation+" "+a.smallB+" · gap "+a.gap;}},
  s8SwimClock:{title:"Read the finish times",
    fields:[["Lane 1 hundredths",1000,9999,1],["Lane 2 hundredths",1000,9999,1],["Lane 3 hundredths",1000,9999,1],["Reveal finish",0,1,1]],
    guide:["Each row gives a time in seconds. The finish scale starts at the fastest time. Further right means more time taken.",
      "Predict the winning lane and the gap to the slowest. Reveal the finish marks and test a tie.",
      "Change a time by one hundredth. Can the order change even when the times look equal to one decimal place?"],
    result:v=>{const a=swimTimes(v);return "Fastest lane(s) "+a.winners.join(", ")+" · spread "+a.spread+" s";}},
  s8DecimalSteps:{title:"Four moves from the first term",
    fields:[["First A in hundredths",-999,999,1],["Step A in hundredths",-99,99,1],["First B in hundredths",-999,999,1],["Step B in hundredths",-99,99,1],["Term number",1,5,1],["Show order",0,1,1]],
    guide:["Read the starts and changes in hundredths. Decide how many additions lead to the fifth term.",
      "Reveal the terms one at a time. Compare the values at the selected position and test whether they exchange order.",
      "Make the fifth terms equal while keeping different first terms. Compare the initial gap with four times the step difference."],
    result:v=>"Term "+v[4]+" · "+decimalRun(v).rule}
};
export const isCompareQuantitiesModel=(m:string):m is CompareQuantitiesModel=>Object.hasOwn(compareQuantitiesLabs,m);
