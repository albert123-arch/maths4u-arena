import type {Activity} from "./public-activities";
import type {GraphTrial} from "./public-fs-graph";
import {observationPlot} from "./public-fs-ranks";
import {signedTest} from "./public-fs-wilcoxon";
export type FSNonparamMatchedModel="fsSameJob"|"fsRestorePairs"|"fsPairedSpeed"|"fsPairOffsets"|"fsPairedRisk";
export function matchedTrial(model:FSNonparamMatchedModel,values:number[]):GraphTrial{
  const [i,j]=values,raw=model==="fsSameJob",order=model==="fsRestorePairs";
  const delay=model==="fsPairOffsets",risk=model==="fsPairedRisk";
  const reverse=!raw&&!delay&&!risk&&!!j;
  const distances=[4,2,8,1,6,5,3.5];
  const change=raw||order?[-4,2,-8,-1,-6,-5,(.5+i)*(raw&&j?1:-1)]:
    delay?[7,3,5,9,1,4,2,6].map(x=>x===(i===8?9:i)?-x:x):
    risk?[5,10,9,1,3,6,4,2,8,7].map(x=>x===1||x===i+2?x:-x):
    distances.map(x=>{
      const rank=1+distances.filter(y=>y<x).length;
      return (i===8?rank===1||rank===7:rank===i)?x:-x;
    });
  const x=[42,31,45,29,40,36,55,33,51,41].slice(0,change.length).map((v,k)=>v+(delay&&j?2*(k+1):0));
  const y=x.map((v,k)=>v+change[k]),d=change.map(v=>reverse?-v:v);
  const a=signedTest(d,delay?"two":reverse?"higher":"lower",risk&&j ? .01 : .05);
  const chart=observationPlot(raw?d:a.signed,raw?"D":"R");
  const table={caption:"Matched job times in seconds and signed ranks",head:["Job","X","Y","D","R"],
    rows:d.map((v,k)=>[String(k+1),String(x[k]),String(y[k]),String(v),String(a.signed[k])])};
  const sums="P = "+a.P+". Q = "+a.Q+".",formula=reverse?"D=X-Y":"D=Y-X";
  if(raw)return {chart,table,title:"Same job, two methods",formula,
    caption:"Job 7 · old "+x[6]+" s · new "+y[6]+" s",
    guide:"Each job has an old time X and a new time Y. Bars give differences D in seconds. Use Check values for the matched rows. The seven jobs are independent.",
    hint:"Keep each pair together. A negative difference means the new method was faster on that job.",
    report:"Last D = "+d[6]+" s. Faster on "+d.filter(v=>v<0).length+" of 7 jobs."};
  if(order)return {chart,table,title:"Signed ranks in job order",formula,
    caption:"Job 7 · distance "+Math.abs(d[6])+" s",
    guide:"The bars give signed ranks R of the seven differences. The rank belongs to its job even when the distances are sorted. X is old time and Y is new time.",
    hint:"Reversing the subtraction on all pairs preserves the absolute order and exchanges the two rank sums.",
    report:"Last R = "+a.signed[6]+". "+sums+" T = "+a.T+"."};
  return {chart,table,title:delay?"A change in either direction":"Evidence of a time saving",
    formula:formula+",\\quad H_1:m_D"+(delay?"\\ne":reverse?">":"<")+"0",
    caption:delay?"Two-sided · 5%":risk?"One-sided · "+(j?"1%":"5%"):"One-sided · 5% · seven pairs",
    guide:"X is old time and Y is new time. Bars show signed ranks R. Assume independent pairs and continuous symmetric differences and let the subscript D denote the difference population. Test a median difference of zero.",
    hint:delay?"A job-specific delay cancels when applied to both methods. Compare T with the two-sided cutoff.":
      risk?"Two jobs take longer. Sum their ranks. A stricter level changes the critical value but leaves the evidence unchanged.":
      "At setting 8 the adverse ranks are 1 and 7. Otherwise use the selected rank alone, or zero for none. The adverse sum follows the direction of subtraction.",
    report:sums+" Compare "+a.label+" = "+a.stat+" with "+a.cut+". Exact p = "+a.favourable+" / "+a.patterns+"."+(a.reject?" Reject.":" Do not reject.")};
}
function lab(key:FSNonparamMatchedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>matchedTrial(key,v).report};
}
export const fsNonparamMatchedLabs:Record<FSNonparamMatchedModel,Activity>={
  fsSameJob:lab("fsSameJob","Reconstruct the matched times",[["last distance",0,8,1],["Make the last job slower",0,1,1],["View",0,2,1]],[
    "Read X and Y on the same row.","Subtract old time from new time.","Check the last change against the bars."
  ]),
  fsRestorePairs:lab("fsRestorePairs","Carry each sign back to its pair",[["last distance",0,8,1],["Reverse the subtraction",0,1,1],["View",0,2,1]],[
    "Order the seven distances.","Write the signed ranks in job order.","Compare both totals under reversal."
  ]),
  fsPairedSpeed:lab("fsPairedSpeed","Test a saving in time",[["adverse total",0,8,1],["Use old minus new and reverse the alternative",0,1,1],["View",0,2,1]],[
    "Specify a reduction in the median paired time.","Locate the adverse sum.","Reverse the difference and test the same claim."
  ]),
  fsPairOffsets:lab("fsPairOffsets","Shift the paired baselines",[["adverse rank",0,8,1],["Add the same delay to both times in each pair",0,1,1],["View",0,2,1]],[
    "Record both rank sums.","Add a different shared delay to each job.","Check the two-sided decision again."
  ]),
  fsPairedRisk:lab("fsPairedRisk","Contrast two planned levels",[["second positive index",0,8,1],["Use a 1% test",0,1,1],["View",0,2,1]],[
    "Find the two ranks opposing a saving.","Choose the appropriate critical value.","Compare decisions at the two levels."
  ])
};
export const isFSNonparamMatchedModel=(key:string):key is FSNonparamMatchedModel=>Object.hasOwn(fsNonparamMatchedLabs,key);
