import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {interval,intervalChart,limits} from "./public-fs-interval-graph";
import {normalQuantile} from "./s1-normal-model";
import {student} from "./public-fs-student";
import {tailChart} from "./public-fs-test-graph";
export type FSIntervalProblemsModel="fsRecoverCentre"|"fsRecoverSample"|"fsChangeConfidence"|"fsPlanSize"|"fsInvertDecision";
export function intervalProblemsTrial(model:FSIntervalProblemsModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsRecoverCentre"){
    const q=interval(26+i,j?1.5:.5,1.96);
    return {title:"Read the hidden midpoint",formula:"\\hat\\theta=\\frac{L+U}{2},\\quad M=\\frac{U-L}{2}",
      caption:"Limits "+limits(q,2),
      guide:"The horizontal segment shows a reported central interval. Use the ends to recover the estimate and its margin M. Treat the printed normal multiplier 1.960 as fixed.",
      hint:"The endpoints are the same distance from the estimate. Subtraction removes the centre. Addition removes the margin.",
      report:"Midpoint = "+show((q.lo+q.hi)/2)+". Margin = "+show((q.hi-q.lo)/2)+". SE = "+show(q.margin/1.96)+".",
      chart:intervalChart([22,26,30,34,38],[q],0)};
  }
  if(model==="fsRecoverSample"){
    const c=j?1.86:2.306,se=(i+1)/4,q=interval(40,se,c);
    return {title:"From limits to a variance",formula:"s^2=9\\left(\\frac{U-L}{2c}\\right)^2",
      caption:limits(q,4)+" · c = "+c.toFixed(3),
      guide:"The interval comes from nine independent normal observations with unknown variance. Read its endpoints and the stated t multiplier. Switching level preserves the original data.",
      hint:"The margin divided by c gives the standard error. Multiply by three to recover the sample standard deviation, then square it.",
      report:"SE = "+se+". Sample SD = "+3*se+". Sample variance = "+9*se*se+".",
      chart:intervalChart([34,37,40,43,46],[q],0)};
  }
  if(model==="fsChangeConfidence"){
    const level=[60,70,75,80,85,90,95,98,99][i];
    const ref=j?student(10).quantile:normalQuantile;
    const rows=[95,level].map(v=>interval(2,.8,ref((100+v)/200)));
    return {title:"Replace only the multiplier",formula:"M_{\\rm new}=M_{\\rm old}\\frac{c_{\\rm new}}{c_{\\rm old}}",
      caption:"95% to "+level+"% · "+(j?"pooled, df = 10":"known spreads"),
      guide:"Row 1 is the original interval for an independent mean difference. Row 2 uses the new confidence level. Within each design the estimate is 2 and the standard error is 0.8. Limits use full multiplier precision.",
      hint:"Changing the level leaves the centre and standard error fixed. Compare the widths relative to the original row in the same design.",
      report:"Original "+limits(rows[0])+". New "+limits(rows[1])+". Width ratio = "+show(rows[1].width/rows[0].width)+".",
      chart:intervalChart([-2,0,2,4,6],rows,1,0)};
  }
  if(model==="fsPlanSize"){
    const level=[95,90,99][j],c=[1.96,1.645,2.576][j],n=[60,67,68,80,96,97,120,165,166][i];
    const value=(k:number)=>c*5/Math.sqrt(k),min=Math.ceil((c*5)**2);
    return {title:"Stay inside a margin budget",formula:"M=\\frac{"+c.toFixed(3)+"\\times5}{\\sqrt n}\\le1",
      caption:level+"% · candidate n = "+n,
      guide:"A normal population has known standard deviation 5. The dashed line is a maximum margin of 1. Try nine candidate sizes. Settings 0, 1 and 2 use 95%, 90% and 99% with the displayed multipliers.",
      hint:"The margin decreases as n grows. Round a noninteger minimum upwards and compare with the preceding integer.",
      report:"Margin = "+value(n).toFixed(4)+". "+(value(n)<=1?"Meets":"Exceeds")+" the limit. Minimum n = "+min+".",
      chart:{x:[40,80,120,160,200],y:[0,.5,1,1.5,2,2.5],vertical:"margin",horizontal:"n",
        curves:[{lo:40,hi:200,value},{lo:40,hi:200,value:()=>1,second:true}],marks:[{x:n,y:value(n),project:true}]}};
  }
  const delta=(i-4)/2,t=2-delta,L=student(8),c=L.quantile(j?.95:.975);
  const q=interval(2,1,c);
  return {title:"Test the proposed gap",formula:"t=\\frac{2-\\delta_0}{1},\\quad \\delta_0="+delta,
    caption:"Target = "+delta+" · "+(j?"10% test · 90%":"5% test · 95%")+" interval",
    guide:"A pooled comparison on eight degrees of freedom estimates the gap as 2 with an estimated standard error of 1. The point is the observed t under the selected null gap. Shading marks both rejection tails.",
    hint:"Changing the null value moves the test statistic. The confidence interval stays fixed until the confidence level changes.",
    report:"t = "+t+". Interval "+limits(q)+". "+(q.contains(delta)?"Inside. Do not reject H₀.":"Outside. Reject H₀."),
    chart:tailChart(t,c,"both",{density:L.density,axis:"t",radius:5})};
}
function lab(key:FSIntervalProblemsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>intervalProblemsTrial(key,v).report};
}
export const fsIntervalProblemsLabs:Record<FSIntervalProblemsModel,Activity>={
  fsRecoverCentre:lab("fsRecoverCentre","Rebuild the estimate",[["position index",0,8,1],["Triple the standard error",0,1,1],["View",0,2,1]],[
    "Read both printed endpoints.","Find their midpoint and half-width.","Vary the spread without moving the estimate."
  ]),
  fsRecoverSample:lab("fsRecoverSample","Undo a small-sample interval",[["spread index",0,8,1],["Use a 90% interval",0,1,1],["View",0,2,1]],[
    "Recover the margin from the endpoints.","Divide by the printed multiplier.","Use n to recover the sample variance."
  ]),
  fsChangeConfidence:lab("fsChangeConfidence","Keep the same observations",[["confidence index",0,8,1],["Use a pooled t reference",0,1,1],["View",0,2,1]],[
    "Begin with a 95% interval for a difference.","Compare a new confidence level on the same data.","Inspect how a different reference law affects the width."
  ]),
  fsPlanSize:lab("fsPlanSize","Choose an integer sample size",[["candidate index",0,8,1],["level setting",0,2,1],["View",0,2,1]],[
    "Compare the margin curve with one unit.","Select the first acceptable integer.","Check the preceding integer for the same level."
  ]),
  fsInvertDecision:lab("fsInvertDecision","Move the proposed difference",[["target index",0,8,1],["Use a 10% test",0,1,1],["View",0,2,1]],[
    "Keep the estimated difference fixed.","Move the proposed value through the rejection boundary.","Pair the new significance level with the correct interval."
  ])
};
export const isFSIntervalProblemsModel=(key:string):key is FSIntervalProblemsModel=>Object.hasOwn(fsIntervalProblemsLabs,key);
