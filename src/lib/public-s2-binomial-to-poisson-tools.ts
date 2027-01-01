import {storyLabs} from "./public-fm-story";
import {binomialMasses} from "./public-s2-binomial";
import {poisson,probabilityLabel as label} from "./public-s2-poisson";

function rare(kind:"screen"|"point"|"tail"|"flip"|"limit",n:number,i:number,j:number){
  const screen=kind==="screen",point=kind==="point",tail=kind==="tail",flip=kind==="flip";
  const trials=(h:number)=>screen?(j?50:20)+5*h:point?200:tail?150:flip?100+5*h:10*(h+1);
  const size=trials(n),p=screen?(i?.06:.025):kind==="limit"?(i?4:2)/size:i?.02:.01;
  const mean=Number((size*p).toFixed(8)),eligible=size>50&&mean<5;
  const threshold=flip?1+j:kind==="limit"?3*j:n;
  const chosen=(k:number)=>point?(j?k<=threshold:k===threshold):tail?k>=threshold+j:
    flip?k<=threshold:k===threshold;
  const bin=binomialMasses(size,p);
  const count=(v:number[])=>tail&&threshold+j===0?1:Math.min(1,v.reduce((a,b,k)=>chosen(k)?a+b:a,0));
  const exact=count(bin),approx=count(Array.from({length:60},(_,k)=>poisson(mean,k)));
  const shown=Array.from({length:17},(_,k)=>k);
  const bars=shown.map(k=>poisson(mean,k)),selected=shown.filter(chosen);
  const event=point?"X "+(j?"≤ ":"= ")+n:tail?"X "+(j?"> ":"≥ ")+n:flip?"F ≤ "+threshold:"X = "+threshold;
  const candidates=shown.map(trials);
  const curve=(h:number,exact:boolean)=>{
    const m=trials(h),rate=flip?p:mean/m;
    if(screen)return m*p;
    return exact?count(binomialMasses(m,rate)):count(Array.from({length:4},(_,k)=>poisson(m*rate,k)));
  };
  const series=point||tail?[]:shown.map(h=>curve(h,true));
  const other=flip?shown.map(h=>curve(h,false)):undefined;
  const formula=screen?"n>50,\\quad np<5":flip?"P(S\\ge n-r)=P(F\\le r)":
    tail?"P(X\\ge a)\\approx1-\\sum_{k=0}^{a-1} e^{-np}\\frac{(np)^k}{k!}":
    point?"X\\sim\\mathrm B(n,p),\\quad Y\\sim\\mathrm{Po}(np)":j?"P(X=3)\\to e^{-\\lambda}\\lambda^3/6":"(1-\\lambda/n)^n\\longrightarrow e^{-\\lambda}";
  const title=screen?"Check both guidelines":point?"Compare two count models":tail?"Test the boundary":flip?"Count rare failures":"Hold the mean fixed";
  const guide=screen?"Move the sample size. Compare the mean with the dashed line at 5. Also check whether the sample has more than 50 trials. The cut-offs are approximate.":
    point||tail?"The solid bars are Poisson probabilities. The outlines are exact binomial probabilities. Move the count and compare the selected event. Totals include any counts beyond 16.":
    flip?"Each trial succeeds with probability "+(1-p)+". Move the trial count. The solid line is exact and the broken line uses a Poisson failure count. The curves nearly coincide.":
    "Change n while holding the mean at "+mean+". The solid curve joins exact binomial probabilities. Compare the selected count with its dashed Poisson reference.";
  const tip=screen?"Start with independent trials at constant p. A large sample alone does not make an event rare.":
    tail?"More than k starts at k + 1. Both models are discrete, so sum from the correct integer.":
    point?"Poisson matches the mean. Its variance exceeds the binomial variance by np².":
    flip?"For n trials, successes plus failures equal n. Subtraction reverses the inequality.":
    "As n rises the individual probability falls. The variance np(1 − p) approaches the common mean.";
  const report=(screen?"Trial screen":point?"Point or lower tail":tail?"Upper tail":flip?"Failure count":"Fixed mean")+
    " · n = "+size+", p = "+Number(p.toFixed(5))+", mean = "+mean+". "+
    (screen?(eligible?"Both guidelines met.":"Outside the guideline region."):event+": exact "+label(exact)+", Poisson "+label(approx)+".");
  const rows=screen?[["Trials",String(size),size>50?"Yes":"No"],["Mean",String(mean),mean<5?"Yes":"No"]]:
    [[event,label(exact),label(approx)],["Mean",String(mean),String(mean)],["Variance",String(Number((mean*(1-p)).toFixed(5))),String(mean)]];
  return {title,guide,tip,formula,report,rows,columns:screen?["Check","Value","Met?"]:["Quantity","Binomial","Poisson"],
    caption:screen?"Check n > 50 and np < 5":"Exact and approximate models",kind,size,p,mean,eligible,exact,approx,event,
    threshold,bars,selected,compare:bin.slice(0,17),candidates,series,other};
}

export type S2RareEventsModel="s2RareEventsScreen"|"s2RareEventsPoint"|"s2RareEventsTail"|"s2RareEventsFlip"|"s2RareEventsLimit";
export function rareTrial(model:S2RareEventsModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2RareEventsScreen")return rare("screen",n,i,j);
  if(model==="s2RareEventsPoint")return rare("point",n,i,j);
  if(model==="s2RareEventsTail")return rare("tail",n,i,j);
  if(model==="s2RareEventsFlip")return rare("flip",n,i,j);
  return rare("limit",n,i,j);
}

const lab=storyLabs(rareTrial,"Experiment step");
export const s2RareEventsLabs={
  s2RareEventsScreen:lab("s2RareEventsScreen","Screen a trial design","Set p to 0.06","Start with 50 trials"),
  s2RareEventsPoint:lab("s2RareEventsPoint","Match the mean","Raise the mean to 4","Include lower counts"),
  s2RareEventsTail:lab("s2RareEventsTail","Move the lower cut","Use mean 3","Exclude the boundary"),
  s2RareEventsFlip:lab("s2RareEventsFlip","Reverse the count","Use 98% success","Allow two failures"),
  s2RareEventsLimit:lab("s2RareEventsLimit","Keep the mean fixed","Fix the mean at 4","Select count three")
};
export const isS2RareEventsModel=(key:string):key is S2RareEventsModel=>Object.hasOwn(s2RareEventsLabs,key);
