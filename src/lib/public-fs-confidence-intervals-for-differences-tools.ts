import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {interval,limits,intervalChart} from "./public-fs-interval-graph";
import {normalDensity,sampleSummary} from "./public-fs-inference";

import {pool} from "./public-fs-pooled";
import {student} from "./public-fs-student";
export type FSGapIntervalModel="fsReverseLimits"|"fsTwoSampleLimits"|"fsNormalGapLimits"|"fsPairLimits"|"fsGapReference";
// Upper 0.975 quantile of the standard normal, before rounding the endpoints.
const z95=1.959963984540054,scale=[-8,-4,0,4,8];
export function gapIntervalTrial(model:FSGapIntervalModel,values:number[]):GraphTrial{
  const [i,j]=values,g=i-4;
  if(model==="fsReverseLimits"){
    const rows=[interval(g,1,z95),interval(-g,1,z95)],q=rows[j];
    return {title:"One comparison in two orders",formula:"[L,U]\\longmapsto[-U,-L]",
      caption:"Mean A = "+(20+g)+" · mean B = 20",
      guide:"Use a 95% normal interval with known standard error 1. Row 1 reports A minus B and row 2 reports B minus A. The solid interval uses the selected order.",
      hint:"Negate both endpoints and reverse their order. The width and the evidence about equality are preserved.",
      report:(j?"B − A":"A − B")+" = "+q.centre+". Interval "+limits(q)+". Width = "+q.width.toFixed(3)+".",
      chart:intervalChart(scale,rows,j,0)};
  }
  if(model==="fsTwoSampleLimits"){
    const p=pool(8,2,8,j?14:6);
    const rows=[.95,.975].map(f=>interval(g,p.se,student(p.df).quantile(f)));
    return {title:"One shared population variance",formula:"(\\bar x_A-\\bar x_B)\\pm t_{0.975,14}\\,s_p\\sqrt{\\tfrac18+\\tfrac18}",
      caption:"Gap = "+g+" · sample variances 2 and "+(j?14:6),
      guide:"Each independent normal sample has size 8. Assume equal population variances. Row 1 gives a 90% interval. Row 2 gives the solid 95% interval. The guide marks zero.",
      hint:"Pool the unbiased variance estimates with weights seven and seven. Use the same estimated standard error for both confidence levels.",
      report:"Pooled variance = "+p.s2+". SE = "+show(p.se)+". 95% interval "+limits(rows[1])+".",
      chart:intervalChart(scale,rows,1,0)};
  }
  if(model==="fsNormalGapLimits"){
    const a=j?100:8,b=j?144:18,va=j?36:4,vb=j?64:9;
    const se=Math.sqrt(va/a+vb/b),q=interval(g,se,z95),value=(x:number)=>normalDensity(x,g,se);
    return {title:"A normal margin",formula:"\\mathrm{SE}=\\sqrt{\\frac{"+va+"}{"+a+"}+\\frac{"+vb+"}{"+b+"}}",
      caption:"Gap = "+g+" · nA = "+a+" · nB = "+b,
      guide:"The shaded horizontal span is the 95% interval. The curve illustrates the normal multiplier centred on the observed gap. It is a guide to the calculation, not a probability density for the unknown parameter.",
      hint:j?"Use separate unbiased sample variances of 36 and 64. Large independent samples justify an approximate normal interval.":"Population variances 4 and 9 are known for the independent normal groups. Their contributions are both one half.",
      report:(j?"Approximate":"Exact")+" normal method. SE = "+show(se)+". Interval "+limits(q)+".",
      chart:{x:scale,y:[0,.1,.2,.3,.4,.5],vertical:"density",horizontal:"g",
        curves:[{lo:-8,hi:8,value}],shades:[{lo:q.lo,hi:q.hi,value}],marks:[q.lo,q.hi].map(x=>({x,y:value(x),project:true}))}};
  }
  if(model==="fsPairLimits"){
    const data=[-3,-1,0,1,3].map(v=>g+v/(j?2:1)),a=sampleSummary(data);
    const q=interval(a.mean,a.se,student(a.df).quantile(.975));
    return {title:"One change per pair",formula:"\\bar d\\pm t_{0.975,4}\\frac{s_D}{\\sqrt5}",
      caption:"Gains · "+data.join(", "),
      guide:"Suppose five independent matched pairs give normally distributed gains. The solid interval is for the population mean gain. The vertical guide is zero.",
      hint:"Each change comes from one pair. Keep all signs and any zeros. More consistent gains give a smaller margin at the same confidence level.",
      report:"Mean change = "+a.mean+". SE = "+a.se+". Interval "+limits(q)+". "+(q.contains(0)?"Includes":"Excludes")+" zero.",
      chart:intervalChart(scale,[q],0,0)};
  }
  const ref=j?1.5:0,x=i/2,rows=[.95,.975].map(p=>interval(x,1,student(8).quantile(p)));
  const q=rows[1];
  return {title:"Which differences are supported?",formula:"\\Delta=\\mu_A-\\mu_B,\\quad \\delta_0="+ref,
    caption:"Gap = "+x+" · reference = "+ref,
    guide:"Two independent samples of five from normal populations share an unknown variance. The estimated standard error is 1. Compare row 1 at 90% with the solid row 2 at 95%. The vertical guide is the chosen reference.",
    hint:"The 95% limits describe the estimated gap. Selecting a different reference changes the comparison, but leaves the interval exactly where it was.",
    report:"95% interval "+limits(q)+". "+(q.contains(ref)?"Includes ":q.lo>ref?"Entirely above ":"Entirely below ")+ref+".",
    chart:intervalChart([-4,-1,2,5,8],rows,1,ref)};
}
function lab(key:FSGapIntervalModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>gapIntervalTrial(key,v).report};
}
export const fsGapIntervalLabs:Record<FSGapIntervalModel,Activity>={
  fsReverseLimits:lab("fsReverseLimits","Reflect the interval",[["gap index",0,8,1],["Report B minus A",0,1,1],["View",0,2,1]],[
    "Move the sample gap.","Reverse the parameter definition.","Compare the new lower limit with the original upper limit."
  ]),
  fsTwoSampleLimits:lab("fsTwoSampleLimits","Pool before estimating the gap",[["gap index",0,8,1],["Raise B’s sample variance to 14",0,1,1],["View",0,2,1]],[
    "Use two independent groups of eight.","Estimate the common variance.","Compare widths when the second sample varies more."
  ]),
  fsNormalGapLimits:lab("fsNormalGapLimits","Keep separate contributions",[["gap index",0,8,1],["Use a large-sample estimate",0,1,1],["View",0,2,1]],[
    "Inspect a known-variance comparison.","Switch to separate estimated variances.","Read the interval from the shaded central region."
  ]),
  fsPairLimits:lab("fsPairLimits","Construct a paired interval",[["gain index",0,8,1],["Halve the deviations in the gains",0,1,1],["View",0,2,1]],[
    "Read the change for each pair.","Estimate the standard error using five pairs.","See how more consistent changes affect the interval."
  ]),
  fsGapReference:lab("fsGapReference","Compare zero and a practical target",[["gap index",0,8,1],["Compare with a gap of 1.5",0,1,1],["View",0,2,1]],[
    "Move the observed difference.","Check whether zero lies inside the interval.","Ask whether the entire interval clears the target."
  ])
};
export const isFSGapIntervalModel=(key:string):key is FSGapIntervalModel=>Object.hasOwn(fsGapIntervalLabs,key);
