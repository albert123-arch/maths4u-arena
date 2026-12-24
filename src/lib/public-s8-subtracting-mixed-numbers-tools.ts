import type {Activity} from "./public-activities";

import {align,value} from "./public-fractions-tools";

export type MixedDifferencesModel="s8Exchange"|"s8MixedPieces";
export function mixedLabel(n:number,d:number):string{
  if(n<0)return "−"+mixedLabel(-n,d);
  const whole=Math.floor(n/d),part=n%d;
  return !part?String(whole):(whole?whole+" ":"")+value(part,d);
}
export function difference([a,b,d,c,e,f]:number[]){
  const {left,right,den}=align([b,d,e,f]),trade=left<right?1:0;
  const n=(a-c)*den+left-right;
  return {den,left,right,trade,n,valid:b<d&&e<f&&n>=0,
    after:left+trade*den,whole:a-c-trade,estimate:Math.round(a+b/d)-Math.round(c+e/f)};
}
export function pieces([a,b,c,d]:number[]){
  return [a,b,c,a+b,b+c,a+2*b+c,a+b+c].map(n=>mixedLabel(n,d));
}
export const mixedDifferencesLabs:Record<MixedDifferencesModel,Activity>={
  s8Exchange:{
    title:"Exchange a whole for equal parts",
    fields:[["A wholes",0,15,1],["A numerator",0,15,1],["A denominator",2,16,1],["B wholes",0,15,1],["B numerator",0,15,1],["B denominator",2,16,1],["Step",1,3,1]],
    guide:["Write the two fractional parts in the same unit. Is the first strip long enough to remove the second?",
      "Keep each fractional part below one. Estimate by rounding each quantity to the nearest whole, rounding halves up. Compare the strips, exchange if needed and subtract.",
      "Change one numerator to avoid exchanging. When is the exact result smaller than the difference of the whole parts?"],
    result:v=>{
      const {valid,n,den,trade,estimate}=difference(v);
      return valid?"Estimate "+estimate+" · "+(trade?"exchange one whole":"no exchange")+" · exact difference "+mixedLabel(n,den):"Use proper fractional parts and A at least as large as B";
    }
  },
  s8MixedPieces:{
    title:"Rebuild the missing length",
    fields:[["Pieces in A",1,80,1],["Pieces in B",1,80,1],["Pieces in C",1,80,1],["Parts per unit",2,16,1],["Pyramid",0,1,1],["Reveal B",0,1,1]],
    guide:["The three amounts can be joined end to end or used as the bottom row of a sum pyramid.",
      "Predict B from the total and the two end parts. Switch to the pyramid, where each block is the sum of the two below.",
      "How often does B appear in the top block? How does that change your subtraction?"],
    result:v=>{
      const [,b,,left,right,top,total]=pieces(v);
      return v[4]?"Middle row "+left+" and "+right+" · top "+top+" · B = "+b:"Total "+total+" · B = "+b;
    }
  }
};
export const isMixedDifferencesModel=(m:string):m is MixedDifferencesModel=>Object.hasOwn(mixedDifferencesLabs,m);
