import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {quarters} from "./public-quartiles-tools";

export type BoxplotsModel="bpProbe"|"bpBuild"|"bpTwin"|"bpPair"|"bpStandard";
export const readings=[
  {label:"Waiting time (min)",start:0,step:1,box:[3,8,11,18,26]},
  {label:"Length (mm)",start:50,step:0.5,box:[51,54,57.5,60,64]},
  {label:"Temperature (°C)",start:-15,step:1,box:[-12,-6,-1,4,11]}
];
export const batches=[[3,5,7,9,13,14,18,25],[6,8,8,10,10,12,15,17,18,24],[2,2,2,2,6,6,7,7,9,9,9,9]];
export const twins=[[1,2,5,6,8,12,13,16,18,24],[1,4,5,5,9,11,15,16,23,24]];
export const paired=[
  {label:"Journey time (min)",a:[3,9,12,15,27],b:[6,10,14,18,22]},
  {label:"Quiz score (points)",a:[6,12,18,24,30],b:[10,14,18,22,26]},
  {label:"Repair time (h)",a:[2,4,7,9,24],b:[5,6,8,9,13]}
];
export const trials=[[2,3,5,6,8,10,12,15,16,19],[2,4,5,7,7,11,11,15,18,19]];
export function five(xs:number[]){
  const {data,q1,q2,q3}=quarters(xs);
  return [data[0],q1,q2,q3,data[data.length-1]];
}
const describe=(v:number[])=>v.join(", ")+" · IQR "+(v[3]-v[1])+" · range "+(v[4]-v[0]);
const flag=(label:string):Limit=>[label,0,1,1];
export const boxplotsLabs:Record<BoxplotsModel,Activity>={
  bpProbe:{
    title:"Read along a ruler",fields:[["Plot",1,3,1],["Tick",0,30,1],flag("Guides")],
    guide:["Move the ruler to a cap, an edge or the median.","Compare the labelled ticks to work out one small division. Turn on the guides to check your reading.","Why does changing the start of the axis leave differences unchanged?"],
    result:([i,t])=>{const {box,start,step}=readings[i-1];return "Ruler "+(start+t*step)+" · "+describe(box);}
  },
  bpBuild:{
    title:"Construct a box in stages",fields:[["Batch",1,3,1],["Stage",0,3,1],flag("Guides")],
    guide:["Use medians of halves for this ordered batch of masses in grams.","Predict each position. Add the median, the box and finally the whiskers. Check against the dots.","Can a whisker have length zero?"],
    result:([i])=>describe(five(batches[i-1]))
  },
  bpTwin:{
    title:"Look behind one box",fields:[flag("Second sample"),flag("Show data")],
    guide:["Predict what stays fixed as you swap samples of ten scores.","Uncover the scores. Compare the third, central and eighth positions before and after a swap.","Could one plot tell you the exact mean or mode?"],
    result:([i])=>describe(five(twins[i]))+" · mean "+twins[i].reduce((s,n)=>s+n,0)/10
  },
  bpPair:{
    title:"Compare on one scale",fields:[["Pair",1,3,1],flag("Guides"),flag("Emphasise boxes")],
    guide:["Compare the median lines first. The lower row is B.","Trace the edges to the same scale. Emphasise the boxes to compare the middle halves, then consider the full spans.","Does the group with the smaller IQR also have the smaller range?"],
    result:([i])=>{const {a,b}=paired[i-1];return "A "+describe(a)+" · B "+describe(b);}
  },
  bpStandard:{
    title:"Test a time limit",fields:[["Limit (min)",0,20,1],flag("Second run"),flag("Show data")],
    guide:["A job meets the target if its time is at most the limit.","Reveal ten job times. Count dots on or to the left of the limit and try the second run.","How can equal quartiles lead to different success rates?"],
    result:([limit,i])=>"Within limit "+trials[i].filter(n=>n<=limit).length+" of 10 · "+describe(five(trials[i]))
  }
};
export const isBoxplotsModel=(m:string):m is BoxplotsModel=>Object.hasOwn(boxplotsLabs,m);
