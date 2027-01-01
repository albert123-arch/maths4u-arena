import {storyLabs} from "./public-fm-story";
import {binomialMasses} from "./public-s2-binomial";
const fmt=(x:number)=>String(Number(x.toFixed(4)));
function means(kind:"outcome"|"centre"|"variance"|"error"|"copies",n:number,i:number,j:number){
  const outcome=kind==="outcome",centre=kind==="centre",variance=kind==="variance",error=kind==="error",copies=kind==="copies";
  const size=outcome?4:n+1,p=outcome&&i?.25:.5;
  const low=outcome?(j?4:2):centre?(i?8:2):0;
  const sd=outcome?8*Math.sqrt(p*(1-p)):error?(i?6:4):variance?(i?4:2):1;
  const high=outcome?low+8:low+2*sd;
  const mu=low+(high-low)*p;
  const mean=centre&&j?mu*size:mu;
  const repeat=copies&&i;
  const v=repeat?sd**2:centre&&j?size*sd**2:sd**2/size;
  const se=Math.sqrt(v),goal=error&&j?2:1;
  const bars=repeat?Array.from({length:size+1},(_,k)=>k===0||k===size?.5:0):binomialMasses(size,p);
  const pattern=(n%16).toString(2).padStart(4,"0").split("").map(bit=>bit==="1"?high:low);
  const count=pattern.filter(z=>z===high).length;
  const values=bars.map((_,k)=>(size*low+k*(high-low))/(centre&&j?1:size));
  const selected=outcome?[count]:copies&&j?[0,size]:bars.map((_,k)=>k).filter(k=>2*k===size);
  const chance=selected.reduce((s,k)=>s+bars[k],0);
  const series=Array.from({length:17},(_,k)=>error?sd/Math.sqrt(k+1):sd**2/(k+1));
  const other=series.map((_,k)=>sd**2*(k+1));
  const title=outcome?"From sample to mean":centre?"Find the centre":variance?"Scale the variance":error?"Set a precision goal":"Copies or fresh draws?";
  const heading=outcome?"Draws "+pattern.join(", "):centre?(j?"Expected total ":"Expected mean ")+fmt(mean):
    variance?"Variance of mean "+fmt(v):error?"Standard error "+fmt(se):"Variance "+fmt(v);
  const detail=outcome?"Mean "+values[count]+" · chance "+fmt(chance):centre?"Variance "+fmt(v):
    variance?(j?"Total variance "+fmt(other[n]):"Population variance "+sd**2):
    error?"Target at most "+goal:(j?"P(extremes) ":"P(mean = 1) ")+fmt(chance);
  const status=outcome?"Number of high draws":centre?"Count of "+high+" values":variance?"Sample size":
    error?(se<=goal?"Goal met":"Above target"):"Number of twos";
  const parameter=outcome?"Pattern "+(n%16+1)+" of 16":"Sample size "+size;
  const formula=outcome?"\\bar X=\\frac{X_1+X_2+X_3+X_4}{4}":centre?(j?"E(S)=n\\mu":"E(\\bar X)=\\mu"):
    variance?"\\operatorname{Var}(\\bar X)=\\sigma^2/n":error?"\\operatorname{SD}(\\bar X)=\\sigma/\\sqrt n":
    repeat?"\\bar X=X_1":"\\operatorname{Var}(\\bar X)=1/n";
  const guide=outcome?"Each independent draw gives "+low+" or "+high+". The high value has probability "+p+". Explore all 16 ordered samples, then return to the first. The highlighted bar combines every pattern with this mean.":
    centre?"Independent draws give "+low+" or "+high+" with equal chances. The bars show probabilities by count of high draws. Switch the scale in the table between the mean and the sum. The central count is marked when available.":
    variance?"Change the number of independent observations. The solid curve tracks the variance of their mean. Compare it with the population variance or add the broken curve for the sum.":
    error?"Select a population standard deviation of "+sd+" and find the smallest sample size that meets the standard error goal. The broken horizontal line is the target.":
    "Each fresh draw is 0 or 2 with equal chance. Compare independent draws with copying the first result into all positions. Bars show counts of twos. Switch the event between an exact mean of 1 and all equal readings.";
  const tip=outcome?"The probability of a mean includes all orders producing that mean.":
    centre?"The total grows in expectation. Dividing it by the sample size keeps the centre of the mean at the population mean.":
    variance?"Adding independent observations multiplies variance by n. Dividing the sum by n then divides its variance by n squared.":
    error?"Square the ratio of population SD to target standard error. Round up if needed.":
    "A copied reading supplies no new independent information. With odd sample size a mean of 1 is impossible here.";
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  const rows=variance||error?[["Size",String(size)],["Population SD",String(sd)],["Variance of mean",fmt(v)],
    ["Standard error",fmt(se)],error?["Minimum size",String(Math.ceil((sd/goal)**2))]:["Variance of sum",fmt(other[n])]]:
    bars.map((prob,k)=>[String(k),fmt(values[k]),prob>0&&prob<.00005?"<0.00005":fmt(prob)]);
  return {kind,title,formula,parameter,guide,tip,report,rows,columns:variance||error?["Measure","Value"]:["High count",centre&&j?"Total":"Mean","Probability"],
    caption:variance||error?"Spread of repeated samples":"Exact sampling distribution",heading,detail,status,
    size,bars,selected,values,chance,series,other,goal,mean,sd,v,se,pattern,repeat,showSum:variance&&!!j};
}

export type S2SamplingMeansModel="s2SamplingMeansOutcome"|"s2SamplingMeansCentre"|"s2SamplingMeansVariance"|"s2SamplingMeansError"|"s2SamplingMeansCopies";
export function meansTrial(model:S2SamplingMeansModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2SamplingMeansOutcome")return means("outcome",n,i,j);
  if(model==="s2SamplingMeansCentre")return means("centre",n,i,j);
  if(model==="s2SamplingMeansVariance")return means("variance",n,i,j);
  if(model==="s2SamplingMeansError")return means("error",n,i,j);
  return means("copies",n,i,j);
}

const lab=storyLabs(meansTrial,"Sampling step");
export const s2SamplingMeansLabs={
  s2SamplingMeansOutcome:lab("s2SamplingMeansOutcome","Enumerate ordered samples","Use high probability 0.25","Shift both values by 2"),
  s2SamplingMeansCentre:lab("s2SamplingMeansCentre","Switch means to totals","Add 6 to each value","Use the total"),
  s2SamplingMeansVariance:lab("s2SamplingMeansVariance","Compare variance scales","Double the population SD","Show total variance"),
  s2SamplingMeansError:lab("s2SamplingMeansError","Meet a precision target","Use population SD 6","Raise the goal to 2"),
  s2SamplingMeansCopies:lab("s2SamplingMeansCopies","Investigate dependence","Copy the first value","Select both extremes")
};
export const isS2SamplingMeansModel=(key:string):key is S2SamplingMeansModel=>Object.hasOwn(s2SamplingMeansLabs,key);
