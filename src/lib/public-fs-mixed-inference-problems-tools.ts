import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {normalCdf} from "./s1-normal-model";
import {student} from "./public-fs-student";
import {pool} from "./public-fs-pooled";
import {interval,limits,intervalChart} from "./public-fs-interval-graph";
import {tailChart} from "./public-fs-test-graph";
export type FSInferenceProblemsModel="fsCoolingTimes"|"fsThreadStrength"|"fsPackingPairs"|"fsTwoGauges"|"fsResponseStudy";
const decide=(e:boolean)=>e?"Reject H₀.":"Do not reject H₀.";
export function inferenceProblemsTrial(model:FSInferenceProblemsModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsCoolingTimes"){
    const t=(i-5)/2,mean=19.2+.8*t,L=student(9),c=L.quantile(j?.975:.05);
    return {title:"A shorter cooling cycle?",formula:"n=10,\\quad \\sum(x-\\bar x)^2=57.6",
      caption:"Mean = "+show(mean)+" s · target = 19.2 s",
      guide:"Ten independent normal cooling times have unknown variance. Compare a planned reduction with a study of any change. Both use a 5% level. The guided point represents the standardised result.",
      hint:"Use nine degrees of freedom. Divide the corrected sum by nine to estimate variance and by ten again to estimate the variance of the sample mean.",
      report:"SE = 0.8. t = "+t+". "+(j?"Cuts = ±":"Cut = ")+c.toFixed(3)+". "+decide(j?Math.abs(t)>=c:t<=c),
      chart:tailChart(t,c,j?"both":"left",{axis:"t",density:L.density})};
  }
  if(model==="fsThreadStrength"){
    const p=pool(6,15/5,8,21/7),g=i/2+1,t=(g-2)/p.se,L=student(p.df),c=L.quantile(j?.975:.95);
    return {title:"An extra two newtons?",formula:"n_A=6,\\quad n_B=8,\\quad D_A=15,\\quad D_B=21",
      caption:"Observed gap = "+g+" N · target = 2 N",
      guide:"Independent normal thread samples have a common variance. D denotes a within-group sum of squared deviations. Use a 5% test for an advantage above 2 N or a departure from 2 N in either direction.",
      hint:"Both groups estimate their own means. Combine the within sums, then estimate the uncertainty of the difference and subtract the target in the numerator.",
      report:"df = "+p.df+". SE = "+show(p.se)+". t = "+show(t)+". Critical magnitude = "+c.toFixed(3)+". "+decide(j?Math.abs(t)>=c:t>=c),
      chart:tailChart(t,c,j?"both":"right",{axis:"t",density:L.density})};
  }
  if(model==="fsPackingPairs"){
    const d=(i-4)/2,c=student(7).quantile(.975);
    const rows=[d,-d].map(g=>interval(g,.5,c));
    return {title:"Which way is a saving?",formula:"\\sum d="+show(8*d)+",\\quad \\sum d^2="+show(14+8*d*d),
      caption:"Mean change = "+d+" s · eight operators",
      guide:"Each operator tries both stations. Differences are independent and normal. Row 1 reports new minus old. Row 2 reports old minus new. The given totals always use new minus old.",
      hint:"Recover the variance of the eight differences using seven degrees of freedom. Reverse the sign and order of the endpoints to report a saving.",
      report:"SE = 0.5. "+(j?"Saving":"Change")+" = "+rows[j].centre+". 95% interval "+limits(rows[j])+".",
      chart:intervalChart([-4,-2,0,2,4],rows,j,0)};
  }
  if(model==="fsTwoGauges"){
    const gap=(i-4)*.625,z=(gap-j)/1.25,p=2*normalCdf(-Math.abs(z));
    return {title:"Is there a calibration gap?",formula:"\\sigma_A=3,\\quad \\sigma_B=4,\\quad n_A=n_B=16",
      caption:"Gap = "+gap+" · null gap = "+j,
      guide:"Independent normal gauge errors have known population spreads. The shaded areas give the two-sided p-value including tails off the scale. Compare with a 5% level.",
      hint:"The gap variance is the sum of the two variance contributions. Subtract the proposed offset and standardise. Double the tail beyond the magnitude of the result.",
      report:"SE = 1.25. z = "+show(z)+". p = "+p.toFixed(5)+". "+decide(p<=.05),
      chart:tailChart(z,z,"both")};
  }
  const g=i*.4,rows=[1.96,2.576].map(c=>interval(g,1,c));
  return {title:"Is a second gained?",formula:"s_A^2=36,\\quad s_B^2=92.16,\\quad n_A=100,\\quad n_B=144",
    caption:"Mean gap = "+show(g)+" s · "+(j?99:95)+"%",
    guide:"Independent large surveys give separate unbiased variance estimates. Rows 1 and 2 use normal multipliers 1.960 and 2.576. Compare the solid interval for the mean gap with the one-second guide.",
    hint:"The estimated variance contributions are 0.36 and 0.64. Distinguish the claim of any positive gap from one exceeding a full second.",
    report:"Approximate interval "+limits(rows[j])+". "+(rows[j].contains(0)?"Includes":"Excludes")+" zero. "+(rows[j].lo>1?"Clears":"Does not clear")+" one second.",
    chart:intervalChart([-4,-1,2,5,8],rows,j,1)};
}
function lab(key:FSInferenceProblemsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>inferenceProblemsTrial(key,v).report};
}
export const fsInferenceProblemsLabs:Record<FSInferenceProblemsModel,Activity>={
  fsCoolingTimes:lab("fsCoolingTimes","Cooling time investigation",[["mean index",0,8,1],["Check any change instead",0,1,1],["View",0,2,1]],[
    "Read the ten-run summary.","Choose a direction before looking at the mean.","Explain a change of decision at the same level."
  ]),
  fsThreadStrength:lab("fsThreadStrength","Thread strength investigation",[["gap index",0,8,1],["Test for any departure from two",0,1,1],["View",0,2,1]],[
    "Pool the within sums for the independent batches.","Remove the two-unit target.","Compare a directional and a two-sided question."
  ]),
  fsPackingPairs:lab("fsPackingPairs","Packing station trial",[["time change index",0,8,1],["Report time saved",0,1,1],["View",0,2,1]],[
    "Recover eight within-operator differences.","Estimate their mean interval.","Express the limits in the opposite order of subtraction."
  ]),
  fsTwoGauges:lab("fsTwoGauges","Gauge comparison",[["gap index",0,8,1],["Allow a one-unit calibration offset",0,1,1],["View",0,2,1]],[
    "Decide how the spreads were obtained.","Compare the observed gap with the calibration claim.","Read the probability for both directions."
  ]),
  fsResponseStudy:lab("fsResponseStudy","Response time report",[["gap index",0,8,1],["Inspect 99% confidence",0,1,1],["View",0,2,1]],[
    "Recover the estimated uncertainty from the two surveys.","Compare two confidence levels.","Check whether the gap clears the one-second threshold."
  ])
};
export const isFSInferenceProblemsModel=(key:string):key is FSInferenceProblemsModel=>Object.hasOwn(fsInferenceProblemsLabs,key);
