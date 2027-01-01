import {storyLabs} from "./public-fm-story";
import {binomialMasses} from "./public-s2-binomial";
import {countTest,risk,inRegion} from "./public-s2-discrete-test";
import {chanceText as fmt,decimal,tailName} from "./public-s2-normal-test";
function regions(kind:"edges"|"budget"|"both"|"acceptance"|"context",n:number,i:number,j:number){
  const edges=kind==="edges",budget=kind==="budget",both=kind==="both",acceptance=kind==="acceptance",context=kind==="context";
  const p=both&&i?.35:context?.25:.5;
  const bars=binomialMasses(16,p);
  const tail=both||acceptance&&i?"two":i?"lower":"upper";
  const alpha=budget?(n+1)/100:both&&j||context&&j?.1:.05;
  const obs=budget?(i?4:12):n;
  const test=countTest(bars,tail,obs,alpha);
  const left=edges&&i?n:test.left,right=edges&&!i?n:test.right;
  const accept=!!j&&(acceptance||edges||budget);
  const selected=risk(bars,left,right);
  const area=accept?1-selected:selected;
  const fit=selected<=alpha;
  const title=edges?"Propose a boundary":budget?"Adjust the level":both?"Find two critical tails":
    acceptance?"Read the complement":"Decide on a fault rate";
  const parameter=edges?"Proposed cut "+n:budget?"Level "+(n+1)+"%":"Observed count "+n;
  const heading=edges?(i?"X ≤ ":"X ≥ ")+n:budget?"Level "+(n+1)+"% · "+tailName(tail):
    both?"p = "+p+" · level "+decimal(100*alpha)+"%":context?(i?"Fewer":"More")+" faults · X = "+n:"Observation "+n;
  const detail=edges||acceptance?(accept?"Outside ":"Inside ")+"area "+fmt(area):test.region;
  const status=edges?(fit?"Rejection area ≤ 5%":"Rejection area > 5%"):
    budget?"Actual size "+fmt(selected):context?(test.reject?"Evidence of "+(i?"decrease":"increase"):"Insufficient evidence"):test.decision;
  const formula="X\\sim\\mathrm B(16,"+p+")";
  const guide=edges?"Move the proposed cutoff for a one-tailed test. Underlines mark included counts. Keep the rejection probability at most 0.05, then try including one more count. Switch to its complement.":
    budget?"Change the maximum rejection probability. The rule selects the largest permitted tail. The marker stays at the observed value while the cutoff jumps between integers.":
    both?"Each rejection tail may use at most half the level. Move the observed count. The underlined tails need not have the same actual area. Try a less symmetric null model.":
    acceptance?"Move the observation through the possible counts. Switch the underlining from rejection to non-rejection while keeping the same decision rule.":
    "Inspect 16 independently chosen parts. The null fault probability is 0.25. Choose an increase or a decrease, then move the observed count through the critical region.";
  const tip=edges?"The boundary itself is included. A complement must exclude that boundary.":
    budget?"A discrete test can have actual size below the stated significance level.":
    both?"Split the probability allowance, not the number of counts. A tail can even be empty if its first outcome is too probable.":
    "Outside the rejection region there is insufficient evidence for the chosen alternative. That is not proof of the null.";
  const rows=[["Null p",String(p)],["Level",decimal(alpha)],["Rejection rule",edges?heading:test.region],
    ["Rejection area",fmt(selected)],["Remaining area",fmt(1-selected)],...(edges?[["Largest valid tail",test.region]]:
      [["Observed count",String(obs)],["Decision",test.decision]])];
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  return {kind,title,formula,guide,tip,report,parameter,heading,detail,status,rows,columns:["Item","Value"],
    caption:"Partition of the null distribution",bars,left,right,obs,accept,area,selected,test,p,fit,observedInRegion:inRegion(obs,left,right)};
}

export type S2RegionsModel="s2RegionsEdge"|"s2RegionsBudget"|"s2RegionsBoth"|"s2RegionsAcceptance"|"s2RegionsContext";
export function regionTrial(model:S2RegionsModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2RegionsEdge")return regions("edges",n,i,j);
  if(model==="s2RegionsBudget")return regions("budget",n,i,j);
  if(model==="s2RegionsBoth")return regions("both",n,i,j);
  if(model==="s2RegionsAcceptance")return regions("acceptance",n,i,j);
  return regions("context",n,i,j);
}

const lab=storyLabs(regionTrial,"Test setting");
export const s2RegionsLabs={
  s2RegionsEdge:lab("s2RegionsEdge","Try a critical boundary","Use the lower tail","Mark the complement"),
  s2RegionsBudget:lab("s2RegionsBudget","Set a significance limit","Try a lower test","Mark non-rejection"),
  s2RegionsBoth:lab("s2RegionsBoth","Find two discrete tails","Use null p of 0.35","Set a 10% level"),
  s2RegionsAcceptance:lab("s2RegionsAcceptance","Mark the acceptance region","Use a two-tailed test","Underline the acceptance region"),
  s2RegionsContext:lab("s2RegionsContext","Test a fault count","Investigate a decrease","Use a 10% level")
};
export const isS2RegionsModel=(key:string):key is S2RegionsModel=>Object.hasOwn(s2RegionsLabs,key);
