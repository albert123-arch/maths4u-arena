import type {Activity} from "./public-activities";

const relations=["<","≤",">","≥"];
export function twoRules9([x,a,b,c,d,i]:number[]){
  const one=(t:number)=>a*t+b,two=(t:number)=>c*t+d;
  const first=one(x),second=two(x);
  const test=(t:number)=>[one(t)<two(t),one(t)<=two(t),one(t)>two(t),one(t)>=two(t)][i];
  const edge=a===c?null:(d-b)/(a-c);
  const term=(m:number,k:number)=>m?(m===1?"":m===-1?"−":m)+"x"+(k>0?" + "+k:k<0?" − "+(-k):""):String(k);
  const rule=term(a,b)+" "+relations[i]+" "+term(c,d);
  const report="At "+x+" · "+first+" "+relations[i]+" "+second+" is "+test(x);
  return {one,two,first,second,rule,test,edge,report};
}
export type Bounds9Model="s9CompareRules";
export const bounds9Labs:Record<Bounds9Model,Activity>={
  s9CompareRules:{
    title:"When does the first rule win?",
    fields:[["Test x",-12,25,.25],["First multiplier",-8,12,1],["First extra",-50,150,1],["Second multiplier",-8,12,1],["Second extra",-50,150,1],["Relation · <, ≤, > or ≥",0,3,1],["Show allowed part",0,1,1]],
    guide:["Read the two linear expressions. The solid line represents the first and the dashed line the second. Slide x to compare heights.",
      "Predict where they meet. Change whether equality is allowed. What changes at a meeting point?",
      "Reveal the allowed part of the displayed window. In a real problem, also check which inputs make sense, such as non-negative whole items."],
    result:v=>twoRules9(v).report
  }
};
export const isBounds9Model=(m:string):m is Bounds9Model=>Object.hasOwn(bounds9Labs,m);
