import {storyLabs} from "./public-fm-story";
import {poisson,poissonRange as sum,probabilityLabel as label} from "./public-s2-poisson";

function tails(kind:"lower"|"upper"|"middle"|"outside"|"given",n:number,i:number,j:number){
  const mean=i?4:2,low=kind==="lower",high=kind==="upper",out=kind==="outside",given=kind==="given";
  const reach=j?2:1,a=Math.max(0,n-reach),b=n+reach;
  const bars=Array.from({length:19},(_,k)=>poisson(mean,k));
  const keep=(k:number)=>low?k<=n-j:high?k>=n+j:out?k<a||k>b:given?k===n&&k>=(j?2:1):k>=a&&k<=b;
  const selected=bars.flatMap((_,k)=>keep(k)?[k]:[]);
  const start=j?2:1,base=given?1-sum(mean,0,start-1):1;
  const numerator=low?sum(mean,0,n-j):high?1-sum(mean,0,n+j-1):out?1-sum(mean,a,b):
    given?n>=start?bars[n]:0:sum(mean,a,b);
  const p=numerator/base;
  const weights=given?bars.map((v,k)=>k<start?0:v/base):bars;
  const event=low?"X "+(j?"< ":"≤ ")+n:high?"X "+(j?"> ":"≥ ")+n:
    given?"X = "+n+" given X ≥ "+start:out?"X < "+a+" or X > "+b:a+" ≤ X ≤ "+b;
  const title={lower:"Set a lower tail",upper:"Test the complement",middle:"Slide an interval",outside:"Combine two tails",given:"Condition on a lower bound"}[kind];
  const formula=low?"P(X<k)=P(X\\le k-1)":high?"P(X\\ge k)=1-P(X\\le k-1)":out?"1-P(a\\le X\\le b)":
    given?"\\frac{P(X=n,\\ X\\ge a)}{P(X\\ge a)}":"P(X\\le b)-P(X<a)";
  const guide=(low||high?"Move the cutoff and toggle equality. Identify the bar that changes.":
    given?"The chart rescales the retained bars to total 1. Compare the selected count with the condition.":
    "Shift the centre. A band reaches "+reach+" count"+(reach>1?"s":"")+" each way, stopping at zero. Compare the inside and outside events.")+
    " Counts above 18 are omitted from the plot only.";
  const tip=given?"Divide the joint probability by the probability of the condition. A count excluded by the condition has weight zero.":
    low||high?"A whole count sits on the boundary. Including or excluding it changes the probability by exactly its mass.":
    "The two outer tails are disjoint. The probability outside is one minus the probability of the inclusive band.";
  const rows=given?[["Given",label(base)],["Joint",label(numerator)],["Conditional",label(p)]]:
    low||high?[["Below",label(sum(mean,0,n-1))],["Equal",label(bars[n])],["Above",label(1-sum(mean,0,n))]]:
    [["Left",label(sum(mean,0,a-1))],["Inside",label(sum(mean,a,b))],["Right",label(1-sum(mean,0,b))]];
  const report="Mean "+mean+" · "+title+". "+event+" · "+label(p)+".";
  return {title,formula,guide,tip,report,mean,event,weights,selected,p,base,numerator,rows,
    columns:["Event","Probability"],caption:given?"Conditional calculation":"Partition of the count space"};
}

export type S2CountIntervalsModel="s2CountIntervalsLower"|"s2CountIntervalsUpper"|"s2CountIntervalsBand"|"s2CountIntervalsOutside"|"s2CountIntervalsGiven";
export function intervalTrial(model:S2CountIntervalsModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2CountIntervalsLower")return tails("lower",n,i,j);
  if(model==="s2CountIntervalsUpper")return tails("upper",n,i,j);
  if(model==="s2CountIntervalsBand")return tails("middle",n,i,j);
  if(model==="s2CountIntervalsOutside")return tails("outside",n,i,j);
  return tails("given",n,i,j);
}

const lab=storyLabs(intervalTrial,"Count setting");
export const s2CountIntervalsLabs={
  s2CountIntervalsLower:lab("s2CountIntervalsLower","Include or exclude the cutoff","Use mean 4","Use strict less than"),
  s2CountIntervalsUpper:lab("s2CountIntervalsUpper","Subtract the correct complement","Use mean 4","Use strict greater than"),
  s2CountIntervalsBand:lab("s2CountIntervalsBand","Move a band of counts","Use mean 4","Widen the band"),
  s2CountIntervalsOutside:lab("s2CountIntervalsOutside","Shade the two tails","Use mean 4","Widen the band"),
  s2CountIntervalsGiven:lab("s2CountIntervalsGiven","Renormalise the bars","Use mean 4","Require at least two")
};
export const isS2CountIntervalsModel=(key:string):key is S2CountIntervalsModel=>Object.hasOwn(s2CountIntervalsLabs,key);
