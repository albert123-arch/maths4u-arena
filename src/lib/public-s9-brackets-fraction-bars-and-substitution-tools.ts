import type {Activity} from "./public-activities";

export type BracketsBars9Model="s9FractionScope";
export function fractionScope9([x,a,b,c,k]:number[]){
  // A: (x + a)/(b − c), B: x + a/(b − c), C: (x + a)/b − c, D: x + a/b − c.
  const den=k<3?b-c:b;
  if(!den)return "Undefined";
  const num=[x+a,x*den+a,x+a-c*b,(x-c)*b+a][k-1];
  function gcd(p:number,q:number):number{return q?gcd(q,p%q):Math.abs(p)}
  const unit=gcd(num,den)*Math.sign(den);
  return String(num/unit)+(den===unit?"":"/"+den/unit);
}
export const scopes9=["Group both","Group bottom","Group top","No brackets"];
export const bracketsBars9Labs:Record<BracketsBars9Model,Activity>={
  s9FractionScope:{
    title:"Change the reach of a fraction bar",
    fields:[["Input x",-20,50,1],["Added value",-10,40,1],["Divisor",1,20,1],["Amount subtracted",0,20,1],["Grouping",1,4,1],["Reveal answer",0,1,1]],
    guide:["Identify what the bar groups above and below. Predict the final operation. Read the single-line expression.",
      "Choose which brackets to keep. Check the same four numbers with each grouping. Try a negative value for x.",
      "Set the last two numbers equal. Explain which versions become undefined and why."],
    result:v=>scopes9[v[4]-1]+" · "+fractionScope9(v)
  }
};
export const isBracketsBars9Model=(m:string):m is BracketsBars9Model=>Object.hasOwn(bracketsBars9Labs,m);
