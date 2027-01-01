import {storyLabs} from "./public-fm-story";
import {normalQuantile} from "./s1-normal-model";
const fmt=(v:number)=>String(Number(v.toFixed(4)));
const bounds=(centre:number,margin:number)=>({centre,left:centre-margin,right:centre+margin});
const covers=(item:ReturnType<typeof bounds>,target:number)=>item.left<=target&&target<=item.right;
const trialRows=(all:ReturnType<typeof bounds>[],target:number)=>all.map((t,k)=>[String(k+1),
  fmt(t.left)+" to "+fmt(t.right),covers(t,target)?"Yes":"No"]);
function proportion(kind:"count"|"interval"|"mistake"|"coverage"|"precision",n:number,i:number,j:number){
  const count=kind==="count",interval=kind==="interval",error=kind==="mistake",coverage=kind==="coverage",precision=kind==="precision";
  const size=count?(i?200:100):interval?100+50*n:coverage?(i?200:100):precision?400:200;
  const yes=count?(i?2:1)*(10+5*n):interval?size*(i?.8:.5):precision?40+20*n:20+10*n;
  const success=Math.round(yes),observed=(j&&count?size-success:success)/size;
  const level=(interval||precision||coverage)&&j?.99:.95;
  const z=normalQuantile((1+level)/2);
  const standard=(p:number)=>Math.sqrt(p*(1-p)/size);
  const target=.4;
  let seed=17773;
  const samples=Array.from({length:coverage?17:0},()=>{
    let k=0;
    for(let step=0;step<size;step++){
      seed=seed*16807%2147483647;
      if(seed/2147483647<target)k++;
    }
    const p=k/size;
    return bounds(p,z*standard(p));
  });
  const index=coverage?n:0;
  const p=coverage?samples[n].centre:observed,se=standard(p),margin=z*se;
  const intervals=coverage?samples:[bounds(p,margin)];
  const hits=intervals.filter(t=>covers(t,target)).length;
  const goal=i?.03:.05;
  const minimum=Math.ceil((z/goal)**2*p*(1-p));
  const wrong=i?z*p*(1-p)/size:z*Math.sqrt(p*(1-p));
  const title=count?"Count both outcomes":interval?"Build a proportion interval":error?"Spot a margin error":
    coverage?"Repeat a poll":"Plan for precision";
  const parameter=count?"Yes count "+success:interval?"Sample size "+size:coverage?"Poll "+(n+1):
    (precision?"Planning p ":"Sample proportion ")+fmt(p);
  const heading=count?"Yes "+success+" · no "+(size-success):interval?"Confidence "+fmt(level*100)+"% · n = "+size:
    error?(j?"Correct margin "+fmt(margin):"Proposed margin "+fmt(wrong)):
    coverage?fmt(level*100)+"% · "+hits+" of 17 cover p":"Margin goal "+fmt(goal);
  const detail=count?(j?"No":"Yes")+" proportion "+fmt(p):interval?"Margin "+fmt(margin):
    error?(j?"Correct rule":i?"Error · missing square root":"Error · missing sample size"):
    coverage?"Poll proportion "+fmt(p):"Required n = "+minimum;
  const status=count?"Estimated SE "+fmt(se):interval?"Width "+fmt(2*margin):error?"Verified interval shown":
    coverage?(covers(intervals[n],target)?"Covers 0.4":"Misses 0.4"):"Confidence "+fmt(level*100)+"%";
  const formula=count?"\\hat p="+Math.round(p*size)+"/"+size:precision?"n\\ge z^2p(1-p)/d^2":
    error&&!j?(i?"\\text{Error: }z\\hat p(1-\\hat p)/n":"\\text{Error: }z\\sqrt{\\hat p(1-\\hat p)}"):
    "\\hat p\\pm z\\sqrt{\\hat p(1-\\hat p)/n}";
  const guide=count?"Move the yes count. Switch the outcome of interest from yes to no. Compare the centre and estimated standard error. Doubling the sample keeps the same proportion.":
    interval?"Hold the observed proportion fixed and increase the sample size. Compare the margin for two confidence levels. The scale runs from 0 to 1.":
    error?"The plotted interval always uses the correct rule. Diagnose the proposed margin above it, try the other error, then reveal the corrected calculation.":
    coverage?"These simulated polls were chosen to show both hits and misses. The dashed line marks the true proportion 0.4. Select a poll to check coverage. Compare samples of 100 and 200.":
    "Vary the planning proportion from 0.1 to 0.9. The curve shows the minimum sample size for the selected margin and confidence. Find the most cautious choice if p is unknown.";
  const tip=count?"Switching outcomes exchanges the two factors inside the square root, so the standard error stays the same.":
    interval?"At a fixed sample size and level, a proportion close to 0.5 gives a wider interval.":
    error?"Take the square root of the product divided by the sample size. Multiply that standard error by z.":
    coverage?"The normal method gives approximate coverage, and any small set of polls shows sampling variation.":
    "Use p = 0.5 for the largest value of p times one minus p. A different planning value gives a target based on that assumption.";
  const rows=coverage?trialRows(samples,target):precision?[["Assumed p",fmt(p)],["Critical z",fmt(z)],["Target margin",fmt(goal)],
    ["Minimum n",String(minimum)],["Planned margin",fmt(z*Math.sqrt(p*(1-p)/minimum))]]:
    [["Number selected",String(Math.round(p*size))],["Sample size",String(size)],["Proportion",fmt(p)],["SE",fmt(se)],
      ["Correct margin",fmt(margin)],["Lower limit",fmt(p-margin)],["Upper limit",fmt(p+margin)]];
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  const series=Array.from({length:17},(_,k)=>{const u=(k+2)/20;return Math.ceil((z/goal)**2*u*(1-u));});
  return {kind,title,parameter,formula,guide,tip,report,rows,columns:coverage?["Poll","Interval","Covers p"]:["Measure","Value"],
    caption:coverage?"Approximate intervals from 17 polls":"Proportion calculation",heading,detail,status,
    level,z,intervals,index,from:0,to:1,target:coverage?target:undefined,size,p,se,margin,minimum,goal,hits,series,success,wrong};
}

