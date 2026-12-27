import type {Activity} from "./public-activities";
import {normalCdf} from "./s1-normal-model";

export type S1BinomialNormalModel="s1CountGate"|"s1UpperStep"|"s1LowerStep"|"s1CountBand"|"s1CountMass";
const cases=[[16,50],[36,50],[64,50],[100,50],[100,20],[100,80],[50,40],[25,40],[80,25]];
// Build the masses by adding one Bernoulli trial at a time, including the two end bars.
function distribution(n:number,p:number){
  const bars=[1];
  for(let trial=1;trial<=n;trial++){
    bars.push(0);
    for(let i=trial;i>=0;i--)bars[i]=bars[i]*(1-p)+(bars[i-1]??0)*p;
  }
  return bars;
}
const area=(z:number)=>z===Infinity?1:z===-Infinity?0:normalCdf(z);

export function countTrial(model:S1BinomialNormalModel,values:number[]){
  const [step,index,mode]=values,view=values.at(-1)!;
  const gate=model==="s1CountGate",upper=model==="s1UpperStep",lower=model==="s1LowerStep";
  const band=model==="s1CountBand",mass=model==="s1CountMass",point=mass&&mode===1;
  const [n,percent]=gate?[step,index*10]:cases[index-1];
  const p=percent/100,mean=n*percent/100,other=n*(100-percent)/100;
  const variance=n*percent*(100-percent)/10000,sd=Math.sqrt(variance);
  const suitable=mean>5&&other>5;
  const k=gate?Math.floor(mean):mean+step;
  const second=band?mean+mode:k;
  const first=gate||lower?-Infinity:upper?k+mode:Math.min(k,second);
  const last=upper?Infinity:lower?k-mode:Math.max(k,second);
  const low=point?k:first-.5,high=point?k:last+.5;
  const from=(low-mean)/sd,to=(high-mean)/sd;
  const bars=distribution(n,p),chosen=bars.map((_,i)=>i>=first&&i<=last);
  const exact=bars.reduce((s,v,i)=>chosen[i]?s+v:s,0),approx=area(to)-area(from);
  const event=upper?"X "+(mode?"> ":"≥ ")+k:gate||lower?"X "+(lower&&mode?"< ":"≤ ")+k:
    first===last?"X = "+k:first+" ≤ X ≤ "+last;
  const region=point?"Y = "+k:low===-Infinity?"Y < "+high:high===Infinity?"Y > "+low:low+" < Y < "+high;
  const title=gate?"n = "+n+" · p = "+p:event;
  const caption=gate?"Expected counts · "+mean+" and "+other:region;
  const report=gate?"np = "+mean+". nq = "+other+". "+(suitable?"Both exceed 5.":"Use the binomial."):
    region+". Exact ≈ "+exact.toFixed(4)+". "+(point?"Point area = 0.":"Normal ≈ "+approx.toFixed(4)+".");
  const hint={
    s1CountGate:"Check both expected counts. A value of exactly 5 fails the test. The overlay is for comparison even when the approximation is unsuitable.",
    s1UpperStep:"Locate the first included bar. Start the shaded normal area half a unit below its centre.",
    s1LowerStep:"Locate the last included bar. Finish the shaded normal area half a unit above its centre.",
    s1CountBand:"Read the first and last included bars. Extend outwards by half a unit at each end, even when the two bars coincide.",
    s1CountMass:"A vertical line has zero area. A count has a bar of width one, so use the area between its two edges."
  }[model];
  return {gate,upper,lower,band,mass,point,n,p,mean,other,variance,sd,suitable,k,second,first,last,low,high,from,to,bars,chosen,
    exact,approx,event,region,title,caption,report,hint,step,index,mode,view,count:cases.length};
}

function lab(model:S1BinomialNormalModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>countTrial(model,v).report};
}
const controls:Activity["fields"]=[["Count minus mean",-6,6,1],["Distribution",1,cases.length,1]];
export const s1BinomialNormalLabs:Record<S1BinomialNormalModel,Activity>={
  s1CountGate:lab("s1CountGate","Test both expected counts",[["Trials",10,55,1],["Probability in tenths",1,9,1]],[
    "Set p to 0.2 and move to 25 trials.","Compare 24, 25 and 26 trials. Then reflect p to 0.8.","Explain why the smaller expected count controls the decision."
  ]),
  s1UpperStep:lab("s1UpperStep","Start a right tail",[...controls,["Exclude k",0,1,1]],[
    "Choose the integer at the cut.","Keep k fixed and switch its inclusion.","Explain why the curve boundary moves by a whole unit."
  ]),
  s1LowerStep:lab("s1LowerStep","End a left tail",[...controls,["Exclude k",0,1,1]],[
    "Find the last included count.","Check its right edge against the shaded area.","Explain how fewer than differs from at most."
  ]),
  s1CountBand:lab("s1CountBand","Cover a row of bars",[...controls,["Other count minus mean",-6,6,1]],[
    "Choose two included counts.","Drag one past the other. Compare exact and approximate areas.","Explain why the covered width equals the number of included integers."
  ]),
  s1CountMass:lab("s1CountMass","One count or one point?",[...controls,["Point only",0,1,1]],[
    "Pick one binomial bar.","Compare a point on the curve with the strip covering the bar.","Explain how an interval represents one count."
  ])
};
export const isS1BinomialNormalModel=(key:string):key is S1BinomialNormalModel=>Object.hasOwn(s1BinomialNormalLabs,key);
