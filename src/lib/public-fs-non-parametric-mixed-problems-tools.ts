import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {observationPlot,pooledRanks} from "./public-fs-ranks";
import {signTail} from "./public-fs-sign-law";
import {signedTest} from "./public-fs-wilcoxon";
import {allocationTail} from "./public-fs-rank-sum";
import {rankMoments} from "./public-fs-signed-rank-normal-approximation-tools";
import {pooledMoments} from "./public-fs-normal-rank-sum-tests-tools";
import {boundedPhi} from "./public-fs-normal-goodness-of-fit-tools";
import {normalDensity} from "./public-fs-inference";
export type FSNonparamMixedModel="fsAuditSigns"|"fsAuditPairs"|"fsAuditPool"|"fsAuditSignedZ"|"fsAuditPoolZ";
const decision=(p:number)=>p<=.05?" Reject at 5%.":" Do not reject at 5%.";
export function mixedRankTrial(model:FSNonparamMixedModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsAuditSigns"){
    const d=[1,3,5,2,6,9,4,8,7].map(x=>x<=i?x:-x),a=signTail(9,i,j?"two":"lower");
    return {title:"Median dispatch delay",formula:j?"H_1:m\\ne26":"H_1:m<26",
      caption:"Above 26 minutes · "+i+" of 9",
      guide:"Independent continuous delays may be skewed. Each bar gives the difference from 26 minutes. Predict a lower population median or use a separate question about any difference.",
      hint:"The number S of positive deviations has a binomial null distribution. For a fall in the median include every count up to S. A two-sided calculation uses the smaller tail twice.",
      report:"S = "+i+". Exact p = "+a.count+" / 512."+decision(a.p),
      chart:observationPlot(d,"D"),table:{caption:"Observed delays and direction",head:["Item","Delay","Sign"],
        rows:d.map((v,k)=>[String(k+1),String(v+26),v>0?"+":"−"])}};
  }
  if(model==="fsAuditPairs"){
    const x=[28,34,41,33,38,27,46,36,50],gain=[4,7,1,5,2,9,8,3,6].map(r=>r===1||r===i+2?-r:r);
    const d=gain.map(v=>j?-v:v),a=signedTest(d,j?"lower":"higher");
    return {title:"Scores for the same nine learners",formula:j?"D=X-Y,\\quad H_1:m_D<0":"D=Y-X,\\quad H_1:m_D>0",
      caption:"Adverse ranks 1 and "+(i+2),
      guide:"Scores X and Y are before and after. Bars show signed ranks of D. Assume independent pairs and continuous symmetric changes. The question is whether scores tend to improve.",
      hint:"The two losses supply the adverse ranks. Changing the subtraction exchanges P and Q. Change the alternative as well to keep the research question fixed.",
      report:"P = "+a.P+". Q = "+a.Q+". Exact p = "+a.favourable+" / 512."+decision(a.favourable/512),
      chart:observationPlot(a.signed,"rank"),table:{caption:"Matched scores and signed ranks",head:["ID","X","Y","D","Rank"],
        rows:d.map((v,k)=>[String(k+1),String(x[k]),String(x[k]+gain[k]),String(v),String(a.signed[k])])}};
  }
  if(model==="fsAuditPool"){
    const positions=[1,2,3+Math.max(0,i-5),4+Math.min(5,i)].map(r=>10-r);
    const all=[13,15,17,18,21,23,24,27,31],inA=(v:number,k:number)=>positions.includes(k+1);
    const ranks=pooledRanks(all.filter(inA),all.filter((v,k)=>!inA(v,k)));
    const a=allocationTail(4,5,ranks.A,j?"both":"high");
    return {title:"Two independent material samples",formula:"R'_A=40-R_A",
      caption:j?"Any difference · two tails":"A lasts longer · one tail",
      guide:"Solid caps identify the four A lifetimes and dashed caps the five B lifetimes in ascending order. Assume independent observations from continuous symmetric populations with the same shape and spread.",
      hint:"For longer life in A use small reversed ranks of A. For either direction use the smaller A sum and the two-sided table entry.",
      report:"A = "+ranks.A+". Reversed A = "+ranks.reverse+". Cutoff = "+a.cut+". Exact p = "+a.ways+" / 126."+decision(a.ways/126),
      chart:observationPlot(all,"life",ranks.rows.map(r=>r.group==="B"),"r"),
      table:{caption:"Pooled durability order",head:["Rank","Life","Group","Reverse"],
        rows:ranks.rows.map(r=>[String(r.rank),String(r.v),r.group,String(10-r.rank)])}};
  }
  const paired=model==="fsAuditSignedZ",two=!paired&&!!j,lower=paired&&!j;
  const {mean,sd}=paired?rankMoments(25):pooledMoments(12,36);
  const obs=paired?(j?240-5*i:85+5*i):350+5*i,cut=obs+(lower ? .5 : -.5);
  const z=(cut-mean)/sd,p=(two?2:1)*boundedPhi(lower?z:-z);
  const c={lo:-4,hi:4,value:(x:number)=>normalDensity(x)},edges=two?[-z,z]:[z];
  const chart:GraphTrial["chart"]={x:[-4,-2,0,2,4],y:[0,.1,.2,.3,.4],horizontal:"z",vertical:"density",
    curves:[c],shades:two?[{...c,hi:-z},{...c,lo:z}]:lower?[{...c,hi:z}]:[{...c,lo:z}],
    marks:edges.map(x=>({x,y:c.value(x),project:true}))};
  const table={caption:"Model parameters and standardised cuts",head:["Tail","Mean","SD","Cut","z"],
    rows:edges.map(x=>[x<0?"Lower":"Upper",String(mean),show(sd,2),show(mean+sd*x,1),show(x,3)])};
  const report="z = "+show(z,4)+". Approximate p = "+show(p,5)+"."+decision(p);
  if(paired)return {chart,table,report,title:"A reduction within pairs",formula:"Y\\sim\\mathrm{N}(162.5,1381.25)",
    caption:(j?"Q ≥ ":"P ≤ ")+obs+" · edge "+cut,
    guide:"For 25 independent pairs the continuous symmetric changes are new minus old time. Test for a median reduction. Use one signed-rank sum and keep the unrounded standard deviation.",
    hint:"The two sums add to 325. Reflecting the lower event for P gives the equivalent upper event for Q."};
  return {chart,table,report,title:"Independent absorption readings",formula:"Y\\sim\\mathrm{N}(294,42^2)",
    caption:"A sum "+obs+(j?" · two tails":" · upper tail"),
    guide:"Twelve A readings and 36 B readings are independent. Assume continuous symmetric distributions of comparable shape. Compare a prediction of higher values in A with a separate two-sided question.",
    hint:"Use the pooled sum of the twelve positions. Its centre is twelve times the mean of ranks 1 to 48. The upper boundary includes the observed integer."};
}
function lab(key:FSNonparamMixedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>mixedRankTrial(key,v).report};
}
export const fsNonparamMixedLabs:Record<FSNonparamMixedModel,Activity>={
  fsAuditSigns:lab("fsAuditSigns","Audit dispatch delays",[["above target",0,8,1],["Allow either direction",0,1,1],["View",0,2,1]],[
    "Use one sign per independent delay.","Read the exact lower probability.","Change the target question to either direction."
  ]),
  fsAuditPairs:lab("fsAuditPairs","Check an improvement claim",[["second loss index",0,7,1],["Reverse the change and alternative",0,1,1],["View",0,2,1]],[
    "Keep the nine original matches.","Add the loss ranks.","Check that reversal preserves the evidence."
  ]),
  fsAuditPool:lab("fsAuditPool","Inspect the durability trial",[["distance from highest sum",0,8,1],["Test for either shift",0,1,1],["View",0,2,1]],[
    "Locate the four selected materials.","Find the reversed sum.","Compare the one-sided and two-sided columns."
  ]),
  fsAuditSignedZ:lab("fsAuditSignedZ","Assess a paired reduction",[["observed P index",0,8,1],["Follow Q instead of P",0,1,1],["View",0,2,1]],[
    "Use the rank law for 25 differences.","Correct the observed total.","Use the other sum to check the probability."
  ]),
  fsAuditPoolZ:lab("fsAuditPoolZ","Investigate higher absorption",[["selected sum index",0,8,1],["Allow either shift",0,1,1],["View",0,2,1]],[
    "Choose the group of twelve.","Find the inclusive upper edge.","Reflect about the pooled mean."
  ])
};
export const isFSNonparamMixedModel=(key:string):key is FSNonparamMixedModel=>Object.hasOwn(fsNonparamMixedLabs,key);
