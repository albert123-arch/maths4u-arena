import type {Activity} from "./public-activities";
import {rankSummary} from "./public-s1-stem-reading-tools";

export type S1BoxPlotsModel="s1BoxFive"|"s1FenceProbe"|"s1WhiskerRule"|"s1BoxCompare"|"s1HiddenMean";
const rows=[
  [10,14,17,18,20,22,30],
  [5,13,15,16,18,19,32],
  [8,16,17,18,19,20,31]
];
const raw=[
  rows[0],
  [6,12,13,15,20,21,23,29],
  [10,14,14,16,18,18,20,24,38]
];
const shifts=(a:number[],d:number)=>a.map(z=>z+d);
export const boxNumber=(x:number)=>String(+x.toFixed(3)).replace("-","−");
export function boxStats(values:number[]){
  const {data,n,low,centre,high,iqr,range}=rankSummary(values);
  const five=[data[0],low.value,centre.value,high.value,data[n-1]];
  const l=low.value-1.5*iqr,r=high.value+1.5*iqr;
  const outside=(x:number)=>x<l||x>r;
  const outliers=data.filter(outside),inside=data.filter(v=>!outside(v));
  const mean=data.reduce((s,x)=>s+x,0)/n;
  return {data,n,five,l,r,iqr,range,outside,outliers,inside,mean};
}
export function boxTrial(model:S1BoxPlotsModel,[step,k,c,view]:number[]){
  const five=model==="s1BoxFive",probe=model==="s1FenceProbe",rule=model==="s1WhiskerRule",
    compare=model==="s1BoxCompare",hidden=model==="s1HiddenMean";
  const base=rows[k-1],f=boxNumber;
  const fixed=shifts([6,10,11,16,17,22,32],k-1);
  const A=boxStats(five?shifts(raw[k-1],c):probe?shifts(base,c):rule?[...base.slice(0,6),step]:hidden?fixed:base);
  const moved=[...fixed],index=c===0?2:4;
  moved[index]=fixed[index-1]+step;
  const B=boxStats(hidden?moved:shifts(rows[k%3],compare?step:0));
  const trimmed=rule&&c===1;
  const ends=trimmed?[A.inside[0],A.inside.at(-1)!]:[A.five[0],A.five[4]];
  const selected=five?A.five[step-1]:step;
  const landmark=["Minimum","Lower quartile","Median","Upper quartile","Maximum"][five?step-1:0];
  const measure=(g:typeof A)=>c===0?g.five[2]:c===1?g.iqr:g.range;
  const label=["Median","IQR","Range"][compare?c:0];
  const status=A.outside(step)?"Outlier":step===A.l||step===A.r?"On a fence":"Inside";
  const title=five?"Locate a summary value":probe?"Test a reading against fixed fences":rule?"Choose the whisker rule":
    compare?"Use a common scale":"Can one box hide two means?";
  const caption=five?landmark:probe?"Trial · "+step+" s":rule?"Largest value · "+step+" s":
    compare?"Shift B by "+f(step)+" s":"Hidden value · "+moved[index]+" s";
  const report=five?landmark+" = "+selected+" s. IQR = "+A.iqr+" s. Range = "+A.range+" s.":
    probe?"Fences "+A.l+" and "+A.r+" s. "+status+".":
    rule?"Whisker ends "+ends.join(" and ")+" s. Outliers "+(A.outliers.join(", ")||"none")+".":
    compare?label+" in seconds. A "+measure(A)+", B "+measure(B)+". B minus A = "+f(measure(B)-measure(A))+".":
    "Means in seconds. A ≈ "+f(A.mean)+", B ≈ "+f(B.mean)+". Same five numbers.";
  const formula=five?"\\mathrm{IQR}="+A.five[3]+"-"+A.five[1]+"="+A.iqr:
    probe||rule?A.five[1]+"-1.5("+A.iqr+")="+A.l+",\\quad "+A.five[3]+"+1.5("+A.iqr+")="+A.r:
    compare?measure(B)+"-"+measure(A)+"="+(measure(B)-measure(A)):
    "\\bar x_B-\\bar x_A=\\frac{"+moved[index]+"-"+fixed[index]+"}{7}";
  const hint=five?"Locate each summary value on the plot. Omit an unpaired middle observation from the halves.":
    probe?"The probe tests the existing fences without changing the sample. Equality is inside the limits.":
    rule?"Full whiskers reach the extremes. Modified whiskers stop at the furthest observed values within the fences.":
    compare?"Read both groups on the same horizontal scale. Separate typical time from consistency.":
    "The moving observation stays between the same neighbours. The box and whiskers stay fixed while the total changes.";
  return {five,probe,rule,compare,hidden,step,k,c,view,A,B,trimmed,ends,selected,measure,label,index,status,title,caption,report,formula,hint};
}
function lab(title:string,model:S1BoxPlotsModel,main:Activity["fields"][number],control:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[main,["Sample",1,3,1],control,["View",0,2,1]],guide,result:v=>boxTrial(model,v).report};
}
export const s1BoxPlotsLabs:Record<S1BoxPlotsModel,Activity>={
  s1BoxFive:lab("Read five landmarks","s1BoxFive",["Landmark",1,5,1],["Shift",-3,3,1],[
    "Match ordered times to a box with full whiskers.","Select each landmark.","Shift all times together and see which measures stay fixed."
  ]),
  s1FenceProbe:lab("Test a possible value","s1FenceProbe",["Candidate",0,45,1],["Shift sample",0,3,1],[
    "Find the IQR and both fences.","Place the probe exactly on a fence.","Move one unit outside and check the verdict."
  ]),
  s1WhiskerRule:lab("Compare whisker conventions","s1WhiskerRule",["Maximum",23,44,1],["Modified",0,1,1],[
    "Move the largest value through the upper fence.","Switch to modified whiskers.","Identify which plotted values are observations and which are limits."
  ]),
  s1BoxCompare:lab("Compare two groups","s1BoxCompare",["Shift B",-3,6,1],["Measure",0,2,1],[
    "Read the medians on a common scale.","Compare IQR and range.","Shift B until the medians agree and check both spreads."
  ]),
  s1HiddenMean:lab("Move a hidden reading","s1HiddenMean",["Offset",0,6,1],["Upper half",0,1,1],[
    "Compare the ordered lists.","Move an observation between two fixed neighbours.","Test whether the unchanged box determines a unique mean."
  ])
};
export const isS1BoxPlotsModel=(key:string):key is S1BoxPlotsModel=>Object.hasOwn(s1BoxPlotsLabs,key);
