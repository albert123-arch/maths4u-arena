import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {positiveCount,observationPlot} from "./public-fs-ranks";
import {signGuide,signTail,signPlot} from "./public-fs-sign-law";
export type FSNonparamSignModel="fsOneMedian"|"fsUpperExact"|"fsSignedDirection"|"fsDoubleCount"|"fsExactSize";
const decision=(p:number)=>p<=.05?"Reject H₀ at 5%.":"Do not reject H₀ at 5%.";
function probability(count:number,total:number){
  return count+" / "+total+" ≈ "+show(count/total,6);
}
export function singleSignTrial(model:FSNonparamSignModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsOneMedian"){
    const a=[j?21:8,11,12,13,15,16,18,20],m=10.5+i,d=a.map(v=>v-m),S=positiveCount(d);
    return {title:"Signs around a proposed median",formula:"S=\\#\\{X_i>m_0\\}",
      caption:"Proposed median = "+m,
      guide:"Eight independent readings come from a continuous population. Each bar shows the reading minus the proposed median. Count only the bars above zero.",
      hint:"Under the null hypothesis each sign is equally likely. The number of readings supplies the binomial sample size.",
      report:"S = "+S+". Negative signs = "+(8-S)+". Null mean = 4.",
      chart:observationPlot(d,"D"),table:{caption:"Signs of the deviations",head:["Item","Reading","D","Sign"],
        rows:d.map((v,k)=>[String(k+1),String(a[k]),String(v),v>0?"+":"−"])}};
  }
  if(model==="fsUpperExact"){
    const s=i+2,a=signTail(10,s,"upper"),chosen=j?a.w.map((_,k)=>k===s):a.chosen;
    return {title:"Upper tail or one bar?",formula:j?"P(S=s)":"P(S\\ge s)=1-P(S\\le s-1)",
      caption:"n = 10 · observed s = "+s,
      guide:"Test for a median above the stated value using ten observations. Compare a single bar with the inclusive upper tail. "+signGuide,
      hint:"For a larger median count all outcomes from the observed number of positive signs through ten. A point probability usually misses some of these outcomes.",
      report:j?"Point probability = "+probability(a.w[s],a.total)+".":"Upper p = "+probability(a.count,a.total)+". "+decision(a.p),
      ...signPlot(a.w,chosen)};
  }
  if(model==="fsSignedDirection"){
    const a=signTail(8,i,j?"upper":"lower");
    return {title:"Which way does the claim point?",formula:j?"H_1:m>m_0":"H_1:m<m_0",
      caption:"n = 8 · observed s = "+i,
      guide:"Compare two different questions for the same count. The default question is whether the population median is lower. "+signGuide,
      hint:"Choose the tail from the alternative before collecting data. Very few positive signs do not support an increase.",
      report:(j?"Upper":"Lower")+" p = "+probability(a.count,a.total)+". "+decision(a.p),...signPlot(a.w,a.chosen)};
  }
  if(model==="fsDoubleCount"){
    const s=j?12-i:i,a=signTail(12,s,"two");
    return {title:"Both tails without overlap",formula:"P(|S-6|\\ge|s-6|)",
      caption:"n = 12 · observed s = "+s,
      guide:"The alternative is that the median differs from the stated value. Compare either side of the null centre. "+signGuide,
      hint:"Include each count at least as far from six as the observation. At six every possible count qualifies and each is included only once.",
      report:"Two-sided p = "+probability(a.count,a.total)+". "+decision(a.p),...signPlot(a.w,a.chosen)};
  }
  const n=i+6;
  let c=0;
  while(signTail(n,c+1,j?"two":"lower").p<=.05)c++;
  const a=signTail(n,c,j?"two":"lower");
  return {title:"An attainable test size",formula:"P(\\text{reject }H_0\\mid H_0)\\le0.05",
    caption:"n = "+n+" · "+(j?"both tails":"lower tail"),
    guide:"Choose a lower alternative or equal tails for a two-sided alternative. Include as many extreme counts as possible without exceeding 5%. "+signGuide,
    hint:"Binomial probabilities come in steps. The next complete bar or symmetric pair would make the probability of rejection under the null too large.",
    report:"Reject for S ≤ "+c+(j?" or S ≥ "+(n-c):"")+". Size = "+probability(a.count,a.total)+".",...signPlot(a.w,a.chosen)};
}
function lab(key:FSNonparamSignModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>singleSignTrial(key,v).report};
}
export const fsNonparamSignLabs:Record<FSNonparamSignModel,Activity>={
  fsOneMedian:lab("fsOneMedian","Count the positive readings",[["target index",0,8,1],["Replace 8 by 21",0,1,1],["View",0,2,1]],[
    "Compare every reading with the claim.","Move the proposed median.","Change one observation across the target."
  ]),
  fsUpperExact:lab("fsUpperExact","Include every larger count",[["positive index",0,8,1],["Show the observed count alone",0,1,1],["View",0,2,1]],[
    "Choose the observed count.","Read every filled bar.","Contrast the total with the point probability."
  ]),
  fsSignedDirection:lab("fsSignedDirection","Choose the alternative first",[["positive count",0,8,1],["Test for an increase",0,1,1],["View",0,2,1]],[
    "Read the lower-tail probability.","Change the direction of the claim.","Explain why both tails include the observed value."
  ]),
  fsDoubleCount:lab("fsDoubleCount","Reflect across the centre",[["starting count",0,8,1],["Reflect the observed count",0,1,1],["View",0,2,1]],[
    "Include results at least as far from the centre.","Reflect the sign count.","Check the central case without double counting."
  ]),
  fsExactSize:lab("fsExactSize","Build a critical region",[["size index",0,8,1],["Use a two-sided test",0,1,1],["View",0,2,1]],[
    "Set the number of independent observations.","Locate the most inclusive valid region at 5%.","Compare the actual probability of rejection."
  ])
};
export const isFSNonparamSignModel=(key:string):key is FSNonparamSignModel=>Object.hasOwn(fsNonparamSignLabs,key);
