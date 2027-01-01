import {storyLabs} from "./public-fm-story";
import {normalCdf} from "./s1-normal-model";
import {sampleExperiment} from "./public-s2-sample-experiment";
const fmt=(x:number)=>String(Number(x.toFixed(4)));
const chance=(x:number)=>x<.00005?"<0.00005":x>.99995?">0.99995":fmt(x);
const experimentRows=(e:ReturnType<typeof sampleExperiment>)=>e.counts.map((v,k)=>{
  const low=k?fmt(e.mu+e.edges[k-1]):"",high=k<20?fmt(e.mu+e.edges[k]):"";
  return [k===0?"< "+high:k===20?"≥ "+low:low+" to "+high,String(v),fmt(e.compare[k])];
});
function clt(kind:"shape"|"zoom"|"mean"|"total"|"limit",n:number,i:number,j:number){
  const shape=kind==="shape",zoom=kind==="zoom",average=kind==="mean",total=kind==="total",limit=kind==="limit";
  const size=shape||zoom?[1,2,3,4,5,6,8,10,12,16,20,25,30,36,49,64,100][n]:limit?n+1:i?100:36;
  const parent=shape?(i?"uniform":"exponential"):zoom?(i?"binary":"exponential"):"uniform";
  const mu=limit?1:12,sigma=limit?(i?3:1):6;
  const se=sigma/Math.sqrt(size),scale=total&&j?size:1;
  const mean=mu*scale,sd=se*scale;
  const exp=shape||zoom?sampleExperiment(parent,size,shape&&j?3123:15731,mu,sigma,zoom&&j?1.2:.4*se):null;
  const boundary=limit?0:(mu+(n-8)/4)*scale;
  const upper=average&&!!j||total||limit&&!!j;
  const low=upper?boundary:undefined,high=upper?undefined:boundary;
  const z=(boundary-mean)/sd;
  const area=normalCdf(upper?-z:z);
  const title=shape?"Watch the shape":zoom?"Compare two scales":average?"Estimate a mean event":total?"Switch from mean to sum":"Test a model boundary";
  const formula=exp?"Z=\\frac{\\bar X-12}{6/\\sqrt n}":limit?"P(\\bar X<0)=0":
    scale===1?"\\bar X\\approx\\mathrm N(12,36/n)":"S\\approx\\mathrm N(12n,36n)";
  const parameter=exp||limit?"Sample size "+size:"Mean cutoff "+fmt(boundary/scale);
  const heading=exp?(parent==="binary"?"Two possible values":parent==="uniform"?"Uniform population":"Right-skewed population"):
    limit?(j?"True area above or at 0 is 1":"True area below 0 is zero"):(scale===1?"Mean ":"Sum ")+(upper?"above ":"below ")+fmt(boundary);
  const detail=exp?"Observed SD "+fmt(exp.empiricalSD):"Normal area "+chance(area);
  const status=exp?zoom&&j?"Original units":"Standard errors from 12":limit?"Boundary score "+fmt(z):
    "n = "+size+" · SD "+fmt(sd);
  const guide=exp?"Each bar is the fraction of 600 simulated sample means in one bin. Marks show a normal model. The outer bins include the tails. "+
    (shape?"Start with one observation and increase n. Switch the parent from a right-skewed distribution to a uniform one. The axis uses standard errors.":"Compare a skewed population with two possible readings, 9 or 24. Change from standard errors to a fixed horizontal scale. The table always gives bins in original units."):
    average?"A non-normal population has mean 12 and SD 6. Move the cut for the mean of 36 or 100 independent readings. Estimate the area on either side with the central limit theorem.":
    total?"The population has mean 12 and SD 6. Swap the average of independent readings for their sum. Both the threshold and the spread change. Does the shaded area move?":
    "A non-negative reading has mean 1. Compare SD 1 with SD 3. Compare the shaded normal probability below zero with its complement at or above zero. Negative averages are impossible. Try small samples to expose its limits.";
  const tip=shape?"A larger sample changes the distribution of the average. The original readings keep their distribution.":
    zoom?"The spread in original units shrinks. On a standardised axis, compare shape instead. With only two possible readings the sample means still have gaps.":
    limit?"A noticeable impossible area warns against this approximation. Even a small area here does not prove that the fit is good elsewhere.":
    "For independent readings from the same population with finite variance the mean and variance rules are exact. The normal shape here is approximate.";
  const report=title+" · "+parameter+". "+heading+". "+detail+". "+status+".";
  const rows=exp?experimentRows(exp):[["Sample size",String(size)],["Centre",fmt(mean)],["SD",fmt(sd)],["Cut",fmt(boundary)],["Score",fmt(z)],["Normal area",chance(area)]];
  return {kind,title,formula,parameter,guide,tip,report,rows,columns:exp?["Bin","Count","Normal area"]:["Measure","Value"],
    caption:exp?"Sample mean bins in original units":"Approximation details",exp,heading,detail,status,mean,sd,low,high,
    size,area,z,mu,sigma,boundary,upper,fixed:zoom&&!!j};
}

export type S2CentralLimitModel="s2CentralLimitShape"|"s2CentralLimitZoom"|"s2CentralLimitMean"|"s2CentralLimitSum"|"s2CentralLimitSupport";
export function limitTrial(model:S2CentralLimitModel,values:number[]){
  const [n,i,j]=values;
  if(model==="s2CentralLimitShape")return clt("shape",n,i,j);
  if(model==="s2CentralLimitZoom")return clt("zoom",n,i,j);
  if(model==="s2CentralLimitMean")return clt("mean",n,i,j);
  if(model==="s2CentralLimitSum")return clt("total",n,i,j);
  return clt("limit",n,i,j);
}

const lab=storyLabs(limitTrial,"Sample experiment");
export const s2CentralLimitLabs={
  s2CentralLimitShape:lab("s2CentralLimitShape","Change the parent shape","Use a uniform population","Use another run"),
  s2CentralLimitZoom:lab("s2CentralLimitZoom","Study shrinking spread","Use two possible values","Fix the horizontal scale"),
  s2CentralLimitMean:lab("s2CentralLimitMean","Estimate a probability","Use a sample of 100","Shade above the cut"),
  s2CentralLimitSum:lab("s2CentralLimitSum","Match sum and mean events","Take 100 readings","Switch to the sum"),
  s2CentralLimitSupport:lab("s2CentralLimitSupport","Check impossible values","Raise SD to 3","Show the feasible side")
};
export const isS2CentralLimitModel=(key:string):key is S2CentralLimitModel=>Object.hasOwn(s2CentralLimitLabs,key);
