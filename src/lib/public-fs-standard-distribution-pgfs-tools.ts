import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {binomialCells,poissonCells,waitingCells} from "./public-fs-discrete";
import {coefficientPlot,probabilityText as fmt} from "./public-fs-pgf";
export type FSPgfStandardModel="fsPgfUniform"|"fsPgfBinomial"|"fsPgfGeometric"|"fsPgfPoisson"|"fsPgfContrast";
export function standardTrial(model:FSPgfStandardModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsPgfUniform"){
    const a=2*j,last=a+i-1,bars=Array.from({length:Math.max(3,last+1)},(_,r)=>r>=a&&r<=last?1/i:0);
    return {title:"Same height, different powers",formula:"G(t)=\\frac{1}{n}\\sum_{r=a}^{a+n-1}t^r",
      caption:"a = "+a+" · n = "+i,
      guide:"There are n consecutive counts starting at a. The solid cap marks power two. Check whether it belongs to the support.",
      hint:"At one, each of the n powers contributes one before dividing by n. A shifted count multiplies the PGF by the corresponding power of t.",
      report:"First = "+a+". Last = "+last+". P(X = 2) = "+fmt(bars[2])+".",...coefficientPlot(bars,[2])};
  }
  if(model==="fsPgfBinomial"){
    const p=j ? .75 : .25,bars=binomialCells(i,p);
    if(i===1)bars.push(0);
    return {title:"Successes in n trials",formula:"G(t)=(1-p+pt)^n",
      caption:"n = "+i+" · p = "+p,
      guide:"Each trial contributes a constant for failure or a term in t for success. Count the ways to choose two successes and compare with the selected bar.",
      hint:"For two or more trials the coefficient at two equals the number of pairs multiplied by the probability of each particular pair of successes.",
      report:"P(X = 0) = "+fmt(bars[0])+". P(X = 2) = "+fmt(bars[2])+".",...coefficientPlot(bars,[2])};
  }
  if(model==="fsPgfGeometric"){
    const p=i/10,probs=waitingCells(p,8+j),tail=probs.pop()!;
    if(!j)probs.unshift(0);
    return {title:"One success, two conventions",formula:j?"G_F(t)=\\frac{p}{1-(1-p)t}":"G_T(t)=\\frac{pt}{1-(1-p)t}",
      caption:"p = "+p+" · "+(j?"failures":"trials"),
      guide:"Bars show powers zero through seven. One bar is selected at the first possible count. Higher powers continue beyond the chart.",
      hint:"An immediate success takes one trial and is preceded by zero failures. In either convention consecutive positive coefficients have ratio one minus p.",
      report:"First = "+(1-j)+". P(X = 0) = "+probs[0]+". P(X ≥ 8) = "+fmt(tail)+".",...coefficientPlot(probs,[1-j])};
  }
  if(model==="fsPgfPoisson"){
    const rate=i*(1+j)/2,probs=poissonCells(rate,12),tail=probs.pop()!;
    return {title:"An unbounded event count",formula:"G(t)=e^{\\lambda(t-1)}",
      caption:"Mean count = "+rate,
      guide:"The first twelve powers are shown. The highlighted coefficients at zero and one reveal the mean through their ratio. The rate per unit time stays constant.",
      hint:"Take the coefficient of t divided by the constant coefficient. The common exponential factor cancels. Doubling the observation time doubles the mean.",
      report:"P(X = 0) = "+fmt(probs[0])+". Ratio = "+rate+". P(X ≥ 12) = "+fmt(tail)+".",...coefficientPlot(probs,[0,1])};
  }
  const t=i/4-1,B=(z:number)=>((1+z)/2)**4,P=(z:number)=>Math.exp(2*(z-1)),G=j?P:B;
  return {title:"Two models with mean two",formula:j?"G(t)=e^{2(t-1)}":"G(t)=((1+t)/2)^4",
    caption:(j?"Poisson":"Binomial")+" · t = "+t,
    guide:"Compare a Poisson event count with successes in four fair trials. Both have mean two. Move the point, then switch models at the same input.",
    hint:"All PGFs equal one at one. At zero the constant term is the probability of no successes or no events. The two constants need not agree.",
    report:"G("+t+") = "+fmt(G(t))+". P(X = 0) = "+fmt(G(0))+".",
    chart:{x:[-1,-.5,0,.5,1],y:[0,.25,.5,.75,1],vertical:"G(t)",horizontal:"t",curves:[{lo:-1,hi:1,value:G}],marks:[{x:t,y:G(t),project:true}]},
    table:{caption:"Values for both models",head:["Input","Binomial","Poisson"],
      rows:[...new Set([-1,0,t,1])].sort((a,b)=>a-b).map(z=>[show(z),fmt(B(z)),fmt(P(z))])}};
}
function lab(key:FSPgfStandardModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>standardTrial(key,v).report};
}
export const fsPgfStandardLabs:Record<FSPgfStandardModel,Activity>={
  fsPgfUniform:lab("fsPgfUniform","Shift a row of equal probabilities",[["outcome count",2,8,1],["Start at two",0,1,1],["View",0,2,1]],[
    "Set the number of possible counts.","Locate the first and last non-zero terms.","Compare the coefficient at power two before and after the shift."
  ]),
  fsPgfBinomial:lab("fsPgfBinomial","Expand a binomial PGF",[["trial count",1,8,1],["Raise the success probability to 0.75",0,1,1],["View",0,2,1]],[
    "Set the number of trials.","Locate the quadratic term.","Reverse the success and failure probabilities."
  ]),
  fsPgfGeometric:lab("fsPgfGeometric","Choose what a waiting time counts",[["success tenths",2,8,1],["Count failures before success",0,1,1],["View",0,2,1]],[
    "Choose a success probability.","Locate the first positive coefficient.","Shift the counting convention and compare the unseen tail."
  ]),
  fsPgfPoisson:lab("fsPgfPoisson","Trace the coefficients of an exponential",[["half units of rate",1,8,1],["Double the observation time",0,1,1],["View",0,2,1]],[
    "Adjust the mean event count.","Compare the first two probabilities.","Extend the time interval and account for the tail."
  ]),
  fsPgfContrast:lab("fsPgfContrast","Distinguish counts with the same mean",[["input index",0,8,1],["Use a Poisson count",0,1,1],["View",0,2,1]],[
    "Evaluate at zero and one.","Compare probabilities of an empty count.","Test whether the two functions agree at intermediate inputs."
  ])
};
export const isFSPgfStandardModel=(key:string):key is FSPgfStandardModel=>Object.hasOwn(fsPgfStandardLabs,key);
