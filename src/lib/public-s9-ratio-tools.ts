import type {Activity} from "./public-activities";
export function compareRates9([a,b,c,d]:number[]){
  const gap=a*(c+d)-c*(a+b);
  const values=[a/(a+b),c/(c+d)];
  const percentages=values.map(x=>Number((100*x).toFixed(2))+"%");
  return {gap,values,percentages,report:(gap===0?"Equal rates":gap>0?"A higher":"B higher")+" · "+percentages.join(" and ")};
}
export type Ratio9Model="s9CompareRates";
export const ratio9Labs:Record<Ratio9Model,Activity>={
  s9CompareRates:{
    title:"Compare two success rates",
    fields:[["A successes",1,100,1],["A misses",0,100,1],["B successes",1,100,1],["B misses",0,100,1],["Show counts or proportions",0,1,1],["Check rates",0,1,1]],
    guide:["The solid part of a strip is the number of successes. The dashed part shows misses. Compare the counts first.",
      "Switch to equal widths for a fair comparison of proportions. The denominator is the whole strip.",
      "Check percentages to at most two decimal places. Can a player with fewer successes have a higher success rate?"],
    result:v=>compareRates9(v).report
  }
};
export const isRatio9Model=(m:string):m is Ratio9Model=>Object.hasOwn(ratio9Labs,m);
