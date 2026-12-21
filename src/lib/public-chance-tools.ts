import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type ChanceModel="chScale"|"chTally"|"chPool"|"chRun";
const percent:Limit=["Chance (%)",0,100,1];
const count=(name:string):Limit=>[name,0,200,1];
export const hitsText=(n:number)=>n+(n===1?" hit":" hits");
export const trialsText=(n:number)=>n+(n===1?" trial":" trials");
export const rate=(hits:number,total:number)=>total?value(hits,total):"No trials";
export function pooled([a,x,b,y]:number[]){
  const first=a+x,second=b+y,hits=a+b,total=first+second;
  return {first,second,hits,total,estimate:rate(hits,total)};
}

// A given run number fixes the sequence. Extending a run keeps every earlier draw.
export function simulate([chance,n,run]:number[]){
  let state=run;
  function next(){
    state=(Math.imul(1664525,state)+1013904223)>>>0;
    return state/4294967296;
  }
  for(let i=0;i<8;i++)next();
  let hits=0;
  const totals=Array.from({length:n},()=>{
    if(next()*100<chance)hits++;
    return hits;
  });
  return {totals,hits,expected:n*chance/100};
}
export const chanceLabs:Record<ChanceModel,Activity>={
  chScale:{title:"Place a chance",fields:[percent,["Compare (%)",0,100,1]],
    guide:["Estimate the position before moving the circle.","Compare the circle with the diamond. Can you get them to coincide?","Try two positions the same distance from an even chance."],
    result:([a,b])=>"Circle "+value(a,100)+" · diamond "+value(b,100)+" · "+(a===b?"equally likely.":(a>b?"circle":"diamond")+" is more likely.")},
  chTally:{title:"Record a trial",fields:[count("Hits"),count("Misses")],
    guide:["Choose one outcome as a hit.","Tap Hit or Miss after each trial. Compare with your written tally.","Why is the number of hits alone insufficient? What if there are no trials?"],
    result:([h,m])=>h+m?hitsText(h)+" in "+trialsText(h+m)+" · relative frequency = "+rate(h,h+m)+".":"No estimate is possible before the first trial."},
  chPool:{title:"Pool the evidence",fields:[count("A hits"),count("A misses"),count("B hits"),count("B misses")],
    guide:["Predict which group has more influence.","The bar lengths show the group sizes. Add hits, then add all trials.","Try equal group sizes. When would a simple mean give the same estimate?"],
    result:v=>{
      const {first,second,hits,total,estimate}=pooled(v);
      return total?"A · "+rate(v[0],first)+" · B · "+rate(v[2],second)+" · pooled "+hits+" out of "+total+" = "+estimate+".":"Record a trial in at least one group.";
    }},
  chRun:{title:"Test a prediction",fields:[percent,["Trials",1,500,1],["Run",1,100,1]],
    guide:["Predict the expected hits before drawing a sample.","Extend the run or choose a new run with the same probability. Each run number replays its own simulated sample.","Does the observed share always move closer to the target when you add a trial?"],
    result:v=>{
      const {hits,expected}=simulate(v);
      return "Expected "+expected+" · observed "+hits+" · observed share "+rate(hits,v[1])+".";
    }}
};
export const isChanceModel=(m:string):m is ChanceModel=>Object.hasOwn(chanceLabs,m);
