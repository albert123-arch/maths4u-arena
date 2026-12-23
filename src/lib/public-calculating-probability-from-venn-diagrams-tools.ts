import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export type VennProbabilityModel="vpSurvey"|"vpPick";
export const pools=["Everyone","In A","In B","In A or B","Outside A","Outside B"];
const masks=[15,3,6,7,12,9];

export function vennSelection(model:VennProbabilityModel,[a,b,c,d,event,pool]:number[]){
  const counts=model==="vpSurvey"?[b-d,d,c-d,a-b-c+d]:[a,b,c,d];
  const valid=counts.every(x=>x>=0);
  const inside=counts.map((_,i)=>!!(masks[pool]&(1<<i)));
  const hits=inside.map((ok,i)=>ok&&!!(event&(1<<i)));
  const total=(selected:boolean[])=>counts.reduce((s,n,i)=>s+(selected[i]?n:0),0);
  const n=total(inside),k=total(hits);
  const issue=model==="vpSurvey"&&Math.max(b,c)>a?"Neither group can exceed the survey size.":!valid?"Check the totals. Both must be between "+Math.max(0,b+c-a)+" and "+Math.min(b,c)+".":n===0?"Empty pool. Choose a group containing at least one person.":"";
  return {counts,valid,inside,hits,k,n,issue,probability:issue?null:value(k,n)};
}
const event=["Region selection",0,15,1] as const,pool=["Selection pool",0,5,1] as const;
const summary=(m:VennProbabilityModel,v:number[])=>{
  const {issue,k,n,probability}=vennSelection(m,v);
  return issue||pools[v[5]]+" · "+k+" of "+n+" · probability "+probability;
};
export const vennProbabilityLabs:Record<VennProbabilityModel,Activity>={
  vpPick:{title:"Select an event",fields:[["A only",0,99,1],["Both",0,99,1],["B only",0,99,1],["Neither",0,99,1],[...event],[...pool]],
    guide:["Which regions are in the event?","Start with everyone. Toggle a region or try a preset. A tick marks success and a cross excludes a region from the pool.","Keep the event fixed and change the pool. Which two numbers can change?"],
    result:v=>summary("vpPick",v)},
  vpSurvey:{title:"Rebuild the survey",fields:[["Total",1,150,1],["All of A",0,99,1],["All of B",0,99,1],["Both",0,99,1],[...event],[...pool]],
    guide:["Count people in both groups just once.","Set the whole-group totals. Increase Both and watch how the counts on either side change. Try to make a region impossible.","If the two group totals add to more than the survey size, how small can the overlap be?"],
    result:v=>summary("vpSurvey",v)}
};
export const isVennProbabilityModel=(m:string):m is VennProbabilityModel=>Object.hasOwn(vennProbabilityLabs,m);
