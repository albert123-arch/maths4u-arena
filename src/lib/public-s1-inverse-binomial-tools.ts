import type {Activity} from "./public-activities";
import {binomialRow} from "./public-s1-binomial-models-tools";
import {ratioText as p} from "./public-s1-distribution-tables-tools";

export type S1InverseBinomialModel="s1MeanSpread"|"s1MomentInverse"|"s1TwinChances"|"s1TrialLimit"|"s1CountLimit";
const targets=[[2,7,8],[4,3,4],[3,8,9],[5,9,10]];
const ceilings=[[1,4],[1,10],[1,20],[9,256]];
export function inverseBinomialTrial(model:S1InverseBinomialModel,[step,k,c,view]:number[]){
  const moments=model==="s1MeanSpread",recover=model==="s1MomentInverse",twins=model==="s1TwinChances",
    trials=model==="s1TrialLimit",cut=model==="s1CountLimit";
  const n=moments?4*k:twins?5*k:8,a=moments&&c?10-step:moments||twins?step:5;
  const mean=p(n*a,10),variance=p(n*a*(10-a),100),sd=Math.sqrt(n*a*(10-a)/100);
  const roots=[...new Set([a,10-a])].sort((x,y)=>x-y);
  const allowed=roots.filter(x=>!twins||c===0||(c===1?x<=5:x>5));
  const u=recover?k:1,v=recover?(c?step**2:step):0,d=recover&&c?16:4;
  const delta=u*d-v,valid=delta>0&&u*u*d%delta===0;
  const probability=delta>0?p(delta,u*d):"no positive p";
  const count=delta>0?p(u*u*d,delta):"no count";
  const [base,num,den]=targets[trials?k:0],survive=trials&&c>=2,strict=trials&&c%2===1;
  const [top,bottom]=ceilings[cut?c:0],{weights,total}=binomialRow(8,cut?k:2,4);
  const points=Array.from({length:cut?10:12},(_,i)=>{
    const x=cut?i:i+1,b=cut?total:base**x;
    const failures=(base-1)**x;
    const w=cut?weights.slice(x).reduce((s,y)=>s+y,0):survive?failures:b-failures;
    const left=cut?w*bottom:w*den,right=cut?b*top:b*(survive?den-num:num);
    return {x,w,b,pass:cut?left<=right:strict?left>right:left>=right};
  });
  const at=points[cut?step:trials?step-1:0],feasible=points.filter(row=>row.pass);
  const best=survive?feasible[feasible.length-1].x:feasible[0].x;
  const sign=strict?">":"≥",target=cut?p(top,bottom):p(survive?den-num:num,den);
  const title=moments?"Successes and failures":recover?"Can these moments work?":twins?"Two chances, one variance":
    trials?"Find the trial boundary":"Set a count threshold";
  const caption=moments||twins?"Success chance · "+p(step,10):recover?(c?"Standard deviation":"Variance")+" · "+p(step,4):
    trials?"Trials · "+step:"Threshold r · "+step;
  const report=moments?"Mean "+mean+". Variance "+variance+". SD "+sd.toFixed(4)+" (4 d.p.).":
    recover?"Variance "+p(v,d)+". "+(valid?"Valid. ":"Impossible. ")+"p · "+probability+". n · "+count+".":
    twins?"Variance "+variance+". Admissible p · "+(allowed.map(x=>p(x,10)).join(", ")||"none")+".":
    (cut?"Upper tail ":survive?"No successes ":"At least one ")+p(at.w,at.b)+". "+(at.pass?"Meets":"Misses")+" target. "+
    (survive?"Largest n":cut?"Least r":"Least n")+" · "+best+".";
  const formula=moments?"\\operatorname{Var}(X)=\\frac{"+n+"("+a+")("+(10-a)+")}{100}":
    recover?"p=1-\\frac{"+v+"}{"+(u*d)+"}":twins?"p(1-p)=\\frac{"+a*(10-a)+"}{100}":
    cut?"P(X\\ge "+step+")=\\frac{"+at.w+"}{"+at.b+"}":
    (survive?"":"1-")+"\\left(\\frac{"+(base-1)+"}{"+base+"}\\right)^{"+step+"}"+"\\approx "+(at.w/at.b).toFixed(4);
  const hint=moments?"Multiply the trial count by the chance of the outcome being counted. For the variance multiply once more by the other chance. Take a square root for the standard deviation.":
    recover?"Square a standard deviation first. With positive mean, divide variance by mean to get the failure chance. A positive success probability must give a whole number of trials.":
    twins?"A horizontal line meets the variance curve at reflected probabilities. A restriction on the mean may exclude one or both candidates.":
    trials?"The no-success chance decreases as trials are added. Its complement increases. Compare neighbouring integers, keeping the requested inequality.":
    "At threshold r include r itself. Moving r up by one removes exactly the weight at r. Check that the preceding threshold fails.";
  return {moments,recover,twins,trials,cut,step,k,c,view,n,a,mean,variance,sd,roots,allowed,u,v,d,delta,valid,probability,count,
    base,survive,points,at,best,sign,target,weights,total,title,caption,report,formula,hint};
}
function lab(title:string,model:S1InverseBinomialModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>inverseBinomialTrial(model,v).report};
}
export const s1InverseBinomialLabs:Record<S1InverseBinomialModel,Activity>={
  s1MeanSpread:lab("Move the success chance","s1MeanSpread",[["Tenths",0,10,1],["Groups of four",1,5,1],["Count failures",0,1,1]],[
    "Choose a trial count and vary the chance of success.","Change the variable to the number of failures.","Compare the means and locate the maximum variance."
  ]),
  s1MomentInverse:lab("Recover a trial count","s1MomentInverse",[["Spread quarters",0,12,1],["Mean",1,6,1],["Use SD",0,1,1]],[
    "Set a positive mean.","Try the same number as variance and as standard deviation.","Check both the probability and the trial count."
  ]),
  s1TwinChances:lab("Reflect a probability","s1TwinChances",[["Tenths",1,9,1],["Groups of five",1,5,1],["Mean rule",0,2,1]],[
    "Move one point along the variance curve.","Read the probability at the reflected point.","Apply a mean restriction and check the midpoint."
  ]),
  s1TrialLimit:lab("Check a minimum or maximum","s1TrialLimit",[["Trials",1,12,1],["Target pair",0,3,1],["Rule",0,3,1]],[
    "Find a trial count that meets the target.","Make the comparison strict.","Change from at least one success to no successes and locate the last allowed count."
  ]),
  s1CountLimit:lab("Set an alert level","s1CountLimit",[["Threshold",0,9,1],["Success quarters",1,3,1],["Ceiling",0,3,1]],[
    "Include all counts from the threshold upwards.","Raise the threshold until the chance is small enough.","Check the previous column before choosing a minimum."
  ])
};
export const isS1InverseBinomialModel=(key:string):key is S1InverseBinomialModel=>Object.hasOwn(s1InverseBinomialLabs,key);
