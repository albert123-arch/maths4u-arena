import type {Activity} from "./public-activities";
import {choose} from "./public-s1-distinct-arrangements-tools";
import {discreteMoments,ratioText as p} from "./public-s1-distribution-tables-tools";

export type S1SamplingPositionsModel="s1MarkedSample"|"s1PhysicalPairs"|"s1FirstMarked"|"s1LastMarked"|"s1GivenPosition";
const tags=[[1,1,2,3,4],[0,0,2,2,5],[1,2,2,3,3],[1,1,1,4,4]];
const seq=(n:number)=>Array.from({length:n},(_,i)=>i+1);
export function samplingPositionsTrial(model:S1SamplingPositionsModel,[step,k,c,view]:number[]){
  const sample=model==="s1MarkedSample",pair=model==="s1PhysicalPairs",first=model==="s1FirstMarked",
    last=model==="s1LastMarked",given=model==="s1GivenPosition";
  const r=pair?2:k,b=pair?3:given?4:c,n=r+b,draw=sample?step:2;
  const items=tags[pair?k:0];
  const pairs=items.flatMap((x,i)=>items.flatMap((y,j)=>j<=i?[]:[{i,j,x,y,value:pair&&c?Math.abs(x-y):x+y}]));
  const chosen=pairs[pair?step-1:0];
  const range=seq(n);
  const raw=range.map(i=>last?choose(i-1,r-1):choose(n-i,r-1));
  const accepts=(x:number)=>!given||(c===0?x>=step:c===1?x<=step:x>=step&&x<=step+1);
  const xs=sample?[0,...seq(draw)]:pair?[...new Set(pairs.map(q=>q.value))].sort((x,y)=>x-y):range;
  const cells=xs.map(x=>({x,count:sample?choose(r,x)*choose(b,draw-x):pair?pairs.filter(q=>q.value===x).length:raw[x-1]}));
  const kept=cells.filter(q=>q.count&&accepts(q.x));
  const m=discreteMoments(kept.map(q=>q.x),kept.map(q=>q.count));
  const total=sample?choose(n,draw):pair?10:choose(n,r);
  const peak=Math.max(...cells.map(q=>q.count));
  const low=kept[0].x,high=kept[kept.length-1].x;
  const target=pair?chosen.value:step,weight=kept.find(q=>q.x===target)?.count??0;
  const condition=given?["T ≥ "+step,"T ≤ "+step,step+" ≤ T ≤ "+(step+1)][c]:"";
  const title=sample?"Count the marked objects":pair?"Choose two physical cards":first?"Stop at the first mark":
    last?"Find the final mark":"Restrict the stopping position";
  const caption=sample?"Sample size · "+step:pair?"Physical pair · "+step:given?condition:"Position · "+step;
  const report=(sample?"Support "+low+" to "+high+". Sets "+total:pair?"Score "+target+". Probability "+p(weight,total):
    given?"Kept "+m.total+" of "+total:"P(T = "+step+") "+p(weight,total))+". Mean "+m.mean+". Variance "+m.variance+".";
  const formula=sample?"P(X="+low+")=\\frac{\\binom{"+r+"}{"+low+"}\\binom{"+b+"}{"+(draw-low)+"}}{\\binom{"+n+"}{"+draw+"}}":
    pair?"P(X="+target+")=\\frac{"+weight+"}{10}":
    given?"E(T\\mid C)=\\frac{"+m.first+"}{"+m.total+"}":"P(T="+step+")=\\frac{"+weight+"}{"+total+"}";
  const hint=sample?"The marked count cannot exceed the sample size or the marked stock. It must also leave enough unmarked objects. The formula checks the smallest feasible count.":
    pair?"Each card has its own position, even if its value repeats. Count equally likely physical pairs first, then merge equal scores.":
    first?"Fix the earliest mark and put every other mark later. A stop at the first draw is possible. Count the successful draw itself.":
    last?"The final mark fixes one position. Every other mark must come before it. Use all possible sets of marked positions as the denominator.":
    "C is the displayed condition. Keep only positions meeting it. Divide each retained weight by the new total and calculate both moments again.";
  return {sample,pair,first,last,given,step,k,c,view,r,b,n,draw,items,pairs,chosen,range,raw,accepts,cells,kept,m,total,peak,low,high,target,
    weight,condition,title,caption,report,formula,hint};
}
function lab(title:string,model:S1SamplingPositionsModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>samplingPositionsTrial(model,v).report};
}
const stops:Activity["fields"]=[["Position",1,8,1],["Marked",2,4,1],["Unmarked",2,4,1]];
export const s1SamplingPositionsLabs:Record<S1SamplingPositionsModel,Activity>={
  s1MarkedSample:lab("Change the feasible counts","s1MarkedSample",[["Sample size",1,4,1],["Marked",2,5,1],["Unmarked",2,5,1]],[
    "Choose a sample larger than the unmarked stock.","Find the smallest and largest possible marked counts.","Check the total of the subset weights."
  ]),
  s1PhysicalPairs:lab("Find pairs with the same score","s1PhysicalPairs",[["Pair",1,10,1],["Labels",0,3,1],["Gap",0,1,1]],[
    "Choose one of the ten physical pairs.","Trace every other pair giving the same sum.","Switch to the absolute gap and count ties."
  ]),
  s1FirstMarked:lab("Locate the first marked draw","s1FirstMarked",stops,[
    "Start at the first possible position.","Move the first mark later and count the possible remaining positions.","Identify the first impossible stop."
  ]),
  s1LastMarked:lab("Locate the last marked draw","s1LastMarked",stops,[
    "Locate the earliest possible finish.","Count available positions before the final mark.","Compare the shape with the distribution of the first mark."
  ]),
  s1GivenPosition:lab("Condition on a range of positions","s1GivenPosition",[["Boundary",1,5,1],["Marked",2,4,1],["Range",0,2,1]],[
    "Use four unmarked objects and stop on the first mark.","Discard positions outside the given range.","Compare the conditional mean and variance with the full table."
  ])
};
export const isS1SamplingPositionsModel=(key:string):key is S1SamplingPositionsModel=>Object.hasOwn(s1SamplingPositionsLabs,key);
