import type {Activity} from "./public-activities";
import {ratioText as p} from "./public-s1-distribution-tables-tools";

export type S1GeometricModel="s1FirstPath"|"s1WaitingTail"|"s1FreshWait"|"s1RecoverChance"|"s1CappedWait";
const rates=[[1,2],[1,3],[1,4],[2,5],[3,4]];
export function geometricTrial(model:S1GeometricModel,[step,k,c,view]:number[]){
  const path=model==="s1FirstPath",tail=model==="s1WaitingTail",reset=model==="s1FreshWait",
    ratio=model==="s1RecoverChance",cap=model==="s1CappedWait";
  const [a,b]=ratio?[k,5]:rates[k],q=b-a;
  const r=path||tail||cap?step:c,failures=reset?step:0;
  const at=(x:number)=>p(q**(x-1)*a,b**x);
  const beyond=(x:number)=>p(q**x,b**x);
  const by=(x:number)=>p(b**x-q**x,b**x);
  const mean=p(b,a),totalMean=p(b+failures*a,a);
  const x=tail&&c%2?r-1:r;
  const event=tail?"T "+[">","≥","≤","<"][c]+" "+step:"";
  const horizon=cap?r:8,den=b**horizon;
  const row=Array.from({length:horizon},(_,i)=>a*q**i*b**(horizon-i-1));
  const last=q**horizon;
  const capped=row.map((w,i)=>w+(i===horizon-1?last:0));
  const cappedMean=p(capped.reduce((s,w,i)=>s+w*(i+1),0),den);
  const selected=(i:number)=>tail?c<2?i>x:i<=x:path?i===r:false;
  const title=path?"Stop at the first success":tail?"How many failures?":reset?"Restart after known failures":
    ratio?"Find the hidden success chance":"Merge the terminal outcomes";
  const caption=path?"Success on trial · "+r:tail?event:reset?"Known failures · "+step:
    ratio?"Trial p · "+p(step,5):"Attempt limit · "+step;
  const report=path?"T = "+r+". Failures "+(r-1)+". Probability "+at(r)+".":
    tail?event+". Probability "+(c<2?beyond(x):by(x))+". Complement "+(c<2?by(x):beyond(x))+".":
    reset?"Further mean "+mean+". Total mean "+totalMean+". Next "+c+" trials, success by end "+by(c)+".":
    ratio?"Ratio "+p(q,b)+". "+(step===a?"Matches.":"Try again.")+" Mean "+mean+".":
    "Reaching cap "+beyond(r-1)+". Final success "+at(r)+". Mean attempts "+cappedMean+".";
  const fail="\\left(\\frac{"+q+"}{"+b+"}\\right)";
  const formula=path?"P(T="+r+")="+fail+"^{"+(r-1)+"}\\frac{"+a+"}{"+b+"}":
    tail?"P("+event.replace("≥","\\ge ").replace("≤","\\le ")+")="+(c<2?"":"1-")+fail+"^{"+x+"}":
    reset?"E(T\\mid T>"+step+")="+step+"+\\frac{"+b+"}{"+a+"}":
    ratio?"\\frac{P(T="+(r+1)+")}{P(T="+r+")}=1-p":
    "P(N="+r+")=P(T\\ge "+r+")="+fail+"^{"+(r-1)+"}";
  const hint=path?"Each preceding trial must fail. The successful trial is part of T. If a counter records failures only, its value is one less than T.":
    tail?"The final column keeps the whole chance of waiting beyond eight. A strict lower bound needs every trial up to the boundary to fail. An inclusive lower bound needs one fewer failure.":
    reset?"After a known run of failures the next independent trial still has the original success probability. The expected total includes the elapsed trials plus the expected further wait.":
    ratio?"Moving to the next point adds one failure factor. Divide the second probability by the first, subtract from one and compare with the trial value of p.":
    "The last possible number of attempts occurs whether the final attempt succeeds or fails. Merge these two masses before computing the mean number used.";
  return {path,tail,reset,ratio,cap,step,k,c,view,a,b,q,r,failures,at,beyond,by,mean,totalMean,x,event,horizon,den,row,last,capped,cappedMean,
    selected,title,caption,report,formula,hint};
}
function lab(title:string,model:S1GeometricModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>geometricTrial(model,v).report};
}
export const s1GeometricLabs:Record<S1GeometricModel,Activity>={
  s1FirstPath:lab("Follow a stopping path","s1FirstPath",[["Trial",1,8,1],["Chance",0,4,1],["Failures only",0,1,1]],[
    "Set the first successful trial.","Count the failures before it.","Change what the counter records and compare path probabilities."
  ]),
  s1WaitingTail:lab("Move the waiting boundary","s1WaitingTail",[["Boundary",1,7,1],["Chance",0,4,1],["Comparison",0,3,1]],[
    "Compare greater than with at least.","Read the matching run of failures.","Change to a complementary event and include the whole remaining tail."
  ]),
  s1FreshWait:lab("Keep two clocks","s1FreshWait",[["Failures so far",0,5,1],["Chance",0,4,1],["Next trials",1,4,1]],[
    "Enter a known number of unsuccessful trials.","Change the number of future attempts.","Check the expected additional and total trial counts."
  ]),
  s1RecoverChance:lab("Test an unknown p","s1RecoverChance",[["Predicted fifths",1,4,1],["Data set",1,4,1],["First index",1,4,1]],[
    "Read two consecutive point probabilities.","Choose a candidate value of p.","Move the pair one place and test the same candidate."
  ]),
  s1CappedWait:lab("Stop at a deadline","s1CappedWait",[["Attempt limit",1,6,1],["Chance",0,4,1],["Merge",0,1,1]],[
    "Select a maximum number of trials.","Compare reaching the last attempt with a first success on it.","Merge the last outcomes to find the distribution of attempts used."
  ])
};
export const isS1GeometricModel=(key:string):key is S1GeometricModel=>Object.hasOwn(s1GeometricLabs,key);
