import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {placementCount} from "./public-am-count-order-tools";
import {groupCount} from "./public-am-combinations-tools";

export type AmCountEquationsModel="amOrderTarget"|"amPairTarget"|"amFactorialBalance"|"amRatioBalance"|"amReverseSize";
const field=(label:string,max:number,min=0):Limit=>[label,min,max,1];
const trial=field("Trial n",16),view=field("View",2);
export const countTargets=[1,2,6,10,12,15,20,21,24,28,30,35,36,42,45,50,55,56,60,64,66,70,72,78,80,84,90,91,100,105,110,120,126,132,156,182,210,220,240,252,330,336,504,720,990,1320,1716,2184,2730,3360,3432];
const target=field("Target index",countTargets.length-1);
const offsets=[[1,0],[2,0],[1,1],[0,2],[0,3],[2,1]];
const arg=(offset:number)=>offset>0?"(n+"+offset+")":offset<0?"(n"+offset+")":"n";
const choose=(n:number,r:number)=>"{}^{"+n+"}C_{"+r+"}";

export function countEquation(model:AmCountEquationsModel,values:number[]){
  const [n,b,c]=values,p=values[2],q=values[3],mode=values.at(-1)!;
  const order=model==="amOrderTarget",pair=model==="amPairTarget",factor=model==="amFactorialBalance";
  const ratio=model==="amRatioBalance",sizes=model==="amReverseSize";
  const r=pair?2:b,index=pair?b:c,goal=ratio?0:countTargets[index];
  const [up,down]=factor?offsets[b]:[0,0];
  const min=factor?down:ratio?r+1:r;
  const valid=n>=min;
  const top=n+up,tail=n-down;
  const terms=factor&&valid?Array.from({length:up+down},(_,i)=>top-i):[];
  const counts=sizes?Array.from({length:n+1},(_,i)=>groupCount(n,i)):[];
  const matches=counts.flatMap((v,i)=>v===goal?[i]:[]);
  const trials=order?[-1,0,1].map(i=>({size:n+i,count:placementCount(n+i,r)})):[];
  const left=ratio&&valid?q*(n-r):0,right=ratio?p*(r+1):goal;
  const value=!valid?0:order?placementCount(n,r):pair?groupCount(n,2):factor?placementCount(top,up+down):
    ratio?left:counts[r];
  const relation=value===right?"=":value<right?"<":">";
  const met=valid&&value===right;
  const reason:string[]=[];
  const formula=order?"{}^nP_{"+r+"}="+goal:pair?"{}^nC_2="+goal:
    factor?"\\frac{"+arg(up)+"!}{"+arg(-down)+"!}="+goal:
    ratio?"\\frac{{}^nC_{r+1}}{{}^nC_r}=\\frac{"+p+"}{"+q+"}":"{}^{"+n+"}C_r="+goal;
  const label=ratio?"n = "+n+" · r = "+r:sizes?"Trial r = "+r:"Trial n = "+n;
  let report="";
  if(!valid){
    report=sizes?"The group cannot be larger than the pool.":factor?"A factorial argument is negative.":
      ratio?"Both group sizes must be possible.":"Too few people.";
    reason.push(sizes?"r\\le "+n:"n\\ge "+min);
  }else{
    if(order)reason.push(Array.from({length:r},(_,i)=>n-i).join("\\times ")+"="+value);
    if(pair)reason.push("\\frac{"+n+"\\times "+(n-1)+"}{2}="+value,
      groupCount(n-1,2)+"+"+(n-1)+"="+value);
    if(factor)reason.push("\\frac{"+top+"!}{"+tail+"!}="+terms.join("\\times "));
    if(ratio)reason.push("\\frac{"+choose(n,r+1)+"}{"+choose(n,r)+"}=\\frac{"+(n-r)+"}{"+(r+1)+"}",
      q+"\\times "+(n-r)+"\\quad\\text{and}\\quad "+p+"\\times "+(r+1));
    if(sizes)reason.push(choose(n,r)+"="+choose(n,n-r)+"="+value);
    report=label+". "+value+" "+relation+" "+right+". "+(met?"Target met.":value<right?"Below target.":"Above target.");
    if(sizes)report+=" All solutions · "+(matches.join(", ")||"none")+".";
  }
  return {n,r,mode,order,pair,factor,ratio,sizes,index,goal,p,q,min,valid,top,tail,terms,counts,matches,trials,
    left,right,value,met,relation,reason,formula,label,report};
}

export const amCountEquationsLabs:Record<AmCountEquationsModel,Activity>={
  amOrderTarget:{
    title:"Recover the pool for named roles",fields:[trial,field("Roles",3,2),target,view],
    guide:["Read the target number of orders. Start with a trial pool large enough for the jobs.",
      "Compare the count with the neighbouring pools, then move n towards the target.",
      "What do two consecutive counts on opposite sides of a target tell you?"],
    result:v=>countEquation("amOrderTarget",v).report
  },
  amPairTarget:{
    title:"Recover the number of people",fields:[trial,target,view],
    guide:["Each dot represents one pair. A row joins one new person to every earlier person.",
      "Increase the pool by one. Count the new dots before checking the total.",
      "How does the triangle explain the factor of two in the pair equation?"],
    result:v=>countEquation("amPairTarget",v).report
  },
  amFactorialBalance:{
    title:"Cancel the common factorial",fields:[trial,field("Equation",offsets.length-1),target,view],
    guide:["Check both factorial arguments before cancelling. The common tail is the smaller factorial.",
      "Change the equation, then vary n. Read the factors left after cancellation.",
      "Can a negative trial value ever be allowed for n here? Try a tail of zero factorial."],
    result:v=>countEquation("amFactorialBalance",v).report
  },
  amRatioBalance:{
    title:"Compare consecutive group sizes",fields:[trial,field("Group size r",7),field("Numerator",5,1),field("Denominator",5,1),view],
    guide:["The numerator counts groups of size r + 1. Predict whether the target ratio is above or below one.",
      "Match the cross products by adjusting n or r. Both sizes must be possible.",
      "Why can a non-integer solution of the equation never represent a pool size?"],
    result:v=>countEquation("amRatioBalance",v).report
  },
  amReverseSize:{
    title:"Find every possible group size",fields:[field("Pool n",14,2),field("Trial r",14),target,view],
    guide:["The horizontal scale is the group size. Predict how many bars will meet the target line.",
      "Test one size and its complement. Change the target to the peak and then above the peak.",
      "When do two matching sizes merge into a single solution?"],
    result:v=>countEquation("amReverseSize",v).report
  }
};
export const isAmCountEquationsModel=(key:string):key is AmCountEquationsModel=>Object.hasOwn(amCountEquationsLabs,key);
