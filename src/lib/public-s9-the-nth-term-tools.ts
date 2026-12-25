import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export function linearCards9([first,d,q,n]:number[]){
  const top=(i:number)=>first+d*(i-1);
  const terms=Array.from({length:7},(_,i)=>value(top(i+1),q));
  const offset=first-d;
  const rule=(d===0?"":(d===q?"":d===-q?"−":value(d,q)+" × ")+"n")+(d===0?value(first,q):offset===0?"":(offset>0?" + ":" − ")+value(Math.abs(offset),q));
  const target=value(top(n),q);
  return {terms,target,rule,top,step:value(d,q),report:"Term "+n+" = "+target+" · rule "+rule};
}
export type Position9Model="s9LinearCards";
export const position9Labs:Record<Position9Model,Activity>={
  s9LinearCards:{
    title:"Pair the sequence with its rule",
    fields:[["First numerator",-100,100,1],["Step numerator",-50,50,1],["Shared denominator",1,20,1],["Position to test",1,300,1],["Cover inner cards",0,1,1],["Show step and rule",0,1,1]],
    guide:["The first seven positions are shown. The starting value and the change use the same denominator. Read the vertical direction of growth before calculating.",
      "Cover the inner cards. Use the gap between terms 1 and 7 to find one step. Make a matching card with a rule for position n.",
      "Check the first value and one change. Predict a distant term, then reveal it. Change the denominator to try fractional steps."],
    result:v=>linearCards9(v).report
  }
};
export const isPosition9Model=(m:string):m is Position9Model=>Object.hasOwn(position9Labs,m);
