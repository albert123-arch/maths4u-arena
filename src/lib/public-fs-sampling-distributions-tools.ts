import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {sampleSummary,normalDensity} from "./public-fs-inference";
import {normalCdf} from "./s1-normal-model";
import {binomialRow} from "./public-am-binomial-tools";
export type FSSamplingModel="fsMoveReading"|"fsBiasPairs"|"fsMeanLaw"|"fsSeCurve"|"fsSamplingTail";
export function samplingTrial(model:FSSamplingModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsMoveReading"){
    const data=[2,4,6,8,2+i].map(x=>x+2*j),s=sampleSummary(data);
    return {title:"One sample, five readings",formula:"\\bar x=\\frac{\\sum x}{n},\\quad s^2=\\frac{\\sum(x-\\bar x)^2}{n-1}",
      guide:"The horizontal axis gives the observation number. Move the last value from 2 to 10 before translation. The horizontal line marks the mean.",
      caption:"Data · "+data.join(", "),
      hint:"Find each difference from the mean. Adding the same amount to all five values leaves the differences unchanged.",
      report:"Mean = "+show(s.mean)+". Sum of squared deviations = "+show(s.ss)+". Sample variance = "+show(s.s2)+".",
      chart:{x:[1,2,3,4,5],y:[0,3,6,9,12],vertical:"value",horizontal:"i",
        curves:[{lo:1,hi:5,value:()=>s.mean}],marks:data.map((y,k)=>({x:k+1,y}))}};
  }
  if(model==="fsBiasPairs"){
    const d=2+i,v=d*d/4,est=[0,j?v:2*v,j?v:2*v,0];
    return {title:"Four equally likely samples",formula:"X\\in\\{0,"+d+"\\},\\quad \\mathrm P(X=0)=1/2",
      guide:"Draw twice independently. Positions 1 to 4 represent (0, 0), (0, d), (d, 0), (d, d). Dots give the variance estimates. The line marks the population variance.",
      caption:"d = "+d+" · divisor = "+(j?2:1),
      hint:"For unlike pairs, the deviations are plus and minus half the gap. Average the four estimates before judging bias.",
      report:"Population variance = "+v+". Average estimate = "+(j?v/2:v)+". "+(j?"Biased low.":"Unbiased."),
      chart:{x:[1,2,3,4],y:[0,v,2*v],vertical:"estimate",horizontal:"i",
        curves:[{lo:1,hi:4,value:()=>v,second:true}],marks:est.map((y,k)=>({x:k+1,y,project:y>0}))}};
  }
  if(model==="fsMeanLaw"){
    const n=2+i,p=j?.25:.5,row=binomialRow(n,1-p,p),sd=Math.sqrt(p*(1-p)/n);
    return {title:"All possible sample means",formula:"X\\in\\{0,1\\},\\quad \\bar X=K/n",
      guide:"Each independent trial scores zero or one. K counts the ones. Dots show exact probabilities of the possible means. Increase n from 2 to 10.",
      caption:"n = "+n+" · P(X = 1) = "+p,
      hint:"There are n + 1 possible counts. Divide each count by n to get its mean. The variation of those means falls as n grows.",
      report:"Possible means = "+(n+1)+". Centre = "+p+". Standard error = "+show(sd)+".",
      chart:{x:[0,.25,.5,.75,1],y:[0,.2,.4,.6],vertical:"probability",horizontal:"m",curves:[],
        marks:row.map((y,k)=>({x:k/n,y}))}};
  }
  if(model==="fsSeCurve"){
    const sigma=j?12:6,n=(i+1)**2,se=sigma/Math.sqrt(n);
    return {title:"Precision against sample size",formula:"\\mathrm{SE}(\\bar X)=\\sigma/\\sqrt n",
      guide:"The curve shows the square-root rule for independent observations with a common variance. Select square sample sizes from 1 to 81.",
      caption:"n = "+n+" · population SD = "+sigma,
      hint:"Four times the observations gives twice the square root. With the same population spread this halves the standard error.",
      report:"Sample size = "+n+". Variance of mean = "+show(se*se)+". Standard error = "+show(se)+".",
      chart:{x:[1,16,36,64,81],y:[0,3,6,9,12],vertical:"SE",horizontal:"n",
        curves:[{lo:1,hi:81,value:n=>sigma/Math.sqrt(n)}],marks:[{x:n,y:se,project:true}]}};
  }
  const n=j?64:16,se=12/Math.sqrt(n),x=50+1.5*(i-4),z=(x-50)/se;
  const c={lo:38,hi:62,value:(u:number)=>normalDensity(u,50,se)};
  return {title:"An exact normal mean",formula:"X\\sim\\mathrm N(50,12^2),\\quad \\bar X\\sim\\mathrm N(50,144/n)",
    guide:"Each independent reading is normal. The horizontal axis is the sample mean. Move the cut by 1.5. The probability includes the small tail beyond the window.",
    caption:"n = "+n+" · cut = "+x,
    hint:"Use the standard error of the mean to standardise. The upper probability is the standard normal area beyond that z, shown to five decimal places.",
    report:"Standard error = "+se+". z = "+z+". Upper probability = "+normalCdf(-z).toFixed(5)+".",
    chart:{x:[38,44,50,56,62],y:[0,.1,.2,.3],vertical:"density",horizontal:"m",curves:[c],shades:[{...c,lo:x}],marks:[{x,y:c.value(x),project:true}]}};
}
function lab(key:FSSamplingModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>samplingTrial(key,v).report};
}
export const fsSamplingLabs:Record<FSSamplingModel,Activity>={
  fsMoveReading:lab("fsMoveReading","Change one observation",[["reading index",0,8,1],["Add two to every reading",0,1,1],["View",0,2,1]],[
    "Move the last of five observations.","Compare the mean line and the dispersion.","Translate all five points and check the variance."
  ]),
  fsBiasPairs:lab("fsBiasPairs","Average over every ordered sample",[["gap index",0,8,1],["Divide by n",0,1,1],["View",0,2,1]],[
    "Read the four ordered pairs.","Compare the average estimate with the population variance.","Change the divisor and measure the bias."
  ]),
  fsMeanLaw:lab("fsMeanLaw","Construct the exact law of a sample mean",[["size index",0,8,1],["Use a success probability of 0.25",0,1,1],["View",0,2,1]],[
    "Enumerate the possible sample averages.","Grow the sample and inspect the spread.","Change the population and compare the centres."
  ]),
  fsSeCurve:lab("fsSeCurve","Test the square-root rule",[["size index",0,8,1],["Double the population spread",0,1,1],["View",0,2,1]],[
    "Use square sample sizes.","Compare standard errors after quadrupling the size.","Double the population standard deviation."
  ]),
  fsSamplingTail:lab("fsSamplingTail","Compare two normal sampling laws",[["cut index",0,8,1],["Use a sample of 64",0,1,1],["View",0,2,1]],[
    "Mark a sample-mean cutoff.","Compare tail probabilities for the two sample sizes.","Check the probability at the common mean."
  ])
};
export const isFSSamplingModel=(key:string):key is FSSamplingModel=>Object.hasOwn(fsSamplingLabs,key);
