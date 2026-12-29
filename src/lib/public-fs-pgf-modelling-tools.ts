import type {Activity} from "./public-activities";
import {type GraphTrial} from "./public-fs-graph";
import {coefficientPlot,pgfTotal,probabilityText as fmt} from "./public-fs-pgf";
export type FSPgfModellingModel="fsPgfAlternate"|"fsPgfLimit"|"fsPgfSelect"|"fsPgfConditional"|"fsPgfScannerTotal";
function convolve(a:number[],b:number[]){
  const p=Array<number>(a.length+b.length-1).fill(0);
  a.forEach((v,h)=>b.forEach((w,k)=>p[h+k]+=v*w));
  return p;
}
export function pgfModelTrial(model:FSPgfModellingModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsPgfAlternate"){
    const a=Array.from({length:9},(_,k)=>k===0?0:(k%2?(j?6:4):(j?1:3))/8**Math.ceil(k/2));
    return {title:"One cycle of two trials",formula:j?"G(t)=\\frac{6t+t^2}{8-t^2}":"G(t)=\\frac{4t+3t^2}{8-t^2}",
      caption:(j?"B first":"A first")+" · attempt "+i,
      guide:"Independent attempts alternate between scanners A and B with chances of success one half and three quarters. Stop at the first success. Longer waits continue past eight.",
      hint:"Both orders restart after two failures with probability one eighth. The chance of needing the second scanner depends on the order.",
      report:"P(T = "+i+") = "+fmt(a[i])+". Beyond 8 = "+fmt(1-pgfTotal(a))+". Mean = "+fmt((j?10:12)/7)+".",...coefficientPlot(a,[i])};
  }
  if(model==="fsPgfLimit"){
    const mass=1-2**(-i);
    const a=Array.from({length:i+1},(_,k)=>k===0?0:j?2**(-k)/mass:2**(k===i?1-k:-k));
    return {title:"What happens at the limit?",formula:j?"P(T=k\\mid T\\le n)=\\frac{2^{-k}}{1-2^{-n}}":"L=\\min(T,n)",
      caption:"Limit = "+i+" · "+(j?"success required":"all runs"),
      guide:"Each independent attempt succeeds with probability one half. T counts trials through the first success. Compare stopping after n attempts with retaining just the runs that succeed in time.",
      hint:"A forced stop reaches n whenever the first n − 1 attempts fail. Conditioning requires success and divides each retained probability by the retained total.",
      report:"Last probability = "+fmt(a[i])+". Mean = "+fmt(pgfTotal(a.map((p,k)=>p*k)))+".",...coefficientPlot(a,[i])};
  }
  if(model==="fsPgfSelect"){
    const w=i/8,a=j?[1,1,3,3].map(v=>v/8):[w/4+(1-w)/2,(1-w)/2,3*w/4,0];
    return {title:"One source or two?",formula:j?"G(t)=A(t)B(t)":"G(t)=wA(t)+(1-w)B(t)",
      caption:j?"Both sources · w unused":"Choose A with w = "+w,
      guide:"Source A gives zero or two with probabilities 0.25 and 0.75. Source B gives zero or one equally often. The selector is independent. The selected bar shows a total of two.",
      hint:"Use a weighted sum for a randomly selected source. Using both independent sources and adding their outputs gives a product. The selector then has no effect.",
      report:"P(X = 2) = "+fmt(a[2])+". P(X = 3) = "+fmt(a[3])+". Mean = "+fmt(pgfTotal(a.map((p,k)=>p*k)))+".",...coefficientPlot(a,[2])};
  }
  if(model==="fsPgfConditional"){
    const a=Array.from({length:9},(_,k)=>k>0&&k%2!==j?2**(-k)*(j?3:1.5):0);
    return {title:"Reweight a restricted wait",formula:j?"G(t)=\\frac{3t^2}{4-t^2}":"G(t)=\\frac{3t}{4-t^2}",
      caption:(j?"Even":"Odd")+" wait · trial "+i,
      guide:"Independent trials succeed with probability one half. Keep only runs whose first success has the chosen parity. These are conditional probabilities. Higher powers continue.",
      hint:"The odd probabilities sum to two thirds and the even ones to one third before conditioning. Divide each retained term by its own total.",
      report:"Retained mass = "+(j?"1/3":"2/3")+". Conditional P(T = "+i+") = "+fmt(a[i])+". Beyond 8 = "+fmt(1-pgfTotal(a))+".",...coefficientPlot(a,[i])};
  }
  const p=[0,.5,.25,.25],a=j?convolve(p,p):[...p,0,0,0];
  return {title:"Cap each run separately",formula:j?"G(t)=\\left(\\frac{2t+t^2+t^3}{4}\\right)^2":"G(t)=\\frac{2t+t^2+t^3}{4}",
    caption:(j?"Two runs":"One run")+" · attempts = "+i,
    guide:"A run stops on success or immediately after attempt three. Independent attempts succeed with probability one half. If two runs are used, each has its own limit.",
    hint:"At the limit both final outcomes count. Multiply PGFs only after accounting for that last probability. For independent runs add both means and variances.",
    report:"Probability = "+fmt(a[i])+". Through "+i+" = "+fmt(pgfTotal(a.slice(0,i+1)))+". Mean = "+1.75*(1+j)+". Variance = "+.6875*(1+j)+".",...coefficientPlot(a,[i])};
}
function lab(key:FSPgfModellingModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>pgfModelTrial(key,v).report};
}
export const fsPgfModellingLabs:Record<FSPgfModellingModel,Activity>={
  fsPgfAlternate:lab("fsPgfAlternate","Switch the starting scanner",[["attempt",1,8,1],["Let scanner B start",0,1,1],["View",0,2,1]],[
    "Follow the first two trials.","Find the probability of restarting the cycle.","Change the starting order and compare expected waits."
  ]),
  fsPgfLimit:lab("fsPgfLimit","Stop at a fixed limit",[["limit",2,8,1],["Keep only runs ending in success",0,1,1],["View",0,2,1]],[
    "Set a maximum number of trials.","Check the mass in the final bar.","Compare a forced stop with a conditional distribution."
  ]),
  fsPgfSelect:lab("fsPgfSelect","Choose a source or combine both",[["first source eighths",0,8,1],["Use both independent sources",0,1,1],["View",0,2,1]],[
    "Change the selection probability.","Compare the possible outputs.","Check what still depends on the selector."
  ]),
  fsPgfConditional:lab("fsPgfConditional","Retain only one parity",[["trial",1,8,1],["Condition on an even wait",0,1,1],["View",0,2,1]],[
    "Choose an odd or even waiting time.","Renormalise the retained coefficients.","Compare the first terms and the omitted tails."
  ]),
  fsPgfScannerTotal:lab("fsPgfScannerTotal","Join two capped scans",[["attempt count",0,6,1],["Combine two independent runs",0,1,1],["View",0,2,1]],[
    "Inspect a single capped scan.","Add a second scan and locate the minimum.","Compare the variances and check a deadline."
  ])
};
export const isFSPgfModellingModel=(key:string):key is FSPgfModellingModel=>Object.hasOwn(fsPgfModellingLabs,key);
