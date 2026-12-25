import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export function exactPairs9([x,a,b,c]:number[]){
  const y=(i:number)=>(c-a*i)/b;
  const list=Array.from({length:1+Math.floor(c/a)},(_,i)=>i).filter(i=>(c-a*i)%b===0);
  const valid=list.includes(x);
  const left=c-a*x,answer=value(left,b),index=list.find(i=>i>x)??list[0];
  const report="x = "+x+" · y = "+answer+" · "+(valid?"feasible":"not feasible")+" · "+list.length+" whole pairs";
  return {y,left,answer,list,index,valid,report,rule:"y = ("+c+" − "+a+"x) / "+b};
}
export type Pairs9Model="s9ExactPairs";
export const pairs9Labs:Record<Pairs9Model,Activity>={
  s9ExactPairs:{
    title:"Spend the whole total",
    fields:[["Number x",0,180,1],["Units for each x",1,24,1],["Units for each y",1,24,1],["Fixed total",1,180,1],["Mark whole pairs",0,1,1],["Show calculation",0,1,1]],
    guide:["The rule ax + by = c describes a fixed total. The drawing shows the part with both counts non-negative. The axes use their own scales.",
      "Pick x. Subtract the amount it uses and divide what is left by b. Decide whether y is a possible count.",
      "Mark all whole pairs, including those using only one item type. Test the effect of requiring at least one of each."],
    result:v=>exactPairs9(v).report
  }
};
export const isPairs9Model=(m:string):m is Pairs9Model=>Object.hasOwn(pairs9Labs,m);
