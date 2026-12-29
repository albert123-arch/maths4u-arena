import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {normalDensity,sampleSummary} from "./public-fs-inference";
import {normalCdf} from "./s1-normal-model";
import {student} from "./public-fs-student";
import {tailChart} from "./public-fs-test-graph";
export type FSOneSampleModel="fsTShape"|"fsTTable"|"fsTRaw"|"fsTLower"|"fsTChange";
const decision=(reject:boolean)=>reject?"Reject H₀.":"Do not reject H₀.";
export function oneSampleTrial(model:FSOneSampleModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsTShape"){
    const n=[3,4,5,6,8,10,13,21,31][i],d=n-1,L=student(d),x=j?2.5:2;
    const chart=tailChart(x,x,"right",{axis:"t",density:L.density,radius:5});
    chart.curves.push({lo:-5,hi:5,value:z=>normalDensity(z),second:true});
    return {title:"The cost of estimating spread",formula:"T=\\frac{\\bar X-\\mu_0}{S/\\sqrt n}\\sim t_{"+d+"}",
      caption:"n = "+n+" · df = "+d+" · cut = "+x,
      guide:"Take independent normal readings under the null. The solid t curve uses the estimated spread. The comparison curve is standard normal. The area beyond the cut includes the part off the plot.",
      hint:"A small estimate of spread can make the ratio large. As the sample grows the two tail areas approach one another.",
      report:"Right tails at "+x+". Student = "+L.cdf(-x).toFixed(5)+". Normal = "+normalCdf(-x).toFixed(5)+".",chart};
  }
  if(model==="fsTTable"){
    const n=i+5,d=n-1,p=j?.975:.95,L=student(d),c=L.quantile(p);
    return {title:"From a tail to a column",formula:"\\mathrm P(T\\le c)="+p,
      caption:"n = "+n+" · "+(j?"both tails":"upper tail")+" · 5%",
      guide:"The shaded area is the rejection region. The highlighted positive cut corresponds to the cumulative probability up to that point.",
      hint:"The table uses degrees of freedom in the row. Subtract the area in the right tail from one to select the column.",
      report:"Row "+d+". Column "+p+". Positive cut = "+c.toFixed(3)+".",
      chart:tailChart(c,c,j?"both":"right",{axis:"t",density:L.density})};
  }
  if(model==="fsTRaw"){
    const data=[-3,-1,0,1,3].map(a=>40+(i-4)/2+a/(j?2:1));
    const {mean,ss,se,s2}=sampleSummary(data),t=(mean-40)/se,L=student(4),c=L.quantile(.95);
    return {title:"From data to t",formula:"s^2=\\frac{\\sum(x-\\bar x)^2}{4},\\quad t=\\frac{\\bar x-40}{s/\\sqrt5}",
      caption:"Data · "+data.join(", "),
      guide:"Test for an increase from 40 at 5% with five independent normal observations. Move the centre or halve all deviations from the mean. The horizontal scale shows t.",
      hint:"Halving each deviation quarters the estimated variance. The sample mean stays fixed, so a nonzero statistic doubles in magnitude.",
      report:"Mean = "+mean+". Sum of squares about mean = "+ss+". Variance estimate = "+s2+". SE = "+se+". t = "+t+". "+decision(t>=c),
      chart:tailChart(t,c,"right",{axis:"t",density:L.density,radius:5})};
  }
  if(model==="fsTLower"){
    const x=29+i/2,t=(x-32)/1,L=student(8),c=L.quantile(j?.01:.05);
    return {title:"A shorter wait",formula:"H_1:\\mu<32,\\quad t=\\frac{\\bar x-32}{3/\\sqrt9}",
      caption:"Mean = "+x+" min · level = "+(j?1:5)+"%",
      guide:"Nine independent normal waiting times give a sample standard deviation of 3 minutes. Slide the mean in half minutes. Shading is to the left of the negative boundary.",
      hint:"Use symmetry to reflect the positive table entry. A large positive statistic gives no evidence for this planned decrease.",
      report:"t = "+t+". Critical value = "+c.toFixed(3)+". Lower p = "+L.cdf(t).toFixed(4)+". "+decision(t<=c),
      chart:tailChart(t,c,"left",{axis:"t",density:L.density})};
  }
  const n=j?16:9,x=100+(i-4)/2,L=student(n-1),t=(x-100)*Math.sqrt(n)/2,c=L.quantile(.975);
  return {title:"A shift in either direction",formula:"H_1:\\mu\\ne100,\\quad t=\\frac{\\bar x-100}{2/\\sqrt n}",
    caption:"Mean = "+x+" g · n = "+n+" · 5%",
    guide:"Consider independent normal fills with sample standard deviation 2 g. Changing the planned sample size affects both the standard error and the reference curve.",
    hint:"Compute a signed statistic. Compare its magnitude with the upper cut for a 2.5% tail. Both tails count.",
    report:"df = "+(n-1)+". t = "+show(t)+". Cuts = ±"+c.toFixed(3)+". Two-sided p = "+(2*L.cdf(-Math.abs(t))).toFixed(4)+". "+decision(Math.abs(t)>=c),
    chart:tailChart(t,c,"both",{axis:"t",density:L.density,radius:5})};
}
function lab(key:FSOneSampleModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>oneSampleTrial(key,v).report};
}
export const fsOneSampleLabs:Record<FSOneSampleModel,Activity>={
  fsTShape:lab("fsTShape","Compare reference tails",[["sample size index",0,8,1],["Measure beyond 2.5",0,1,1],["View",0,2,1]],[
    "Choose a small sample.","Compare the t tail with the normal tail.","Raise n and check the gap."
  ]),
  fsTTable:lab("fsTTable","Locate the cumulative column",[["row index",0,8,1],["Plan a two-sided test",0,1,1],["View",0,2,1]],[
    "Pick a row using n minus one.","Allocate the total 5% level.","Read the positive critical value."
  ]),
  fsTRaw:lab("fsTRaw","Centre five readings",[["mean index",0,8,1],["Halve the deviations",0,1,1],["View",0,2,1]],[
    "Calculate the sample mean.","Divide the corrected sum of squares by four.","Change the spread and inspect the standard error."
  ]),
  fsTLower:lab("fsTLower","Inspect the negative boundary",[["mean index",0,8,1],["Use a 1% level",0,1,1],["View",0,2,1]],[
    "Test for a fall in mean time.","Move the mean across the reference value.","Compare with a stricter significance level."
  ]),
  fsTChange:lab("fsTChange","Test for a change in fill",[["mass index",0,8,1],["Use 16 measurements",0,1,1],["View",0,2,1]],[
    "Test for a change in either direction.","Locate the observed signed statistic.","Compare two sample sizes with equal sample variances."
  ])
};
export const isFSOneSampleModel=(key:string):key is FSOneSampleModel=>Object.hasOwn(fsOneSampleLabs,key);
