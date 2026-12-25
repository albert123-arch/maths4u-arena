import type {Activity} from "./public-activities";
import {denominator} from "./public-rationality-tools";

export function fractionRun9([n,d,byBottom,index]:number[]){
  const row=Array.from({length:12},(_,i)=>{
    const a=byBottom?n:n+i,b=byBottom?d+i:d;
    const result=denominator([a,b]);
    return {...result,a,b,ends:result.rest===1};
  });
  const chosen=row[index-1],count=row.filter(r=>r.ends).length;
  const report=count+" of 12 terminate · "+chosen.a+"/"+chosen.b+" reduces to "+chosen.top+"/"+chosen.base+" · "+
    (chosen.ends?"terminates after "+chosen.places+" decimal places":"recurs, factor "+chosen.rest+" remains");
  return {row,chosen,count,report};
}
export type Termination9Model="s9FractionRun";
export const termination9Labs:Record<Termination9Model,Activity>={
  s9FractionRun:{
    title:"A window of twelve fractions",
    fields:[["First numerator",1,120,1],["First denominator",1,250,1],["Increase numerator or denominator",0,1,1],["Inspect position",1,12,1],["Reveal types",0,1,1]],
    guide:["Keep the denominator fixed. Predict which numerators give terminating decimals. Reveal the types and inspect a counterexample.",
      "Reduce the selected fraction. Strip factors of 2 and 5 from the denominator. What remains?",
      "Switch to increasing the denominator. State a rule and see whether it still works when you change the numerator."],
    result:v=>fractionRun9(v).report
  }
};
export const isTermination9Model=(m:string):m is Termination9Model=>Object.hasOwn(termination9Labs,m);
