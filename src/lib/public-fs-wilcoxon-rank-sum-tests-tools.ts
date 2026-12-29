import type {Activity} from "./public-activities";
import {type GraphTrial} from "./public-fs-graph";
import {pooledRanks,observationPlot} from "./public-fs-ranks";
import {allocationTail} from "./public-fs-rank-sum";
export type FSNonparamRankSumModel="fsOneOrder"|"fsReverseRanks"|"fsSmallB"|"fsPoolSides"|"fsEqualGroups";
export function rankSumTrial(model:FSNonparamRankSumModel,values:number[]):GraphTrial{
  const [i,j]=values,first=model==="fsOneOrder",reverse=model==="fsReverseRanks";
  const smallerB=model==="fsSmallB",equal=model==="fsEqualGroups",two=model==="fsPoolSides"&&!!j;
  const m=equal?5:4,n=10-m;
  const selected=Array.from({length:m},(_,k)=>k+1+Math.min(n,Math.max(0,i-(m-k-1)*n)));
  const chosen=selected.map(k=>reverse?11-k:k);
  const ranks=Array.from({length:10},(_,k)=>k+1),low=ranks.filter(k=>chosen.includes(k)).map(k=>8+2*k);
  const rest=ranks.filter(k=>!chosen.includes(k)).map(k=>8+2*k);
  const a=first?[j?27:8,12,19,9.5+2*i]:smallerB?rest:low;
  const b=first?[10,14,17,21,24,j?8:27]:smallerB?low:rest;
  const pool=pooledRanks(a,b),top=reverse&&!!j;
  const table={caption:"One order for both groups",head:["Rank","Value","Group","Reverse"],
    rows:pool.rows.map(r=>[String(r.rank),String(r.v),r.group,String(11-r.rank)])};
  const chart=observationPlot(pool.rows.map(r=>top?11-r.rank:r.v),top?"rev":"value",pool.rows.map(r=>r.group==="B"),"r");
  const totals="A = "+pool.A+". B = "+pool.B+".";
  const key="Solid caps show A and dashed caps show B. The horizontal position is the ascending rank r. ";
  if(first)return {chart,table,title:"Retain each group label",formula:"R_A+R_B=10(11)/2",
    caption:"Moving value in A = "+a[3],guide:key+"The bar height is the measurement. Open Check values to see the two rank directions.",
    hint:"Rank the pooled sample from 1 to 10. When an observation moves past another from the same group their individual ranks change but their rank total stays fixed.",
    report:totals+" Total = "+(pool.A+pool.B)+"."};
  if(reverse)return {chart,table,title:"Reverse the positions of A",formula:"r'=11-r",
    caption:top?"Height gives the reversed rank":"Height gives the measurement",
    guide:key+"A has four observations. Reverse each of their ranks to express high measurements using a small sum.",
    hint:"A rank and its reverse add to eleven. Add the four reversed ranks belonging to A. The six ranks in B answer a different question.",
    report:totals+" Reversed A = "+pool.reverse+". Both A sums = "+(pool.A+pool.reverse)+"."};
  const useB=smallerB||(equal&&!!j),high=useB&&!!j;
  const R=useB?pool.B:pool.A;
  const aTail=allocationTail(m,n,R,two?"both":high?"high":"low");
  const claim=two?"Either direction":smallerB&&!j?"A tends to be larger":"A tends to be smaller";
  return {chart,table,title:equal?"Two groups of five":smallerB?"B is the smaller sample":"One or two extreme tails",
    formula:"R_"+(useB?"B":"A")+(high?"'":"")+"="+(high?m*11-R:R),
    caption:claim+" · use "+(useB?"B":"A"),
    guide:key+"Test identical continuous symmetric distributions at 5% with independent samples and no ties. For a location comparison assume the same shape and spread.",
    hint:equal?"The two sizes are equal. Low ranks in A correspond to high ranks in B. Reverse B to keep the same direction.":
      smallerB?"For A to tend higher, B should have small ranks. For A to tend lower, reverse the ranks of B before testing.":
      "Under the null there are 210 equally likely sets of four positions for A. For two tails include the equally extreme allocations at the opposite end.",
    report:totals+" Compare "+aTail.stat+" with "+aTail.cut+". Exact p = "+aTail.ways+" / "+aTail.total+"."+(aTail.reject?" Reject.":" Do not reject.")};
}
function lab(key:FSNonparamRankSumModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>rankSumTrial(key,v).report};
}
export const fsNonparamRankSumLabs:Record<FSNonparamRankSumModel,Activity>={
  fsOneOrder:lab("fsOneOrder","Pool the labelled measurements",[["moving value",0,8,1],["Exchange the extreme labels",0,1,1],["View",0,2,1]],[
    "Sort all ten measurements together.","Record the positions of A.","Add the two rank totals as a check."
  ]),
  fsReverseRanks:lab("fsReverseRanks","Read the order from either end",[["distance from top",0,8,1],["Display ranks from largest to smallest",0,1,1],["View",0,2,1]],[
    "Locate the four A bars.","Read each position from the other end.","Check the two sums for A."
  ]),
  fsSmallB:lab("fsSmallB","Follow the smaller sample",[["distance from bottom",0,8,1],["Predict lower values for A",0,1,1],["View",0,2,1]],[
    "Select B as the smaller sample.","Decide which way B should move.","Compare the adverse sum with the cutoff."
  ]),
  fsPoolSides:lab("fsPoolSides","Count extreme allocations",[["distance from minimum",0,8,1],["Test for either shift",0,1,1],["View",0,2,1]],[
    "Choose the direction before sampling.","Count allocations at least as extreme.","Compare the two table columns."
  ]),
  fsEqualGroups:lab("fsEqualGroups","Keep the claim when switching groups",[["distance from minimum",0,8,1],["Use B for the calculation",0,1,1],["View",0,2,1]],[
    "Test whether A tends to be smaller.","Switch to the other group of five.","Check the probability and the decision."
  ])
};
export const isFSNonparamRankSumModel=(key:string):key is FSNonparamRankSumModel=>Object.hasOwn(fsNonparamRankSumLabs,key);
