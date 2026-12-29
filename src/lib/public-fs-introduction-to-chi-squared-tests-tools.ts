import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {barKey,chiTail,frequencyPlot,goodness,verdict} from "./public-fs-chi";
export type FSChiIntroductionModel="fsProbabilityCounts"|"fsScaledDeparture"|"fsSumContributions"|"fsChiReference"|"fsAllocationVerdict";
export function chiIntroductionTrial(model:FSChiIntroductionModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsProbabilityCounts"){
    const k=i+2,n=10*k,o=[3*k,4*k,3*k],p=j?[1/3,1/3,1/3]:[.25,.5,.25],e=p.map(v=>v*n);
    return {title:"From a model to a frequency",formula:"E_i=Np_i",
      caption:"N = "+n+" · ratio "+(j?"1 : 1 : 1":"1 : 2 : 1"),
      guide:"Three outcomes are mutually exclusive and cover all trials. The observed shares stay at 30%, 40% and 30%. "+barKey,
      hint:"Multiply the proposed probabilities by the sample total. An expectation can be fractional. Only the observed counts have to be integers.",
      report:"Expected counts = "+e.map(v=>show(v,3)).join(", ")+". Total before rounding = "+n+".",
      ...frequencyPlot(o,e)};
  }
  if(model==="fsScaledDeparture"){
    const o=[10+(j?0:i),20+(j?i:0),30-i],e=[10,20,30],a=goodness(o,e);
    return {title:"One transfer, two contributions",formula:"C_i=\\frac{(O_i-E_i)^2}{E_i}",
      caption:"Move "+i+" from 3 to "+(j?2:1),
      guide:"Expectations are 10, 20 and 30. Transfer observations while keeping the total fixed. "+barKey,
      hint:"A transfer produces an excess and a shortfall. Squaring keeps both contributions positive for any nonzero transfer. The smaller expectation gives a larger weight.",
      report:"Receiving group = "+show(a.terms[j])+". Group 3 = "+show(a.terms[2])+". χ² = "+show(a.stat)+".",
      ...frequencyPlot(o,e)};
  }
  if(model==="fsSumContributions"){
    const o=[20+i,20-i,16,24].map(x=>x*(j+1)),e=Array(4).fill(20*(j+1)) as number[];
    const a=goodness(o,e);
    return {title:"Four equal probabilities",formula:"X^2=\\sum_{i=1}^4\\frac{(O_i-E_i)^2}{E_i}",
      caption:"Observed · "+o.join(", "),
      guide:"The first two counts move together in opposite directions. Doubling the counts represents a new sample of twice the size with the same proportions. "+barKey,
      hint:"The four signed deviations add to zero. Their scaled squares do not. Doubling every count multiplies each contribution by two.",
      report:"Each expectation = "+e[0]+". "+verdict(a.stat,a.df),
      ...frequencyPlot(o,e)};
  }
  if(model==="fsChiReference"){
    const df=j?4:2,t=[1,3,4,5,6.5,7,8,10,12][i];
    return {title:"Locate the rejection tail",formula:"\\mathrm P(\\chi^2_{"+df+"}\\ge c)=0.05",
      caption:"Statistic = "+t+" · df = "+df,
      guide:"The marked point follows the calculated statistic. Shading starts at the 5% upper critical value. The tail continues beyond the displayed range.",
      hint:"The table gives cumulative probability up to the cut. Choose column 0.95 for an upper 5% test. A changed number of final groups changes the reference row.",
      report:verdict(t,df),chart:chiTail(t,df)};
  }
  const d=i+5,o=[30+d,30,30-d],e=[30,30,30],a=goodness(o,e);
  return {title:"A fair allocation?",formula:"H_0:p_1=p_2=p_3=\\tfrac13",
    caption:"Observed · "+o.join(", ")+" · level "+(j?1:5)+"%",
    guide:"Ninety kits are assigned independently to three teams. Test the claimed equal probabilities. "+barKey,
    hint:"Three final groups and a fixed total give two degrees of freedom. A stricter significance level moves the critical value to the right.",
    report:verdict(a.stat,a.df,j?1:5),...frequencyPlot(o,e)};
}
function lab(key:FSChiIntroductionModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>chiIntroductionTrial(key,v).report};
}
export const fsChiIntroductionLabs:Record<FSChiIntroductionModel,Activity>={
  fsProbabilityCounts:lab("fsProbabilityCounts","Translate probabilities into counts",[["sample index",0,8,1],["Use equal probabilities",0,1,1],["View",0,2,1]],[
    "Read the proposed distribution.","Increase the number of independent trials.","Compare the expected and observed totals."
  ]),
  fsScaledDeparture:lab("fsScaledDeparture","Compare discrepancies of the same size",[["transfer",0,8,1],["Transfer into the second group",0,1,1],["View",0,2,1]],[
    "Move observations out of group 3.","Read the two nonzero contributions.","Compare the weights for small and large expectations."
  ]),
  fsSumContributions:lab("fsSumContributions","Accumulate the discrepancy",[["transfer",0,8,1],["Double every count",0,1,1],["View",0,2,1]],[
    "Inspect the observed and expected bars.","Add the four contributions.","Scale every frequency by two and compare."
  ]),
  fsChiReference:lab("fsChiReference","Read an upper rejection region",[["statistic index",0,8,1],["Use four degrees of freedom",0,1,1],["View",0,2,1]],[
    "Move the observed statistic to the right.","Read the cut for a 5% upper tail.","Keep the statistic fixed while changing the row."
  ]),
  fsAllocationVerdict:lab("fsAllocationVerdict","Evaluate an allocation rule",[["departure index",0,8,1],["Use a 1% level",0,1,1],["View",0,2,1]],[
    "Compare three equal probabilities.","Choose a departure from the expected counts.","Test the same discrepancy at a stricter level."
  ])
};
export const isFSChiIntroductionModel=(key:string):key is FSChiIntroductionModel=>Object.hasOwn(fsChiIntroductionLabs,key);
