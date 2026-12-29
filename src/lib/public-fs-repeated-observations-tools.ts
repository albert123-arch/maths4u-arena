import type {Activity} from "./public-activities";
import {type GraphTrial} from "./public-fs-graph";
import {binomialCells} from "./public-fs-discrete";
import {coefficientPlot,pgfTotal,probabilityText as fmt} from "./public-fs-pgf";
export type FSPgfCopiesModel="fsPgfFirstTotals"|"fsPgfRoutes"|"fsPgfRepeatWait"|"fsPgfRepeatSpread"|"fsPgfFirstTwo";
function convolve(a:number[],b:number[]){
  const p=Array<number>(a.length+b.length-1).fill(0);
  a.forEach((v,h)=>b.forEach((w,k)=>p[h+k]+=v*w));
  return p;
}
function repeat(a:number[],n:number){
  let p=[1];
  for(let k=0;k<n;k++)p=convolve(p,a);
  return p;
}
function choose(n:number,r:number){
  let z=1;
  for(let k=1;k<=r;k++)z=z*(n-k+1)/k;
  return z;
}
export function copiesTrial(model:FSPgfCopiesModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsPgfFirstTotals"){
    const a=repeat([0,.5,0,.25,.25],i),r=i+2*j;
    return {title:"First positive powers",formula:"G_S(t)=\\left(\\frac{2t+t^3+t^4}{4}\\right)^n",
      caption:"n = "+i+" · total = "+r,
      guide:"Independent packs contain one, three or four cards. Locate the first positive coefficient and the next one. Check values gives the full list.",
      hint:"The minimum uses one card in every pack. To gain exactly two more cards, just one pack must supply three instead of one.",
      report:"Minimum = "+i+". P(S = "+(i+1)+") = 0. P(S = "+r+") = "+fmt(a[r])+".",...coefficientPlot(a,[r])};
  }
  if(model==="fsPgfRoutes"){
    const z=repeat([.5,.25,.25],4),terms:string[]=[];
    for(let two=0;two<=4;two++){
      const one=i-2*two,zero=4-two-one;
      if(one<0||zero<0)continue;
      const ways=choose(4,two)*choose(4-two,one);
      terms.push("("+one+", "+two+") gives "+ways*2**zero+"/256");
    }
    const selected=j?z.map((_,k)=>k).slice(0,i+1):[i];
    return {title:"Several ways to reach a total",formula:"G_S(t)=\\left(\\frac{2+t+t^2}{4}\\right)^4",
      caption:"Select S "+(j?"≤ ":"= ")+i,
      guide:"Four independent draws each score zero, one or two. For the exact target each pair in Check values counts the ones first and the twos second. The other draws are zeros.",
      hint:"Choose positions for the twos, then positions for the ones among the remaining draws. Each zero has weight two.",
      report:terms.join(". ")+". Selected = "+fmt(pgfTotal(selected.map(k=>z[k])))+".",...coefficientPlot(z,selected)};
  }
  if(model==="fsPgfRepeatWait"){
    const n=3+j,k=n+i,a=Array.from({length:13},(_,r)=>r<n?0:choose(r-1,n-1)/2**r);
    return {title:"Final trial fixed as a success",formula:"G_S(t)=\\left(\\frac{t}{2-t}\\right)^n",
      caption:"Successes = "+n+" · trials = "+k,
      guide:"Independent trials each succeed with probability one half. Count trials through success number n. The chart stops at twelve, but longer waits remain possible.",
      hint:"To finish on trial k, place exactly n − 1 successes among the first k − 1 trials. The last success has no choice of position.",
      report:"Arrangements = "+choose(k-1,n-1)+". P(S = "+k+") = "+fmt(a[k])+". Beyond 12 = "+fmt(1-pgfTotal(a))+".",...coefficientPlot(a,[k])};
  }
  if(model==="fsPgfRepeatSpread"){
    const a=j?Array.from({length:i+1},(_,h)=>h===0 ? .6 : h===i ? .4 : 0):binomialCells(i,.4);
    return {title:"Same expectation, different spread",formula:j?"G(t)=0.6+0.4t^n":"G(t)=(0.6+0.4t)^n",
      caption:"n = "+i+" · "+(j?"scaled reading":"independent"),
      guide:"A binary reading equals one with probability 0.4. Both selected bars are extreme counts. Compare their probabilities when one reading is reused.",
      hint:"For independent draws add variances. For a single reading multiplied by n, the deviation from its mean is also multiplied by n.",
      report:"Mean = "+fmt(.4*i)+". Variance = "+fmt(.24*i*(j?i:1))+". P(S = 0) = "+fmt(a[0])+".",...coefficientPlot(a,[0,i])};
  }
  const a=i/10,b=(1-a)*(j ? .75 : .5),c=1-a-b,z=repeat([a,b,c],3);
  return {title:"Reconstruct the three weights",formula:"G_S(t)=(a+bt+ct^2)^3",
    caption:"a = "+a+" · b = "+fmt(b),
    guide:"Three independent copies take values zero, one and two. Use the highlighted total probabilities at zero and one to work backwards to the individual probabilities.",
    hint:"Take the cube root of the constant. Exactly one of the three observations must give one for a total of one. Find the last probability by subtraction.",
    report:"P(S = 0) = "+fmt(z[0])+". P(S = 1) = "+fmt(z[1])+". c = "+fmt(c)+".",...coefficientPlot(z,[0,1])};
}
function lab(key:FSPgfCopiesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>copiesTrial(key,v).report};
}
export const fsPgfCopiesLabs:Record<FSPgfCopiesModel,Activity>={
  fsPgfFirstTotals:lab("fsPgfFirstTotals","Track the earliest possible sums",[["packs",1,6,1],["Select the next attainable total",0,1,1],["View",0,2,1]],[
    "Raise the number of observations.","Locate the minimum and the first gap.","Count how many observations can provide the first increase."
  ]),
  fsPgfRoutes:lab("fsPgfRoutes","Group routes to a target",[["target",0,8,1],["Include lower totals",0,1,1],["View",0,2,1]],[
    "Choose the total for four observations.","Group routes by the numbers of ones and twos.","Compare the point and cumulative probabilities."
  ]),
  fsPgfRepeatWait:lab("fsPgfRepeatWait","Reach a fixed number of successes",[["extra trials",0,8,1],["Require four successes",0,1,1],["View",0,2,1]],[
    "Set the number of successes.","Keep the final trial successful.","Count possible positions for earlier successes."
  ]),
  fsPgfRepeatSpread:lab("fsPgfRepeatSpread","Compare spread under repetition",[["readings",1,8,1],["Use one reading multiplied by n",0,1,1],["View",0,2,1]],[
    "Change the number of recordings.","Switch between independent readings and one scaled reading.","Check which moment remains unchanged."
  ]),
  fsPgfFirstTwo:lab("fsPgfFirstTwo","Recover a single observation",[["tenths at zero",2,8,1],["Give three quarters of the remaining mass to one",0,1,1],["View",0,2,1]],[
    "Inspect the first two bars of the total.","Take a cube root to find the probability of zero.","Use the linear coefficient and check the recovered weights."
  ])
};
export const isFSPgfCopiesModel=(key:string):key is FSPgfCopiesModel=>Object.hasOwn(fsPgfCopiesLabs,key);
