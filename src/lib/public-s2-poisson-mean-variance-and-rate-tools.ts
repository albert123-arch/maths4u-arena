import {storyLabs} from "./public-fm-story";
import {poisson,probabilityLabel} from "./public-s2-poisson";

const fmt=(x:number)=>String(Number(x.toFixed(4)));
function infer(kind:"moments"|"next"|"apart"|"empty"|"one",n:number,i:number,j:number){
  const moment=kind==="moments",gap=kind==="apart",next=kind==="next",empty=kind==="empty";
  const count=i?3:1,goal=j?1.5:.75,level=j?3:2,event=i?2:1;
  const candidates=Array.from({length:17},(_,h)=>(h+1)*(kind==="one"?.25:.5));
  const mean=candidates[n],target=moment?(j?3:1.5):gap?goal:next?goal:
    empty?(i?1-Math.exp(-level):Math.exp(-level)):i?(j?.25:.18):(j?.32:.25);
  const value=(m:number)=>moment?(i?Math.sqrt(m):m):next?m/(count+1):gap?m*m/((count+1)*(count+2)):
    empty?(i?1-Math.exp(-m):Math.exp(-m)):poisson(m,event);
  const series=candidates.map(value),current=series[n];
  const title={moments:"Read the spread",next:"Adjacent probability ratio",apart:"Skip one count",empty:"Invert a zero count",one:"Check for two roots"}[kind];
  const formula=moment?"E(X)=\\operatorname{Var}(X)=\\lambda":next?"p_{k+1}/p_k=\\lambda/(k+1)":gap?"p_{k+2}/p_k=\\frac{\\lambda^2}{(k+1)(k+2)}":
    empty?(i?"P(X>0)=1-e^{-\\lambda}":"P(X=0)=e^{-\\lambda}"):"p_{"+event+"}=e^{-\\lambda}\\frac{\\lambda^{"+event+"}}{"+event+"!}";
  const measure=moment?(i?"Standard deviation":"Variance"):next||gap?"Ratio p"+(count+(gap?2:1))+" / p"+count:
    empty?(i?"Non-empty":"Empty"):"Exactly "+event;
  const guide="Move the mean along the horizontal axis. The horizontal dashed line marks a target of "+fmt(target)+". "+
    (moment?"Read the vertical scale. Some targets need a mean beyond this window.":
     next||gap?"Solve for the mean before checking nearby marks.":
     empty?"Consider how the probability changes as the mean increases.":"The curve joins sampled values. Count crossings and bracket each solution.");
  const tip=moment?"Variance equals the mean. Square a stated standard deviation to recover the mean.":
    next||gap?"The exponential cancels. Only a positive mean can describe this ratio.":
    empty?"Isolate the empty probability first, then apply the natural logarithm.":
    "A small positive count can be unlikely for either a low rate or a high rate. The maximum occurs when the mean equals the count.";
  const describe=moment||next||gap?fmt:probabilityLabel;
  const report=measure+" · target "+fmt(target)+". At mean "+mean+" the value is "+describe(current)+".";
  const rows=[...new Set([0,4,8,12,16,n])].sort((a,b)=>a-b).map(h=>[String(candidates[h]),describe(series[h]),Math.abs(series[h]-target)<1e-11?"Equal":series[h]<target?"Below":"Above"]);
  return {title,formula,guide,tip,report,rows,columns:["Mean","Value","Target"],caption:measure+" at trial means",
    series,current,target,mean,candidates,measure,display:describe(current)};
}

export type S2RateInferenceModel="s2RateInferenceMoments"|"s2RateInferenceNext"|"s2RateInferenceApart"|"s2RateInferenceEmpty"|"s2RateInferenceRoots";
export function meanTrial(model:S2RateInferenceModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2RateInferenceMoments")return infer("moments",n,i,j);
  if(model==="s2RateInferenceNext")return infer("next",n,i,j);
  if(model==="s2RateInferenceApart")return infer("apart",n,i,j);
  if(model==="s2RateInferenceEmpty")return infer("empty",n,i,j);
  return infer("one",n,i,j);
}

const lab=storyLabs(meanTrial,"Trial mean");
export const s2RateInferenceLabs={
  s2RateInferenceMoments:lab("s2RateInferenceMoments","Relate variance and spread","Use standard deviation","Target 3"),
  s2RateInferenceNext:lab("s2RateInferenceNext","Recover an adjacent ratio","Start at count 3","Target ratio 1.5"),
  s2RateInferenceApart:lab("s2RateInferenceApart","Recover a two-step ratio","Start at count 3","Target ratio 1.5"),
  s2RateInferenceEmpty:lab("s2RateInferenceEmpty","Invert an empty interval","Use non-empty intervals","Change the reference mean"),
  s2RateInferenceRoots:lab("s2RateInferenceRoots","Bracket possible means","Use count 2","Raise the target")
};
export const isS2RateInferenceModel=(key:string):key is S2RateInferenceModel=>Object.hasOwn(s2RateInferenceLabs,key);
