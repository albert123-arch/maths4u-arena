import {storyLabs} from "./public-fm-story";
import {poisson,probabilityLabel as label} from "./public-s2-poisson";

function experiment(kind:"stream"|"time"|"area"|"overlap"|"repeat",n:number,i:number,j:number){
  const stream=kind==="stream",timed=kind==="time",area=kind==="area",overlap=kind==="overlap";
  const rate=stream?2:timed?(i?.5:.25):area?(i?1:.5):overlap?(i?.5:.25):i?1:.5;
  const width=n/4,height=j?3:2,shift=n/2,length=j?6:4;
  const shared=Math.max(0,length-shift),union=2*length-shared;
  const exposure=timed?n:area?width*height:overlap?union:1,mean=rate*exposure;
  const target=j?2:0;
  // Inverse Poisson sampling. Paired arrivals have the same mean count
  // but each parent event contributes two observations.
  let seed=137+n*541+(j?751:0);
  const random=()=>{seed=(1664525*seed+1013904223)>>>0;return (seed+.5)/4294967296};
  const counts=Array.from({length:12},()=>{
    const u=random(),m=i?1:2;
    let k=0,p=Math.exp(-m),sum=p;
    while(sum<u){k++;p*=m/k;sum+=p}
    return i?2*k:k;
  });
  const avg=counts.reduce((a,b)=>a+b)/counts.length;
  const variance=counts.reduce((a,b)=>a+(b-avg)**2,0)/counts.length;
  const trials=n+1,success=Math.exp(-mean);
  const all=success**trials,one=trials*success*(1-success)**(trials-1);
  const p=stream?Math.exp(i?-1:-2):timed?poisson(mean,target):area?1-success:overlap?success:j?one:all;
  const title={stream:"Single or paired arrivals?",time:"Extend the observation",area:"Inspect a wider surface",overlap:"Avoid counting twice",repeat:"Count empty windows"}[kind];
  const guide=stream?"Each bar is a count from one of 12 equal windows. Draw a new sample with the slider. Compare singles at rate 2 with pairs at rate 1.":
    timed?"Each cell represents one minute. At "+rate+" arrivals per minute, predict the probability of exactly "+target+" in the shaded time.":
    area?"Each square covers 1 m². Vary the width. There are "+rate+" defects per m² on average. Track the chance of any defect.":
    overlap?"Both windows last "+length+" minutes. Move B to the right. The rate is "+rate+" per minute. Find the chance of no events in either window.":
    "Each independent window has mean "+rate+". Let E count empty windows. Compare the probabilities that all are empty and exactly one is empty.";
  const tip=stream?"Both models have expected count 2. Pairs forbid odd counts. The displayed variance uses divisor 12 and varies from sample to sample.":
    area?"Intensity is per square metre. Multiply by area and subtract the probability of no defects from 1.":
    timed?"The selected duration fixes the mean. Recalculate the whole event probability after changing duration.":
    overlap?"Add the two lengths and subtract the overlap. A single arrival in the overlap belongs to both windows.":
    "For exactly one empty window there are as many possible locations as windows. Each other window must be non-empty.";
  const formula=stream?(i?"X=2Y,\\ Y\\sim\\mathrm{Po}(1)":"X\\sim\\mathrm{Po}(2)"):
    timed?"\\lambda=rt":area?"P(X>0)=1-e^{-rwh}":overlap?"P(\\text{both empty})=e^{-rL_{\\rm union}}":
    "E\\sim\\mathrm{B}(n,e^{-\\lambda})";
  const report=stream?(i?"Paired arrivals":"Single arrivals")+". Population P(empty) = "+label(p)+". Sample mean "+avg.toFixed(2)+".":
    timed?"Rate "+rate+" per minute. Mean "+mean+". P(count = "+target+") = "+label(p)+".":
    area?"Height "+height+" m. Area "+exposure+" m². P(any) = "+label(p)+".":
    overlap?"Window length "+length+" min. Union "+union+" min. P(empty) = "+label(p)+".":
    (j?"Exactly one empty":"All empty")+". Windows = "+trials+". Probability "+label(p)+".";
  const rows=stream?counts.map((v,k)=>[String(k+1),String(v)]):
    timed?[["Time (min)",String(n)],["Mean",String(mean)],["P(X = "+target+")",label(p)]]:
    area?[["Area (m²)",String(exposure)],["Mean",String(mean)],["P(any)",label(p)]]:
    overlap?[["Overlap (min)",String(shared)],["Union (min)",String(union)],["P(empty)",label(p)]]:
    [["Windows",String(trials)],["All empty",label(all)],["One empty",label(one)]];
  return {kind,title,guide,tip,formula,report,p,rate,mean,target,width,height,length,shift,shared,union,exposure,
    counts,avg,variance,trials,success,all,one,rows,columns:stream?["Window","Count"]:["Measure","Value"],caption:title};
}

export type S2PoissonProcessModel="s2PoissonProcessStream"|"s2PoissonProcessTime"|"s2PoissonProcessArea"|"s2PoissonProcessOverlap"|"s2PoissonProcessRepeat";
export function processTrial(model:S2PoissonProcessModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2PoissonProcessStream")return experiment("stream",n,i,j);
  if(model==="s2PoissonProcessTime")return experiment("time",n,i,j);
  if(model==="s2PoissonProcessArea")return experiment("area",n,i,j);
  if(model==="s2PoissonProcessOverlap")return experiment("overlap",n,i,j);
  return experiment("repeat",n,i,j);
}

const lab=storyLabs(processTrial,"Experiment step");
export const s2PoissonProcessLabs={
  s2PoissonProcessStream:lab("s2PoissonProcessStream","Compare patterns at the same mean","Use paired arrivals","Change the sample"),
  s2PoissonProcessTime:lab("s2PoissonProcessTime","Model an observation period","Double the rate","Target two events"),
  s2PoissonProcessArea:lab("s2PoissonProcessArea","Scale by area","Use one defect per m²","Set height to 3 m"),
  s2PoissonProcessOverlap:lab("s2PoissonProcessOverlap","Test overlapping windows","Double the rate","Use six-minute windows"),
  s2PoissonProcessRepeat:lab("s2PoissonProcessRepeat","Use independent windows","Use mean 1","Exactly one empty")
};
export const isS2PoissonProcessModel=(key:string):key is S2PoissonProcessModel=>Object.hasOwn(s2PoissonProcessLabs,key);
