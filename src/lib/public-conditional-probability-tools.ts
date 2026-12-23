import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export type ConditionalProbabilityModel="cpDraw"|"cpRoutes"|"cpTable";
const masks=[15,3,12,5,10,7,14,6,9];
export const conditions=["All paths","First R","First B","Last R","Last B","At least one R","At least one B","Different","Same"];
export const tableConditions=["Everyone","Row A","Row B","Column Y","Column N"];

export function conditionalPaths(model:ConditionalProbabilityModel,v:number[]){
  const [a,b,c,d,e,f]=v,mask=v.at(-2)!,pool=v.at(-1)!;
  const table=model==="cpTable",draw=model==="cpDraw";
  const weights=table?[a,b,c,d]:draw?[a*(a-1),a*b,b*a,b*(b-1)]:[a*c*(e+f),a*d*(e+f),b*e*(c+d),b*f*(c+d)];
  const branches=draw?[[a-1,b],[a,b-1]]:[[c,d],[e,f]];
  const total=weights.reduce((x,y)=>x+y);
  const names=table?["AY","AN","BY","BN"]:["RR","RB","BR","BB"];
  const paths=weights.map((w,i)=>{
    const row=i>>1,inside=!!(masks[pool]&(1<<i)),chosen=!!(mask&(1<<i));
    const [r,s]=table?[0,1]:branches[row];
    return {name:names[i],w,inside,chosen,hit:inside&&chosen,probability:total?value(w,total):"–",
      first:table?"":value(row?b:a,a+b),second:table?"":value(i%2?s:r,r+s)};
  });
  const sum=(key:"inside"|"hit")=>paths.reduce((s,p)=>s+(p[key]?p.w:0),0);
  const n=sum("inside"),k=sum("hit");
  return {paths,n,k,total,mask,pool,probability:n?value(k,n):null};
}
const result=(model:ConditionalProbabilityModel,v:number[])=>{
  const {n,k,total,probability}=conditionalPaths(model,v);
  if(!n)return "Impossible condition · no probability is defined.";
  return "Allowed "+value(n,total)+" · joint "+value(k,total)+" · answer "+probability;
};
const event=["Target cells",0,15,1] as const,condition=["Condition",0,8,1] as const;
export const conditionalProbabilityLabs:Record<ConditionalProbabilityModel,Activity>={
  cpDraw:{title:"Draw without replacement",fields:[["Red",1,15,1],["Blue",1,15,1],[...event],[...condition]],
    guide:["Which count falls after the first draw?","Keep the counter out. Choose the desired paths, then impose a condition. Compare First R with At least one R.","Can a condition leave no possible path? Try a bag with one of each colour."],
    result:v=>result("cpDraw",v)},
  cpRoutes:{title:"Different second forks",fields:[["First R weight",1,15,1],["First B weight",1,15,1],["R after R",0,15,1],["B after R",1,15,1],["R after B",0,15,1],["B after B",1,15,1],[...event],[...condition]],
    guide:["Predict which route contributes more to a final R.","Set the weights at each fork separately. Choose RR as the target and Last R as the condition. The allowed paths have a common ending.","When can you ignore the first set of weights?"],
    result:v=>result("cpRoutes",v)},
  cpTable:{title:"Restrict a two-way table",fields:[["A yes",0,100,1],["A no",0,100,1],["B yes",0,100,1],["B no",0,100,1],[...event],["Condition",0,4,1]],
    guide:["Which row or column does the condition keep?","Enter counts for groups A and B. Y means yes and N means no. Select a target cell and compare the results for Row A and Column Y.","Why does the same count represent different fractions of a row and a column?"],
    result:v=>result("cpTable",v)}
};
export const isConditionalProbabilityModel=(m:string):m is ConditionalProbabilityModel=>Object.hasOwn(conditionalProbabilityLabs,m);
