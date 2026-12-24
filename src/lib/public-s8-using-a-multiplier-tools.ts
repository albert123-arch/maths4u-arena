import type {Activity} from "./public-activities";

import {tidyPercent} from "./public-s8-percentage-increases-and-decreases-tools";

export type Multiplier8Model="s8Multiplier"|"s8ShopChoice"|"s8FourChanges"|"s8WaterLevels";
export const actionWords=["of","increase by","decrease by"];
export function applyPercent([a,p,op]:number[]){
  const factor=(op===0?p:100+(op===1?p:-p))/100;
  return {factor,amount:tidyPercent(a*factor),rate:tidyPercent(100*(factor-1))};
}
export function compareOffers([a,p,b,q,high]:number[]){
  const A=tidyPercent(a*(100+p)/100),B=tidyPercent(b*(100+q)/100);
  return {A,B,gap:tidyPercent(Math.abs(A-B)),best:A===B?"tie":(A>B)===!!high?"A":"B"};
}
export function traceChanges(v:number[]){
  const k=v[5],previous=v[k-1],now=v[k],difference=now-previous;
  return {previous,now,difference,rate:tidyPercent(100*difference/previous),total:tidyPercent(100*(v[4]-v[0])/v[0])};
}
export function tankReadings([capacity,x,y]:number[]){
  const before=capacity*x/100,after=capacity*y/100;
  return {before,after,points:y-x,rate:tidyPercent(100*(y-x)/x)};
}
const size=(title:string):[string,number,number,number]=>[title,1,20000,1];
const change=(title:string):[string,number,number,number]=>[title,-100,200,.5];
export const multiplier8Labs:Record<Multiplier8Model,Activity>={
  s8Multiplier:{
    title:"One percentage, three instructions",
    fields:[size("Reference amount"),["Percentage",0,250,.5],["Operation (0 of, 1 increase, 2 decrease)",0,2,1]],
    guide:["Predict which instruction keeps the original amount and adds more. Select an instruction and read the highlighted bar.",
      "Keep the percentage fixed and change the instruction. Compare the three multipliers at 0%, 50% and 100%.",
      "When does a multiplier give a negative result? Is this result suitable for a remaining quantity of water?"],
    result:v=>{const {factor,amount,rate}=applyPercent(v);return "Multiplier "+factor+" · result "+amount+" · signed change "+rate+"%"}
  },
  s8ShopChoice:{
    title:"Choose by comparing the results",
    fields:[size("A initial"),change("A change (%)"),size("B initial"),change("B change (%)"),["Prefer (0 smaller, 1 larger)",0,1,1]],
    guide:["Decide if the aim is a low price or a large quantity. Predict the winner before calculating both totals.",
      "Vary B’s initial value to find a tie. Keep the two rates fixed and move just past the tie.",
      "Create two offers where a larger discount gives a higher final price. Give both savings to justify your example."],
    result:v=>{const {A,B,gap,best}=compareOffers(v);return "A "+A+" · B "+B+" · gap "+gap+" · "+(best==="tie"?"tie":"choose "+best)}
  },
  s8FourChanges:{
    title:"Compare consecutive readings",
    fields:[size("Start"),size("Reading 1"),size("Reading 2"),size("Reading 3"),size("Reading 4"),["Interval ending at",1,4,1]],
    guide:["Each point is a measured amount at an equally spaced time. Predict which interval has the largest increase in units.",
      "Step through the four intervals. Read the change as a percentage of the amount at the left end of each interval.",
      "Keep the first and last points fixed. Which changes can alter the overall percentage?"],
    result:v=>{const {difference,rate,total}=traceChanges(v);return "Change "+difference+" units · "+rate+"% · overall "+total+"%"}
  },
  s8WaterLevels:{
    title:"A full tank or the earlier level?",
    fields:[size("Capacity in litres"),["Earlier fullness (%)",1,100,1],["Later fullness (%)",0,100,1],["Show litres",0,1,1]],
    guide:["The two pictures represent one tank at two different times. Count a difference in percentage points on the full scale.",
      "Switch to litres. Compare the volume gained or lost with the earlier amount of water.",
      "Double the capacity and keep the two levels fixed. Which comparisons in your report stay the same?"],
    result:v=>{const {before,after,points,rate}=tankReadings(v);return before+" to "+after+" L · "+points+" percentage points · change "+rate+"%"}
  }
};
export const isMultiplier8Model=(m:string):m is Multiplier8Model=>Object.hasOwn(multiplier8Labs,m);
