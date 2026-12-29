import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {normalDensity} from "./public-fs-inference";
import {normalCdf,normalQuantile} from "./s1-normal-model";
import {tailChart} from "./public-fs-test-graph";
export type FSNormalDifferenceModel="fsGapSampling"|"fsKnownAllocation"|"fsNormalTarget"|"fsSeparateEstimates"|"fsNormalLevels";
const decide=(reject:boolean)=>reject?"Reject H₀.":"Do not reject H₀.";
export function normalDifferenceTrial(model:FSNormalDifferenceModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsGapSampling"){
    const d=i-4,n=j?64:16,v=9/9+16/n,se=Math.sqrt(v),value=(x:number)=>normalDensity(x,d,se);
    return {title:"What varies under the null?",formula:"\\bar X_A-\\bar X_B\\sim\\mathrm N("+d+","+v+")",
      caption:"Null gap = "+d+" · nA = 9 · nB = "+n,
      guide:"Independent normal populations have known variances 9 and 16. The horizontal axis is the sample mean gap. Shading marks one standard error either side of the null difference.",
      hint:"Subtract means to get the centre. Add the variances of the independent sample means. Increasing one sample size leaves the other contribution unchanged.",
      report:"Variance = "+v+". SE = "+show(se)+". Mean gap = "+d+".",
      chart:{x:[-10,-5,0,5,10],y:[0,.1,.2,.3,.4],vertical:"density",horizontal:"g",
        curves:[{lo:-10,hi:10,value}],shades:[{lo:d-se,hi:d+se,value}],marks:[{x:d,y:value(d),project:true}]}};
  }
  if(model==="fsKnownAllocation"){
    const a=20+10*i,b=160-a,v=j?36:100,value=(n:number)=>Math.sqrt(36/n+v/(160-n));
    return {title:"Where will a reading help most?",formula:"\\mathrm{SE}=\\sqrt{\\frac{36}{n_A}+\\frac{"+v+"}{160-n_A}}",
      caption:"A · "+a+"    B · "+b+"    SDs · 6 and "+Math.sqrt(v),
      guide:"Allocate 160 independent readings at equal cost. Move in tens between groups. The horizontal axis records the size of A. The lower the curve, the more precise the comparison.",
      hint:"When population spreads differ, assigning more readings to the more variable group can reduce uncertainty. Compare the lowest point with an equal split.",
      report:"A contribution = "+show(36/a)+". B contribution = "+show(v/b)+". SE = "+show(value(a))+".",
      chart:{x:[20,40,60,80,100],y:[0,.5,1,1.5,2],vertical:"SE",horizontal:"n",
        curves:[{lo:20,hi:100,value}],marks:[{x:a,y:value(a),project:true}]}};
  }
  if(model==="fsNormalTarget"){
    const gap=(i-4)*.75,z=gap-j,c=normalQuantile(.975);
    return {title:"Compare with a target",formula:"z=\\frac{\\bar x_A-\\bar x_B-"+j+"}{\\sqrt{4/8+9/18}}",
      caption:"Observed gap = "+gap+" · target = "+j,
      guide:"Two independent normal samples have sizes 8 and 18 and known population variances 4 and 9. Test for a departure in either direction at 5%. The two shaded tails stay fixed.",
      hint:"Each group contributes a half to the variance of the difference. Subtract the reference gap before comparing the magnitude of z with the positive boundary.",
      report:"SE = 1. z = "+z+". Cuts = ±"+c.toFixed(3)+". "+decide(Math.abs(z)>=c),
      chart:tailChart(z,c,"both",{radius:5})};
  }
  if(model==="fsSeparateEstimates"){
    const a=j?256:64,b=j?400:100,g=(i-4)/2,se=Math.sqrt(16/a+75/b),z=g/se,c=normalQuantile(.95);
    return {title:"Different estimated spreads",formula:"\\widehat{\\mathrm{SE}}=\\sqrt{\\frac{16}{"+a+"}+\\frac{75}{"+b+"}}",
      caption:"Gap = "+g+" · nA = "+a+" · nB = "+b,
      guide:"Two large independent samples give unbiased variance estimates of 16 and 75. Test for a positive population gap at 5% using a normal approximation. Compare designs with the same observed means and variances.",
      hint:"Use each estimate with its own sample size. Quadrupling both sizes quarters the estimated variance of the gap and halves its estimated standard error.",
      report:"Estimated SE = "+se+". z = "+z+". Approximate upper p = "+normalCdf(-z).toFixed(5)+". "+decide(z>=c),
      chart:tailChart(z,c,"right",{radius:5})};
  }
  const z=[-2.6,-2.1,-1.8,-1,0,1,1.8,2.1,2.6][i],side=(["right","both","left"] as const)[j];
  const p=j===1?2*normalCdf(-Math.abs(z)):normalCdf(j===2?z:-z);
  const levels=[1,5,10].filter(k=>p<=k/100).map(k=>k+"%");
  return {title:"How strong is the evidence?",formula:j===1?"p=2\\Phi(-|z|)":j===2?"p=\\Phi(z)":"p=1-\\Phi(z)",
    caption:"z = "+z+" · "+(j===1?"two-sided":side+" tail"),
    guide:"Shading measures the p-value under the standard normal curve, including tails outside the window. Settings 0, 1 and 2 represent upper, two-sided and lower alternatives chosen before sampling.",
    hint:"Compare the p-value with each significance level expressed as a probability. Rejection at one level also implies rejection at any larger level for this test.",
    report:"p-value = "+p.toFixed(5)+". Reject at "+(levels.join(", ")||"none of 1%, 5%, 10%")+".",
    chart:tailChart(z,z,side)};
}
function lab(key:FSNormalDifferenceModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>normalDifferenceTrial(key,v).report};
}
export const fsNormalDifferenceLabs:Record<FSNormalDifferenceModel,Activity>={
  fsGapSampling:lab("fsGapSampling","Shift the sampling distribution",[["null gap index",0,8,1],["Reduce the second variance contribution",0,1,1],["View",0,2,1]],[
    "Select the null mean difference.","Read the spread of the observed gap.","Change the second sample size without moving the centre."
  ]),
  fsKnownAllocation:lab("fsKnownAllocation","Budget for two different spreads",[["allocation index",0,8,1],["Use equal population spreads",0,1,1],["View",0,2,1]],[
    "Move observations between A and B.","Find the lowest standard error.","Check which allocation is best when spreads are the same."
  ]),
  fsNormalTarget:lab("fsNormalTarget","Standardise a specified difference",[["observed gap index",0,8,1],["Use a target of one",0,1,1],["View",0,2,1]],[
    "Study a gap in either direction.","Change the null difference.","Compare the statistic with the two-sided boundaries."
  ]),
  fsSeparateEstimates:lab("fsSeparateEstimates","Keep large-sample estimates separate",[["mean gap index",0,8,1],["Quadruple both sample sizes",0,1,1],["View",0,2,1]],[
    "Use two different variance estimates.","Add the two contributions.","See how the statistic responds to more observations."
  ]),
  fsNormalLevels:lab("fsNormalLevels","Recover possible significance levels",[["statistic index",0,8,1],["alternative setting",0,2,1],["View",0,2,1]],[
    "Choose the planned tail.","Calculate the p-value.","Find which of the three levels give rejection."
  ])
};
export const isFSNormalDifferenceModel=(key:string):key is FSNormalDifferenceModel=>Object.hasOwn(fsNormalDifferenceLabs,key);
