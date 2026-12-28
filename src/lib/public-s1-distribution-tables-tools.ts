import type {Activity} from "./public-activities";
import {probabilityLabel} from "./public-s1-sample-spaces-tools";

export type S1DistributionTablesModel="s1MassGroups"|"s1CheckMass"|"s1MeanBalance"|"s1MomentCards"|"s1TwoUnknowns";
export const ratioText=(n:number,d:number)=>(n<0?"−":"")+probabilityLabel(Math.abs(n),d).replace(/\/1$/,"");
const sum=(v:number[])=>v.reduce((x,y)=>x+y,0);
export function discreteMoments(values:number[],weights:number[]){
  const total=sum(weights),first=sum(values.map((x,i)=>x*weights[i])),second=sum(values.map((x,i)=>x*x*weights[i]));
  const spread=total*second-first**2;
  return {total,first,second,spread,mean:ratioText(first,total),square:ratioText(second,total),variance:ratioText(spread,total*total)};
}
const cards=[[1,2,1],[2,0,2],[0,2,2],[2,2,0],[1,1,2]];
export function distributionTablesTrial(model:S1DistributionTablesModel,[step,k,c,view]:number[]){
  const groups=model==="s1MassGroups",verify=model==="s1CheckMass",balance=model==="s1MeanBalance",
    match=model==="s1MomentCards",recover=model==="s1TwoUnknowns";
  const tickets=[[-2,-2,0,1,1,1,3,4],[-1,0,0,0,2,2,4,4],[-2,-1,-1,1,2,3,3,4]][groups?k:0];
  const labels=Array.from(new Set(tickets)),freq=labels.map(x=>tickets.filter(v=>v===x).length);
  const accepts=(x:number)=>[x<=step,x===step,x>=step][groups?c:0];
  const kept=tickets.filter(accepts).length,event="X "+["≤","=","≥"][groups?c:0]+" "+step;
  const candidate=verify?[k,step,c===0?10-k-step:2*c]:[2,3,5],mass=sum(candidate);
  const bounds=candidate.every(x=>x>=0&&x<=10),valid=mass===10&&bounds;
  const unit=match?c:1,offset=balance?c:0;
  const values=groups?labels:verify?[-1,0,2]:balance?[-2+offset,1+offset,4+offset]:match?[-unit,0,unit]:[0,2,5];
  const weights=groups?freq:verify?candidate:balance?[step,10-step-k,k]:match?cards[k]:[step,k,10-k-step];
  const denominator=groups?8:match?4:10;
  const m=discreteMoments(values,weights);
  const card=match?[2,4,0,3,1][step]:0;
  const proposed=discreteMoments(values.slice(0,3),cards[card]);
  const correct=match&&m.first===proposed.first&&m.spread===proposed.spread;
  const target=recover?[10,16,21,26,31,42][c]:10;
  const low=recover?50-3*k-target:0,high=recover?target-2*k:0;
  const feasible=low>=0&&high>=0;
  const title=groups?"Collect repeated scores":verify?"Test a probability table":balance?"Balance a weighted mean":
    match?"Match a table to a card":"Recover two probabilities";
  const caption=groups?event:verify?"Middle entry · "+ratioText(step,10):balance?"Left weight · "+ratioText(step,10):
    match?"Card · "+(step+1):"Trial P(X = 0) · "+ratioText(step,10);
  const report=groups?event+". Count "+kept+" of 8. Probability "+ratioText(kept,8)+".":
    verify?"Sum "+ratioText(mass,10)+". "+(valid?"Valid.":!bounds?"Invalid entry.":"Wrong total."):
    balance?"Mean "+m.mean+". Second moment "+m.square+". Variance "+m.variance+".":
    match?(correct?"Match. ":"Try again. ")+"Mean "+m.mean+". Variance "+m.variance+".":
    "Mean "+m.mean+". Target "+ratioText(target,10)+". "+(feasible?"Required end probabilities "+ratioText(low,50)+" and "+ratioText(high,50)+".":"No valid table.");
  const formula=groups?"P("+event.replace("≤","\\le").replace("≥","\\ge")+")=\\frac{"+kept+"}{8}":
    verify?"\\sum p(x)=\\frac{"+mass+"}{10}":balance?"E(X)=\\frac{"+m.first+"}{10}":
    match?"\\operatorname{Var}(X)=\\frac{"+m.second+"}{4}-\\left(\\frac{"+m.first+"}{4}\\right)^2":
    "2\\times\\frac{"+k+"}{10}+5P(X=5)=\\frac{"+target+"}{10}";
  const hint=groups?"All eight tickets are equally likely. Combine tickets showing the same score before adding the selected probabilities.":
    verify?"Test every entry as well as the sum. A negative score is allowed. A negative probability cannot describe a distribution.":
    balance?"Each block has weight one tenth. The marker shows the balance point. Move all scores together and check what happens to the spread.":
    match?"Weight the values for the mean and their squares for the second moment. Subtract the square of the mean to check the variance. Two cards can share a mean.":
    "The middle probability is fixed. The zero score contributes nothing to the mean. Find the high probability first and then use the remaining mass. An exact answer can lie between rail marks.";
  return {groups,verify,balance,match,recover,step,k,c,view,tickets,labels,freq,accepts,kept,event,candidate,mass,bounds,valid,
    unit,offset,values,weights,denominator,m,card,proposed,correct,target,low,high,feasible,title,caption,report,formula,hint};
}
function lab(title:string,model:S1DistributionTablesModel,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>distributionTablesTrial(model,v).report};
}
export const s1DistributionTablesLabs:Record<S1DistributionTablesModel,Activity>={
  s1MassGroups:lab("Group equal ticket scores","s1MassGroups",[["Threshold",-2,4,1],["Ticket pack",0,2,1],["Comparison",0,2,1]],[
    "List distinct scores and group matching tickets.","Move the threshold across a missing value.","Choose equality and compare a single score with a range."
  ]),
  s1CheckMass:lab("Test both validity conditions","s1CheckMass",[["Middle tenths",-2,10,1],["First tenths",1,6,1],["Final rule",0,3,1]],[
    "Let the last entry absorb the remainder.","Increase the middle entry until the sum works but a cell fails.","Fix the final entry and find a valid middle entry."
  ]),
  s1MeanBalance:lab("Move the balance point","s1MeanBalance",[["Left tenths",0,5,1],["Right tenths",0,5,1],["Shift",-1,2,1]],[
    "Balance the two outer weights.","Move mass away from the centre.","Shift all three values without changing the weights."
  ]),
  s1MomentCards:lab("Match a mean and a variance","s1MomentCards",[["Card index",0,4,1],["Table index",0,4,1],["Score unit",1,3,1]],[
    "Read the probability table and calculate both moments.","Select a matching card before checking.","Change the score unit and find which measure scales quadratically."
  ]),
  s1TwoUnknowns:lab("Recover the two ends","s1TwoUnknowns",[["Zero tenths",0,7,1],["Middle tenths",1,3,1],["Mean target",0,5,1]],[
    "Hold the middle probability fixed.","Trade mass between the two ends to approach the target mean.","Solve for the exact probabilities and test whether both are possible."
  ])
};
export const isS1DistributionTablesModel=(key:string):key is S1DistributionTablesModel=>Object.hasOwn(s1DistributionTablesLabs,key);