export type S2ProportionIntervalsModel="s2ProportionIntervalsCount"|"s2ProportionIntervalsBounds"|"s2ProportionIntervalsFault"|"s2ProportionIntervalsPoll"|"s2ProportionIntervalsPlan";
export function proportionTrial(model:S2ProportionIntervalsModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2ProportionIntervalsCount")return proportion("count",n,i,j);
  if(model==="s2ProportionIntervalsBounds")return proportion("interval",n,i,j);
  if(model==="s2ProportionIntervalsFault")return proportion("mistake",n,i,j);
  if(model==="s2ProportionIntervalsPoll")return proportion("coverage",n,i,j);
  return proportion("precision",n,i,j);
}

const lab=storyLabs(proportionTrial,"Survey experiment");
export const s2ProportionIntervalsLabs={
  s2ProportionIntervalsCount:lab("s2ProportionIntervalsCount","Select an outcome","Double the sample","Estimate the no proportion"),
  s2ProportionIntervalsBounds:lab("s2ProportionIntervalsBounds","Vary the sample size","Use proportion 0.8","Raise confidence to 99%"),
  s2ProportionIntervalsFault:lab("s2ProportionIntervalsFault","Diagnose a wrong method","Try another error","Show the corrected rule"),
  s2ProportionIntervalsPoll:lab("s2ProportionIntervalsPoll","Compare simulated polls","Use 200 responses","Use 99% intervals"),
  s2ProportionIntervalsPlan:lab("s2ProportionIntervalsPlan","Plan for a margin","Require margin 0.03","Choose 99% confidence")
};
export const isS2ProportionIntervalsModel=(key:string):key is S2ProportionIntervalsModel=>Object.hasOwn(s2ProportionIntervalsLabs,key);
