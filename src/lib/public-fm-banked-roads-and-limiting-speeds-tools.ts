import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function road(kind:"smooth"|"sign"|"low"|"high"|"window",step:number,t:number,mu:number,r:number,m:number){
  const q=step/8,c=1/Math.hypot(1,t),s=t*c,g=10,v=Math.sqrt(q*r*g),design=Math.sqrt(t*r*g);
  const N=m*g*(c+q*s),F=m*g*(q*c-s),cap=mu*N;
  const lower=Math.max(0,(t-mu)/(1+mu*t)),upper=mu*t>=1?null:(t+mu)/(1-mu*t);
  const min=Math.sqrt(lower*r*g),max=upper===null?null:Math.sqrt(upper*r*g);
  const direction=Math.abs(F)<1e-8?"Zero":F>0?"Down bank":"Up bank";
  const gap=cap-Math.abs(F),status=gap< -1e-8?"Cannot hold":mu===0?"Design speed":gap<1e-8?"Limiting":"Can hold";
  const ask={
    smooth:"Adjust speed until a smooth bank needs no friction. Compare radii.",
    sign:"Resolve the contact force. Count friction down the slope as positive. Find where it reverses.",
    low:"At low speed gravity tends to pull the model inwards down the bank. Test whether rest is possible.",
    high:"At high speed friction must help the normal pull inwards. Explore what happens when coefficient times gradient reaches one.",
    window:"Find the two endpoints. Check whether doubling the radius changes the q interval."
  }[kind];
  const guide=ask+" Radius "+r+" m, mass "+m+" kg, gradient "+(t>1?"4/3":f(t))+", coefficient "+(mu===1/3?"1/3":f(mu))+
    ". Use g = 10 m/s². In the section the centre is on the left. The arrows show required weight, normal and friction directions. Set q = v²/(rg).";
  const tip="Let t be the gradient. Test both signs of q − t against μ(1 + qt). The rail samples q from 0 to 2. The calculated bounds use all non-negative values.";
  const formula=kind==="smooth"?"v_0^2=rg\\tan\\alpha":kind==="sign"?"F=mg(q\\cos\\alpha-\\sin\\alpha)":
    "\\lvert q-t\\rvert\\le\\mu(1+qt)";
  const report="F = "+f(F)+" N. "+direction+". "+status+". q from "+f(lower)+(upper===null?" with no upper bound.":" to "+f(upper)+".");
  const rows=[["Normal (N)",f(N)],["Signed friction (N)",f(F)],["Limit (N)",f(cap)],
    ["Design speed (m/s)",f(design)],["Least speed (m/s)",f(min)],["Greatest speed (m/s)",max===null?"Unbounded":f(max)]];
  return {q,t,c,s,r,m,mu,v,design,N,F,cap,gap,direction,status,lower,upper,min,max,guide,tip,formula,report,rows,
    columns:["Quantity","Value"],caption:"Contact and speed interval",control:"q = "+f(q)+" · v = "+f(v)+" m/s"};
}

export type FMBankedModel="fmBankedSmooth"|"fmBankedSign"|"fmBankedLow"|"fmBankedHigh"|"fmBankedWindow";
export function bankTrial(model:FMBankedModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmBankedSmooth")return road("smooth",values[0],i?.75:.5,0,j?80:40,1);
  if(model==="fmBankedSign")return road("sign",values[0],i?4/3:.75,.4,20,j?4:2);
  if(model==="fmBankedLow")return road("low",values[0],i?.75:.5,j?.8:.25,40,1);
  if(model==="fmBankedHigh")return road("high",values[0],i?1:.5,j?1:.25,40,1);
  return road("window",values[0],.75,i?.5:1/3,j?40:20,1);
}

const lab=storyLabs(bankTrial,"Speed parameter");
export const fmBankedLabs={
  fmBankedSmooth:lab("fmBankedSmooth","Set the design speed","Increase gradient to 0.75","Double radius to 80 m"),
  fmBankedSign:lab("fmBankedSign","Reverse friction","Use gradient 4/3","Double mass to 4 kg"),
  fmBankedLow:lab("fmBankedLow","Find the low-speed boundary","Increase gradient to 0.75","Increase coefficient to 0.8"),
  fmBankedHigh:lab("fmBankedHigh","Test the upper bound","Increase gradient to 1","Use coefficient 1"),
  fmBankedWindow:lab("fmBankedWindow","Compare feasible intervals","Use coefficient 0.5","Double radius to 40 m")
};
export const isFMBankedModel=(key:string):key is FMBankedModel=>Object.hasOwn(fmBankedLabs,key);
