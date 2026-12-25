import type {Activity} from "./public-activities";
import {shareText8 as ratio} from "./public-s8-sharing-in-a-ratio-tools";

export type ExperimentalProb8Model="s8Observed"|"s8TraceTrial"|"s8CombineRuns"|"s8ConstantDigits";
export function observed8([success,other,marks,plain]:number[]){
  const n=success+other,d=marks+plain;
  return {n,d,observed:success/n,theory:marks/d,gap:ratio(Math.abs(success*d-marks*n),n*d)};
}
export function poolRuns8([a,b,c,d]:number[]){
  return {hits:a+c,total:a+b+c+d,first:a/(a+b),second:c/(c+d),combined:(a+c)/(a+b+c+d)};
}
export const events8=["Heads","A six","First of four sectors","Even product of three dice"];
export const targets8=[.5,1/6,.25,7/8];
// Keep a run reproducible when the pupil changes only its length.
export function trialRun8([event,n,run]:number[]){
  let state=run*104729;
  const next=(faces:number)=>1+Math.floor(((state=state*48271%2147483647)-1)/2147483646*faces);
  const hits:number[]=[];
  let count=0;
  for(let i=0;i<n;i++){
    const values=event===3?[next(6),next(6),next(6)]:[next([2,6,4][event])];
    const ok=event===3?values[0]*values[1]*values[2]%2===0:values[0]===(event===1?6:1);
    if(ok)count++;
    hits.push(count);
  }
  return {hits,count,theory:targets8[event]};
}
export const piDigits8="141592653589793238462643383279502884197169399375105820974944";
export function digitCounts8(n:number){
  const totals=Array<number>(10).fill(0);
  for(const d of piDigits8.slice(0,n))totals[Number(d)]++;
  return totals;
}
const numberOf=(s:string):[string,number,number,number]=>[s,1,1000,1];
export const experimentalProb8Labs:Record<ExperimentalProb8Model,Activity>={
  s8Observed:{
    title:"Compare the record with a model",
    fields:[numberOf("Recorded hits"),numberOf("Recorded misses"),["Favourable cases",1,20,1],["Other cases",1,20,1]],
    guide:["Count hits and misses separately. The second bar represents equally likely cases in a model.",
      "Move a recorded count. Then move a model count. Watch which endpoint changes.",
      "Scale both recorded counts by the same factor. Explain why the fraction stays fixed while the amount of evidence changes."],
    result:v=>{const {n,d,gap}=observed8(v);return "Record "+ratio(v[0],n)+" · model "+ratio(v[2],d)+" · gap "+gap}
  },
  s8TraceTrial:{
    title:"Run a repeatable simulation",
    fields:[["Experiment",0,3,1],["Number of trials",1,1000,1],["Run number",1,100,1]],
    guide:["Choose a fair coin, a fair die, a four-sector wheel or three fair dice with independent rolls. Predict the chance of the named event.",
      "Extend the same run to see how the running proportion changes. A fresh run gives a different reproducible sequence.",
      "Compare the final proportions of several short runs and several long runs. Is every extra trial guaranteed to narrow the gap?"],
    result:v=>{const {count}=trialRun8(v);return count+" hits in "+v[1]+" · observed "+ratio(count,v[1])+" · model "+["1/2","1/6","1/4","7/8"][v[0]]}
  },
  s8CombineRuns:{
    title:"Pool two sets of trials",
    fields:[numberOf("A hits"),numberOf("A misses"),numberOf("B hits"),numberOf("B misses")],
    guide:["Use two samples from the same experiment. Predict which sample has more influence on the combined rate.",
      "Read each hit count as a part of its own sample. Compare the new endpoint with the midpoint of the two endpoints.",
      "Make both samples the same size, then grow just one. When does a simple mean work?"],
    result:v=>{const {hits,total}=poolRuns8(v);return "Combined "+hits+" of "+total+" · fraction "+ratio(hits,total)}
  },
  s8ConstantDigits:{
    title:"Inspect a prefix of π",
    fields:[["Digits after the decimal point",1,60,1],["Focus digit",0,9,1]],
    guide:["Only digits after the decimal point count. Predict the height for each digit if the ten frequencies were exactly equal.",
      "Increase the number of places and track one digit. The dashed line shows one tenth of the number of places.",
      "Compare two prefix lengths. A finite prefix can challenge a claim about that prefix. What can it tell you about all later digits?"],
    result:([n,d])=>{const k=digitCounts8(n)[d];return d+" occurs "+k+" times · fraction "+ratio(k,n)+" · equal share "+n/10}
  }
};
export const isExperimentalProb8Model=(m:string):m is ExperimentalProb8Model=>Object.hasOwn(experimentalProb8Labs,m);
