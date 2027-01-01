import {storyLabs} from "./public-fm-story";
import {poisson,probabilityLabel as label} from "./public-s2-poisson";

function trial(kind:"count"|"window"|"mass"|"ratio"|"match",n:number,i:number,j:number){
  const tally=kind==="count",window=kind==="window",pair=kind==="ratio",match=kind==="match";
  const rate=i?.5:.25;
  const target=tally?(i?4:2):match?(j?5:3):j?2:0;
  const mean=window?rate*n:tally?(j?5:2):match?(i?4.5:2.5):pair?(i?6:3)+(j?.5:0):(i?4:1)+(j?1:0);
  const k=window?target:n,prob=poisson(mean,k),next=poisson(mean,k+1);
  const ratio=mean/(k+1);
  const title={count:"Observed count and event",window:"A moving time window",mass:"One probability bar",ratio:"Adjacent probabilities",match:"Match a probability card"}[kind];
  const guide=tally?"Drag to place observed arrivals. Does the count equal "+target+"? The mean is "+mean+" per interval. Move the mean and compare the same event.":
    window?"Each cell is one minute. The mean rate is "+rate+" per minute. Vary the duration and track the chance of exactly "+target+" arrivals.":
    pair?"With mean "+mean+", predict when the next bar becomes shorter. Compare the ratio with 1.":
    match?"Mean "+mean+". Find a count from 0 to 16 that matches the card. Compare the values to four decimal places.":
    "Mean "+mean+". Drag to select exactly one count. The chart shows counts 0 to 16. Higher counts remain possible.";
  const tip=tally?"The indicator is 1 when the event happens and 0 otherwise. The probability describes repeated intervals.":
    window?"Multiply the rate by the duration first. The zero-minute case is a boundary check.":
    pair?"Cancel the common exponential and use (k + 1)! = (k + 1) × k!.":
    match?"Compare the two sides of the peak. With these non-integer means the neighbouring bars are unequal.":
    "Each height is a point probability. At zero the factorial and power factors are both 1.";
  const formula=window?"\\lambda=rt":pair?"\\frac{P(X=k+1)}{P(X=k)}=\\frac{\\lambda}{k+1}":
    tally?"X\\in\\{0,1,2,\\ldots\\}":"P(X=k)=e^{-\\lambda}\\frac{\\lambda^k}{k!}";
  const wanted=poisson(mean,target),bars=Array.from({length:17},(_,r)=>poisson(mean,r));
  const report=tally?"Target = "+target+". Event probability = "+label(wanted)+". Indicator = "+Number(k===target)+".":
    window?"Rate = "+rate+" per minute. Mean = "+mean+". Probability = "+label(prob)+".":
    pair?"Mean = "+mean+". Next-to-current ratio = "+Number(ratio.toFixed(4))+".":
    match?"Card = "+label(wanted)+". "+(k===target?"Match.":"Try another count."):
    "Mean = "+mean+". Selected probability = "+label(prob)+".";
  const rows=window?[0,4,8,12,16].map(t=>[String(t),String(rate*t),label(poisson(rate*t,target))]):
    Array.from(new Set([0,Math.floor(mean),k,k+1,target])).sort((a,b)=>a-b).map(r=>[String(r),label(poisson(mean,r)),label(poisson(mean,r+1))]);
  return {kind,title,formula,guide,tip,report,mean,rate,prob,next,target,k,ratio,wanted,bars,rows,
    caption:window?"Effect of duration on the selected count":"Probabilities for nearby counts",
    columns:window?["Minutes","Mean","P(X = "+target+")"]:["k","P(X = k)","P(X = k + 1)"]};
}

export type S2CountEventsModel="s2CountEventsCount"|"s2CountEventsWindow"|"s2CountEventsMass"|"s2CountEventsRatio"|"s2CountEventsMatch";
export function countsTrial(model:S2CountEventsModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2CountEventsCount")return trial("count",n,i,j);
  if(model==="s2CountEventsWindow")return trial("window",n,i,j);
  if(model==="s2CountEventsMass")return trial("mass",n,i,j);
  if(model==="s2CountEventsRatio")return trial("ratio",n,i,j);
  return trial("match",n,i,j);
}

const lab=storyLabs(countsTrial,"Step");
export const s2CountEventsLabs={
  s2CountEventsCount:lab("s2CountEventsCount","Match an observed event","Target four arrivals","Use mean 5"),
  s2CountEventsWindow:lab("s2CountEventsWindow","Scale a rate with time","Use 0.5 per minute","Target two arrivals"),
  s2CountEventsMass:lab("s2CountEventsMass","Read a single probability","Use base mean 4","Add one to the mean"),
  s2CountEventsRatio:lab("s2CountEventsRatio","Predict the next probability","Use base mean 6","Add half to the mean"),
  s2CountEventsMatch:lab("s2CountEventsMatch","Find the matching count","Use mean 4.5","Change the card")
};
export const isS2CountEventsModel=(key:string):key is S2CountEventsModel=>Object.hasOwn(s2CountEventsLabs,key);
