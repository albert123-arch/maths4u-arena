import type {Activity} from "./public-activities";
import {highestFactor} from "./public-equivalent-tools";
import {value} from "./public-fractions-tools";
import {mixedLabel} from "./public-s8-subtracting-mixed-numbers-tools";

const lcm=(a:number,b:number)=>a/highestFactor(a,b)*b;
export function paths9([a,b,c,d,e,f]:number[]){
  const den=lcm(lcm(b,d),f),left=a*(den/b),take=c*(den/d),last=e*(den/f),mid=left-take;
  const short=mid-last,long=mid+last;
  const label=(x:number)=>value(x,den)+" = "+mixedLabel(x,den);
  const report="Left to right "+value(long,den)+" · grouped "+value(short,den)+" · gap "+value(2*last,den);
  return {den,left,take,last,mid,short,long,label,report};
}
export type SumPaths9Model="s9BracketPaths";
export const sumPaths9Labs:Record<SumPaths9Model,Activity>={
  s9BracketPaths:{
    title:"One sign, two journeys",
    fields:[["A numerator",0,120,1],["A denominator",1,30,1],["B numerator",0,90,1],["B denominator",1,30,1],["C numerator",0,90,1],["C denominator",1,30,1],["Compare routes",0,1,1],["Show fractions",0,1,1]],
    guide:["Estimate A − B + C. First move left by B. Where should you land after adding C?",
      "Compare this with subtracting B + C together. The total leftward distance is now B + C.",
      "Change only C and predict the gap. When do both routes finish at the same point?"],
    result:v=>paths9(v).report
  }
};
export const isSumPaths9Model=(m:string):m is SumPaths9Model=>Object.hasOwn(sumPaths9Labs,m);
