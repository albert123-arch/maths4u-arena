import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {interval,limits,intervalChart} from "./public-fs-interval-graph";
import {normalDensity,sampleSummary} from "./public-fs-inference";
import {normalQuantile} from "./s1-normal-model";
import {student} from "./public-fs-student";
export type FSMeanIntervalModel="fsCentralBand"|"fsRawInterval"|"fsTWidths"|"fsIntervalLaw"|"fsCoverageRows";

export function meanIntervalTrial(model:FSMeanIntervalModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsCentralBand"){
    const level=[60,70,75,80,85,90,95,98,99][i],p=(100+level)/200;
    const L=student(8),c=j?L.quantile(p):normalQuantile(p);
    const value=j?L.density:(z:number)=>normalDensity(z);
    return {title:"The central probability",formula:"\\mathrm P(-c\\le "+(j?"T_8":"Z")+"\\le c)="+show(level/100),
      caption:level+"% central · "+(j?"Student, df = 8":"normal"),
      guide:"The highlighted region lies between symmetric critical values. The positive boundary leaves half the remaining area in the upper tail.",
      hint:"The table column includes the lower tail and the central area. For the same confidence level a small-sample t interval needs a larger multiplier.",
      report:"Area per tail = "+show(1-p)+". Column = "+p+". Multiplier = "+c.toFixed(3)+".",
      chart:{x:[-4,-2,0,2,4],y:[0,.1,.2,.3,.4],vertical:"density",horizontal:j?"t":"z",
        curves:[{lo:-4,hi:4,value}],shades:[{lo:-c,hi:c,value}],marks:[-c,c].map(x=>({x,y:value(x),project:true}))}};
  }
  if(model==="fsRawInterval"){
    const data=[-3,-1,0,1,3].map(x=>16+i+x/(j?2:1));
    const a=sampleSummary(data),q=interval(a.mean,a.se,student(a.df).quantile(.975));
    return {title:"From values to endpoints",formula:"\\bar x\\pm t_{0.975,4}\\frac{s}{\\sqrt5}",
      caption:"Sample · "+data.join(", "),
      guide:"Assume independent normal observations and unknown population spread. The point shows the sample mean and the line gives the 95% interval. Compare its position and its length.",
      hint:"Four degrees of freedom determine the critical value. Translating every observation moves the interval. Halving all deviations halves its width.",
      report:"Mean = "+a.mean+". s² = "+a.s2+". SE = "+a.se+". Interval "+limits(q)+".",
      chart:intervalChart([12,16,20,24,28],[q],0)};
  }
  if(model==="fsTWidths"){
    const p=j?.95:.975;
    const rows=Array.from({length:9},(_,k)=>interval(30,3/Math.sqrt(k+4),student(k+3).quantile(p)));
    const q=rows[i];
    return {title:"Precision at a fixed spread",formula:"\\text{width}=2t_{"+p+",n-1}\\frac{3}{\\sqrt n}",
      caption:"Row "+(i+1)+" · n = "+(i+4)+" · "+(j?90:95)+"%",
      guide:"Rows 1 to 9 use sample sizes 4 to 12. Each example has sample mean 30 and sample standard deviation 3. The solid row uses the full multiplier before rounding. A printed table entry can give a slightly different last digit.",
      hint:"As n grows here, the standard error decreases and so does the critical multiplier. The displayed examples hold the sample spread constant.",
      report:"df = "+(i+3)+". Multiplier = "+q.cut.toFixed(3)+". Width = "+q.width.toFixed(3)+". Interval "+limits(q)+".",
      chart:intervalChart([24,27,30,33,36],rows,i)};
  }
  if(model==="fsIntervalLaw"){
    const mean=50+(i-4)*.7;
    const rows=[normalQuantile(.975),student(8).quantile(.975)].map(c=>interval(mean,1,c));
    const q=rows[j];
    return {title:"Known or estimated spread?",formula:j?"\\bar x\\pm t_{0.975,8}\\frac{3}{\\sqrt9}":"\\bar x\\pm z_{0.975}\\frac{3}{\\sqrt9}",
      caption:"Mean = "+show(mean)+" · n = 9 · "+(j?"sample s":"known σ")+" = 3",
      guide:"Row 1 uses a known population standard deviation of 3. Row 2 estimates it from nine normal readings with sample standard deviation 3. The vertical guide marks 50. The selected row is solid.",
      hint:"Both standard errors have numerical value 1. Only the second procedure must account for estimating the spread, so its multiplier is larger.",
      report:(j?"Student":"Normal")+" interval "+limits(q)+". "+(q.contains(50)?"Includes":"Excludes")+" 50.",
      chart:intervalChart([44,47,50,53,56],rows,j,50)};
  }
  const means=[99.4,100.5,101.7,97.9,99.1,100.2,98.8,102.8,100.9];
  const cut=normalQuantile(j?.995:.975),rows=means.map(m=>interval(m,1,cut)),q=rows[i-1];
  return {title:"Many samples, one fixed mean",formula:"\\bar x\\pm "+cut.toFixed(3)+"\\frac{3}{\\sqrt9}",
    caption:"Sample "+i+" · mean "+q.centre+" · "+(j?99:95)+"%",
    guide:"Nine illustrative samples each have size 9 from a normal population with known standard deviation 3. The vertical guide marks the true mean of 100. Each row represents a fresh sample.",
    hint:"The procedure has a long-run coverage rate. The fraction in these nine examples can differ from the stated level. The population mean stays fixed.",
    report:"Interval "+limits(q)+". "+(q.contains(100)?"Covers":"Misses")+" 100. Total covering = "+rows.filter(z=>z.contains(100)).length+" of 9.",
    chart:intervalChart([94,97,100,103,106],rows,i-1,100)};
}
function lab(key:FSMeanIntervalModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>meanIntervalTrial(key,v).report};
}
export const fsMeanIntervalLabs:Record<FSMeanIntervalModel,Activity>={
  fsCentralBand:lab("fsCentralBand","Locate equal tails",[["confidence index",0,8,1],["Use Student with 8 degrees of freedom",0,1,1],["View",0,2,1]],[
    "Select a central confidence level.","Recover the cumulative column.","Compare normal and t critical magnitudes."
  ]),
  fsRawInterval:lab("fsRawInterval","Estimate from five readings",[["centre index",0,8,1],["Halve all deviations",0,1,1],["View",0,2,1]],[
    "Read five measurements.","Calculate the t interval and check its centre.","Change the spread while keeping the mean fixed."
  ]),
  fsTWidths:lab("fsTWidths","Compare nine sample sizes",[["sample size index",0,8,1],["Use 90% confidence",0,1,1],["View",0,2,1]],[
    "Choose one of nine rows.","Compare intervals with the same observed mean and spread.","Change the confidence level for every row."
  ]),
  fsIntervalLaw:lab("fsIntervalLaw","Compare reference laws",[["mean index",0,8,1],["Estimate the spread from the sample",0,1,1],["View",0,2,1]],[
    "Begin with known population spread.","Use the same numerical spread as a sample estimate.","Check the fixed reference mean against each interval."
  ]),
  fsCoverageRows:lab("fsCoverageRows","Observe repeated coverage",[["sample number",1,9,1],["Use 99% confidence",0,1,1],["View",0,2,1]],[
    "Inspect one example interval.","Count which intervals contain the fixed population mean.","Use a higher confidence level with the same example samples."
  ])
};
export const isFSMeanIntervalModel=(key:string):key is FSMeanIntervalModel=>Object.hasOwn(fsMeanIntervalLabs,key);
