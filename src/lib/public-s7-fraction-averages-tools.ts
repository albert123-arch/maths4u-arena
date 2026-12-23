import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export function fiveReadings(v:number[]){
  const data=v.slice(0,5),ordered=[...data].sort((a,b)=>a-b);
  const total=data.reduce((sum,x)=>sum+x,0);
  const counts=[...new Set(ordered)].map(n=>({n,count:data.filter(x=>x===n).length}));
  const highest=Math.max(...counts.map(r=>r.count));
  const modes=highest===1?[]:counts.filter(r=>r.count===highest).map(r=>r.n);
  return {ordered,total,median:ordered[2],modes,span:ordered[4]-ordered[0]};
}
export function spreadRows([centre,gap,outer]:number[]){
  return [centre-gap,centre,centre+gap].map((n,i)=>({n,count:i===1?100-2*outer:outer}));
}
export type FractionAveragesModel="s7FiveReadings"|"s7SpreadRows";
export const fractionAveragesLabs:Record<FractionAveragesModel,Activity>={
  s7FiveReadings:{title:"Balance five readings",
    fields:[["A in twelfths",1,30,1],["B in twelfths",1,30,1],["C in twelfths",1,30,1],
      ["D in twelfths",1,30,1],["E in twelfths",1,30,1],["Order the readings",0,1,1]],
    guide:["All five times are measured in twelfths of a minute. Estimate the mean before counting the parts.",
      "Put the bars in order to find the median. Locate the mean line. Decrease one reading and increase another by the same number of parts.",
      "Which measure must stay fixed? Can you move the median or change the mode without changing the total?"],
    result:v=>{
      const {total,median,modes,span}=fiveReadings(v);
      return "Mean "+value(total,60)+" · median "+value(median,12)+" · mode "+(modes.map(n=>value(n,12)).join(" and ")||"none")+" · range "+value(span,12);
    }},
  s7SpreadRows:{title:"One hundred trials",
    fields:[["Centre in twelfths",11,20,1],["Gap on each side",1,10,1],["Count at each end",1,40,1],["Show products",0,1,1]],
    guide:["Look for pairs equally far from the centre. Predict which time occurs most often.",
      "Vary the gap with fixed counts. Then keep the times fixed and move trials from the centre to both ends. Reveal the products to check the total.",
      "When do the two end times become more common than the centre? Can the range show how often an extreme time occurs?"],
    result:v=>{
      const [left,middle,right]=spreadRows(v);
      return "Mean and median "+value(middle.n,12)+" · mode "+(middle.count>left.count?value(middle.n,12):value(left.n,12)+" and "+value(right.n,12))+" · range "+value(right.n-left.n,12);
    }}
};
export const isFractionAveragesModel=(m:string):m is FractionAveragesModel=>Object.hasOwn(fractionAveragesLabs,m);
