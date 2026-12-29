import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {normalDensity} from "./public-fs-inference";
import {student} from "./public-fs-student";
import {pool} from "./public-fs-pooled";
import {tailChart} from "./public-fs-test-graph";
export type FSIndependentTModel="fsContrastOrder"|"fsAllocateSamples"|"fsPooledTails"|"fsThresholdGap"|"fsGapDecision";
const decide=(e:boolean)=>e?"Reject H₀.":"Do not reject H₀.";
export function independentTrial(model:FSIndependentTModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsContrastOrder"){
    const x=16+i,gap=(x-20)*(j?-1:1);
    const a=(z:number)=>normalDensity(z,x,2),b=(z:number)=>normalDensity(z,20,2);
    return {title:"Keep the question fixed",formula:j?"H_1:\\mu_B-\\mu_A<0":"H_1:\\mu_A-\\mu_B>0",
      caption:"A mean = "+x+" · B mean = 20",
      guide:"The study asks if A has a higher population mean. The solid and dashed curves illustrate spreads around the observed means of A and B. Equal centres make the curves coincide.",
      hint:"Reversing the subtraction changes both the sign of the observed gap and the direction in the alternative. The research question stays the same.",
      report:(j?"B − A":"A − B")+" = "+gap+". Planned tail = "+(j?"left.":"right."),
      chart:{x:[10,15,20,25,30],y:[0,.05,.1,.15,.2],vertical:"density",
        curves:[{lo:10,hi:30,value:a},{lo:10,hi:30,value:b,second:true}],
        marks:[{x:20,y:b(20),second:true,project:true},{x,y:a(x),project:true}]}};
  }
  if(model==="fsAllocateSamples"){
    const n=i+2,m=12-n,sd=j?4:2;
    const value=(k:number)=>sd*Math.sqrt(1/k+1/(12-k));
    const p=pool(n,sd*sd,m,sd*sd);
    return {title:"Twelve independent readings",formula:"\\mathrm{SE}="+sd+"\\sqrt{\\frac1{n_A}+\\frac1{12-n_A}}",
      caption:"A · "+n+" readings    B · "+m+" readings",
      guide:"Keep the pooled standard deviation fixed while changing the sample sizes. The curve links possible integer allocations. The horizontal axis shows the number in A.",
      hint:"For independent means the variances add even when the means are subtracted. A very small group increases its contribution to the uncertainty.",
      report:"Pooled SD = "+sd+". SE = "+show(p.se)+". Degrees of freedom = "+p.df+".",
      chart:{x:[2,4,6,8,10],y:[0,1,2,3,4],vertical:"SE",horizontal:"n",
        curves:[{lo:2,hi:10,value}],marks:[{x:n,y:p.se,project:true}]}};
  }
  if(model==="fsPooledTails"){
    const gap=i-4,p=pool(8,2,8,j?14:6),t=gap/p.se,L=student(p.df),c=L.quantile(.975);
    return {title:"How large is the gap?",formula:"t=\\frac{\\bar x_A-\\bar x_B}{s_p\\sqrt{1/8+1/8}}",
      caption:"A − B = "+gap+" · variances 2 and "+(j?14:6),
      guide:"Two independent normal samples of eight share a common population variance. Shading shows the two-sided 5% critical region for equal population means. Change B’s sample variance.",
      hint:"Both groups contribute seven degrees of freedom. Increasing the pooled spread draws a nonzero test statistic closer to zero.",
      report:"Pooled variance = "+p.s2+". SE = "+show(p.se)+". t = "+show(t)+". Cuts = ±"+c.toFixed(3)+". "+decide(Math.abs(t)>=c),
      chart:tailChart(t,c,"both",{axis:"t",density:L.density,radius:5})};
  }
  if(model==="fsThresholdGap"){
    const delta=[2,0,1,-4][j],se=j===3?.75:1,gap=j===3?-4+(i-4)*.375:i/2;
    const t=(gap-delta)/se,L=student(j===2?8:14),c=L.quantile(.95);
    return {title:"How large is the excess?",formula:"H_1:\\mu_A-\\mu_B>"+delta+",\\quad t=\\frac{\\bar x_A-\\bar x_B-"+(delta<0?"("+delta+")":delta)+"}{"+se+"}",
      caption:"Gap = "+gap+" · target = "+delta,
      guide:"Choose a study. Settings 0 and 1 compare targets of 2 and 0 with eight readings per group. Setting 2 uses five batteries per group. Setting 3 compares times with a negative target and eight readings per group. Shading shows the upper 5% region.",
      hint:"Subtract the hypothesised difference before dividing by the standard error. Evidence of some increase may be insufficient for an increase of more than two units.",
      report:"SE = "+se+". t = "+t+". Critical t = "+c.toFixed(3)+". Critical gap = "+(delta+se*c).toFixed(3)+". "+decide(t>=c),
      chart:tailChart(t,c,"right",{axis:"t",density:L.density,radius:5})};
  }
  const g=(i-4)*.75,L=student(10),p=j?2*L.cdf(-Math.abs(g)):L.cdf(g);
  return {title:"Measure the observed tail area",formula:j?"p=2\\mathrm P(T\\ge |t|)":"p=\\mathrm P(T\\le t)",
    caption:"Gap = "+g+" · "+(j?"two-sided":"lower")+" · df = 10",
    guide:"Each independent normal sample has size 6. With pooled variance 3 the standard error is 1, so t equals the observed A minus B gap under equality. Shading shows the p-value, including unseen tails.",
    hint:"A planned decrease uses the lower tail even when the gap is positive. A two-sided alternative counts both extremes at least as far from zero.",
    report:"t = "+g+". p-value = "+p.toFixed(5)+". At 5%: "+decide(p<=.05),
    chart:tailChart(g,g,j?"both":"left",{axis:"t",density:L.density})};
}
function lab(key:FSIndependentTModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>independentTrial(key,v).report};
}
export const fsIndependentTLabs:Record<FSIndependentTModel,Activity>={
  fsContrastOrder:lab("fsContrastOrder","Define a signed difference",[["first mean index",0,8,1],["Use B minus A",0,1,1],["View",0,2,1]],[
    "Slide the centre of sample A.","Keep the research question fixed.","Reverse the order of subtraction and check both signs."
  ]),
  fsAllocateSamples:lab("fsAllocateSamples","Share a fixed sample budget",[["allocation index",0,8,1],["Double the pooled standard deviation",0,1,1],["View",0,2,1]],[
    "Allocate twelve readings between two groups.","Measure the estimated standard error.","Find the smallest uncertainty for a fixed pooled spread."
  ]),
  fsPooledTails:lab("fsPooledTails","Take a pooled statistic into two tails",[["observed gap index",0,8,1],["Increase the second variance",0,1,1],["View",0,2,1]],[
    "Recover the pooled variance.","Compare a signed gap with zero.","Inspect both tails after changing one group’s spread."
  ]),
  fsThresholdGap:lab("fsThresholdGap","Test a specified margin",[["observed gap index",0,8,1],["study setting",0,3,1],["View",0,2,1]],[
    "Read the improvement required by the claim.","Subtract the reference gap.","Compare this with a study that requires any improvement."
  ]),
  fsGapDecision:lab("fsGapDecision","Compare one and two tails for a gap",[["gap index",0,8,1],["Plan for either direction",0,1,1],["View",0,2,1]],[
    "Slide the mean gap through zero.","Read the area for a planned fall.","Compare a study of changes in either direction."
  ])
};
export const isFSIndependentTModel=(key:string):key is FSIndependentTModel=>Object.hasOwn(fsIndependentTLabs,key);
