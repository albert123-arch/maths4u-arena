import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {median,observationPlot,positiveCount} from "./public-fs-ranks";
import {signTail} from "./public-fs-sign-law";
import {signedTest} from "./public-fs-wilcoxon";
export type FSNonparamCompareModel="fsTailReading"|"fsTwoProcedures"|"fsPairPrecision"|"fsOrderConfound"|"fsSiteMix";
const mean=(a:number[])=>a.reduce((v,x)=>v+x,0)/a.length;
export function comparisonTrial(model:FSNonparamCompareModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsTailReading"){
    const data=[10,11,14,16,17,20,22,25,29+9*i],target=j?18.5:15.5,d=data.map(v=>v-target);
    return {title:"One high waiting time",formula:"D=X-m_0",
      caption:"Proposed median "+target+" min · last "+data[8]+" min",
      guide:"The bars show nine independent waiting times. Change the longest time and count observations above the proposed median. A long sample tail is a reason to investigate symmetry.",
      hint:"When the target is a median and population symmetry is doubtful, the sign test can use independent continuous observations. One plot alone cannot prove the population shape.",
      report:"Mean = "+show(mean(data),3)+". Median = "+median(data)+". Positive signs = "+positiveCount(d)+".",
      chart:observationPlot(data,"min"),table:{caption:"Waiting times and signs about the claim",head:["Order","Time","Sign"],
        rows:d.map((x,k)=>[String(k+1),String(data[k]),x>0?"+":"−"])}};
  }
  if(model==="fsTwoProcedures"){
    const d=[2,4,6,8,10,12,14,16].map((x,k)=>k+1===i?-x:x);
    const rank=signedTest(d,j?"two":"higher"),sign=signTail(8,rank.S,j?"two":"upper");
    return {title:"Same data, different information",formula:j?"H_1:m_D\\ne0":"H_1:m_D>0",
      caption:i?"Negative rank "+i:"All eight changes positive",
      guide:"Eight independent changes come from a continuous symmetric distribution. Test a zero median at 5%. The bars show signed ranks. A zero setting places every rank on the positive side.",
      hint:"The sign test retains only direction. Signed ranks also use the order of the distances from zero. A decision should follow the method specified before seeing the outcomes.",
      report:"Sign p = "+sign.count+" / 256. Signed-rank p = "+rank.favourable+" / 256.",
      chart:observationPlot(rank.signed,"rank"),table:{caption:"From each change to two summaries",head:["Item","D","Sign","Rank"],
        rows:d.map((x,k)=>[String(k+1),String(x),x>0?"+":"−",String(rank.signed[k])])}};
  }
  if(model==="fsPairPrecision"){
    const a=[0,1,2,3,4,5].map(k=>20+k*(4+i)),b=[2,-3,5,-1,4,6].map((x,k)=>a[k]+x);
    const d=a.map((x,k)=>b[(k+j)%6]-x),avg=mean(d);
    const variance=d.reduce((v,x)=>v+(x-avg)**2,0)/5;
    return {title:"Can the mean hide broken matches?",formula:"s_D^2=\\frac{\\sum(D_i-\\bar D)^2}{5}",
      caption:j?"Diagnostic only · wrong partners":"Six original pairs",
      guide:"A and B are scores for the same six learners. Bars show B minus A. The diagnostic switch rotates the B column by one row. Compare the mean and sample variance of the differences.",
      hint:"The sum of each column survives this mistake. Individual differences do not. Use the genuine pairs for inference and check the population of differences for the selected test.",
      report:"Mean difference = "+show(avg,4)+". Sample variance = "+show(variance,4)+".",
      chart:observationPlot(d,"D"),table:{caption:"Scores with B learner identity",head:["ID","A","B ID","B","D"],
        rows:d.map((x,k)=>[String(k+1),String(a[k]),String(1+(k+j)%6),String(b[(k+j)%6]),String(x)])}};
  }
  if(model==="fsOrderConfound"){
    const benefit=j?6:2,errors=[-.4,-.3,-.2,-.1,.1,.2,.3,.4],d=errors.map((e,k)=>3+e+(k<i?benefit:-benefit));
    return {title:"Which method went second?",formula:"D=t_A-t_B",
      caption:"B second for "+i+" of 8 · practice "+benefit+" s",
      guide:"In this model B saves three seconds on average before practice. Whichever method is second gains a further time saving. Individual offsets sum to zero. Solid caps show A then B and dashed caps B then A.",
      hint:"Balance the order and randomise who receives each sequence. This cancels the modelled average practice effect. Real carry-over effects may require rest between conditions.",
      report:"Mean saving = "+show(mean(d),2)+" s. Order contribution = "+show(mean(d)-3,2)+" s.",
      chart:observationPlot(d,"D",d.map((_,k)=>k>=i)),table:{caption:"Order and apparent time saving",head:["ID","First","Second","D"],
        rows:d.map((x,k)=>[String(k+1),k<i?"A":"B",k<i?"B":"A",show(x,1)])}};
  }
  const size=j?50:5,means=Array.from({length:8},(_,k)=>k<i?60:40);
  return {title:"A precise estimate of the wrong mix",formula:"\\mu=(60+40)/2=50",
    caption:i+" East blocks · "+(8-i)+" West blocks",
    guide:"East and West have equal populations. Their mean journey times are 60 and 40 minutes. Each bar gives the expected mean for one equal-sized sample block. Only the mix and block sizes change.",
    hint:"More independent observations within the same biased mix can reduce random variation. They do not correct the systematic difference between the expected sample mean and the target.",
    report:"Sample size = "+8*size+". Expected mean = "+mean(means)+". Bias = "+(mean(means)-50)+".",
    chart:observationPlot(means,"min",means.map(x=>x===40)),table:{caption:"Recruitment by block",head:["Block","Site","Size","Mean"],
      rows:means.map((x,k)=>[String(k+1),x===60?"East":"West",String(size),String(x)])}};
}
function lab(key:FSNonparamCompareModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>comparisonTrial(key,v).report};
}
export const fsNonparamCompareLabs:Record<FSNonparamCompareModel,Activity>={
  fsTailReading:lab("fsTailReading","Investigate a long tail",[["extreme index",0,8,1],["Raise the proposed median to 18.5",0,1,1],["View",0,2,1]],[
    "Check the centre of the sorted sample.","Move just the last value.","Compare the mean and the sign count."
  ]),
  fsTwoProcedures:lab("fsTwoProcedures","Use the same eight outcomes",[["negative rank",0,8,1],["Plan a two-sided comparison",0,1,1],["View",0,2,1]],[
    "Fix the alternative.","Change the size of the adverse observation.","Compare two exact probabilities."
  ]),
  fsPairPrecision:lab("fsPairPrecision","Measure the value of matching",[["baseline spread",0,8,1],["Misalign the second column for diagnosis",0,1,1],["View",0,2,1]],[
    "Add the matched changes.","Increase the spread of starting scores.","Break the row links and inspect the spread."
  ]),
  fsOrderConfound:lab("fsOrderConfound","Separate method from practice",[["B second count",0,8,1],["Increase the practice benefit to six",0,1,1],["View",0,2,1]],[
    "Predict the difference with no order effect.","Vary the number who use B second.","Balance the two orders."
  ]),
  fsSiteMix:lab("fsSiteMix","Investigate a biased sample",[["east groups",0,8,1],["Recruit ten times as many in each block",0,1,1],["View",0,2,1]],[
    "Compare the target with the sample mix.","Increase the total sample size.","Change the mix of sites."
  ])
};
export const isFSNonparamCompareModel=(key:string):key is FSNonparamCompareModel=>Object.hasOwn(fsNonparamCompareLabs,key);
