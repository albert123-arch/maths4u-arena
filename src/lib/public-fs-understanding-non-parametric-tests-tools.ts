import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {median,observationPlot,pooledRanks,positiveCount,signedRanks} from "./public-fs-ranks";
export type FSNonparamIntroModel="fsResistantCentre"|"fsOnlySigns"|"fsRankInformation"|"fsMatchedOrientation"|"fsSeparateSamples";
export function nonparamTrial(model:FSNonparamIntroModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsResistantCentre"){
    const a=[3-2*j,4,6,7,8,10,11+4*i],mean=a.reduce((v,x)=>v+x)/a.length;
    return {title:"Two measures of centre",formula:"\\bar x=\\frac{\\sum x_i}{n}",
      caption:"Smallest = "+a[0]+" · largest = "+a[6],
      guide:"The bars show seven waiting times in increasing order. Change one extreme and decide which summary is sensitive to its size. A choice of test must also match the target in the question.",
      hint:"The fourth value stays fixed. Do not substitute a test about the median if the claim concerns a population mean.",
      report:"Mean = "+show(mean,3)+". Median = "+median(a)+".",
      chart:observationPlot(a,"time"),table:{caption:"Ordered waiting times",head:["Order","Time"],rows:a.map((v,k)=>[String(k+1),String(v)])}};
  }
  if(model==="fsOnlySigns"){
    const a=[10,13,17,19,24,26+20*j],m=10.5+i,d=a.map(v=>v-m);
    return {title:"A sign test keeps direction",formula:"D_i=X_i-m_0",
      caption:"Proposed median = "+m,
      guide:"The vertical axis gives deviation D from the proposed median. For an independent continuous sample, count how many observations exceed the claim. The sign test needs no symmetry.",
      hint:"A change in distance matters to a sign count only if the observation crosses the reference value. Under the null each sign has probability one half.",
      report:"Positive signs = "+positiveCount(d)+". Negative signs = "+(a.length-positiveCount(d))+".",
      chart:observationPlot(d,"D"),table:{caption:"Observations and signs",head:["Item","Value","D","Sign"],
        rows:d.map((v,k)=>[String(k+1),String(a[k]),String(v),v>0?"+":"−"])}};
  }
  if(model==="fsRankInformation"){
    const d=[-5,2,-1,7,3,(1.5+i)*(j?-1:1)],a=signedRanks(d);
    return {title:"What ranking adds",formula:"P+Q=n(n+1)/2",
      caption:"Final deviation = "+d[5],
      guide:"The bars show the signed ranks. P and Q are the sums of rank magnitudes for positive and negative deviations. Check values shows both scales. Assume a continuous symmetric population.",
      hint:"Rank absolute values from smallest to largest and then use the original signs. Moving a deviation past another magnitude can change P without changing the number of positive signs.",
      report:"S = "+a.S+". P = "+a.P+". Q = "+a.Q+".",
      chart:observationPlot(a.signed,"rank"),table:{caption:"Absolute order and restored signs",head:["Item","D","Rank","Signed"],
        rows:d.map((v,k)=>[String(k+1),String(v),String(a.order[k]),String(a.signed[k])])}};
  }
  if(model==="fsMatchedOrientation"){
    const before=[14,11,18,13,20],diff=[-2,4,-1,6,1.5+i],after=before.map((x,k)=>x+diff[k]),d=diff.map(v=>j?-v:v);
    return {title:"The same five people",formula:j?"D=X-Y":"D=Y-X",
      caption:j?"Before minus after":"After minus before",
      guide:"X and Y are the before and after measurements for the same person. The bars show individual differences. Keep observations in their original pairs. Different people are independent.",
      hint:"A paired test uses the distribution of the differences. A signed-rank analysis needs symmetric differences. Use a paired sign test for a median change when symmetry is doubtful.",
      report:"Positive changes = "+positiveCount(d)+". Median D = "+median(d)+". Difference of medians = "+(j?-1:1)*(median(after)-median(before))+".",
      chart:observationPlot(d,"D"),table:{caption:"Preserved pairs",head:["Person","X","Y","D"],
        rows:d.map((v,k)=>[String(k+1),String(before[k]),String(after[k]),String(v)])}};
  }
  const a=pooledRanks([j?19:1,5.5+i,16],[3,7,11,j?1:19]);
  return {title:"Order the combined sample",formula:"R_A+R_B=N(N+1)/2",
    caption:"Group order · "+a.rows.map(v=>v.group).join(" "),
    guide:"Values are ordered by pooled rank r. Solid caps show sample A and dashed caps sample B. The observations come from different individuals in two independent continuous symmetric populations.",
    hint:"Do not pair the observations. Rank them all together from smallest to largest. The rank sum for A uses three positions, even after exchanging labels.",
    report:"A rank sum = "+a.A+". B rank sum = "+a.B+".",
    chart:observationPlot(a.rows.map(v=>v.v),"value",a.rows.map(v=>v.group==="B"),"r"),
    table:{caption:"Ranks across both groups",head:["Rank","Group","Value"],rows:a.rows.map(v=>[String(v.rank),v.group,String(v.v)])}};
}
function lab(key:FSNonparamIntroModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>nonparamTrial(key,v).report};
}
export const fsNonparamIntroLabs:Record<FSNonparamIntroModel,Activity>={
  fsResistantCentre:lab("fsResistantCentre","A moving extreme",[["upper shift",0,8,1],["Lower the first value by two",0,1,1],["View",0,2,1]],[
    "Find the middle observation.","Move only the upper extreme.","Compare the changes in mean and median."
  ]),
  fsOnlySigns:lab("fsOnlySigns","Count above the claim",[["median index",0,8,1],["Increase the largest reading by 20",0,1,1],["View",0,2,1]],[
    "Locate the proposed median.","Count positive deviations.","Change the size of one positive deviation."
  ]),
  fsRankInformation:lab("fsRankInformation","Compare signs with signed ranks",[["distance index",0,8,1],["Make the final difference negative",0,1,1],["View",0,2,1]],[
    "Rank the absolute deviations.","Restore the signs.","Compare the sign count and the rank totals."
  ]),
  fsMatchedOrientation:lab("fsMatchedOrientation","Keep the matches",[["last change",0,8,1],["Use before minus after",0,1,1],["View",0,2,1]],[
    "Match each reading to its partner.","Find the median of the changes.","Reverse the subtraction throughout."
  ]),
  fsSeparateSamples:lab("fsSeparateSamples","Mix two independent samples",[["moving observation",0,8,1],["Exchange the two extreme group labels",0,1,1],["View",0,2,1]],[
    "Order all observations together.","Keep the group labels.","Sum the ranks belonging to each group."
  ])
};
export const isFSNonparamIntroModel=(key:string):key is FSNonparamIntroModel=>Object.hasOwn(fsNonparamIntroLabs,key);
