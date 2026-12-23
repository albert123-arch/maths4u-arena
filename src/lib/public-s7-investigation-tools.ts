import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export const kinds=["Categorical","Discrete","Continuous"];
export const surveyCards:[string,number,string][]=[
  ["Device used",1,"Tablet, laptop or another label"],
  ["Clips opened",2,"A whole number of clips"],
  ["Time watching",3,"A duration between two times"],
  ["Screen width",3,"A measured distance"],
  ["Room code",1,"A name even if it uses digits"],
  ["Pauses in a clip",2,"Only whole pauses can be counted"],
  ["Type of film",1,"A label such as comedy"],
  ["Distance to screen",3,"A length measured from a fixed point"],
  ["Days used in a week",2,"A count from zero to seven"],
  ["Preferred language",1,"A label for a language"],
  ["Whole points scored",2,"A total in steps of one"],
  ["Speed of a cart",3,"A measurement of motion"]
];

export const readTenths=(n:number)=>(n/10).toFixed(1);
export function boundaryTest([cut,left,right,value]:number[]){
  const first=value<cut||value===cut&&left===1;
  const second=value>cut||value===cut&&right===1;
  return {first,second,valid:left+right===1};
}
export const pilotRolls=[5,8,6,7,4,7,9,5,10,7,8,4,6,7,11,3,8,5,9,7];
export function rollData([limit,k,strict]:number[]){
  const data=pilotRolls.slice(0,limit);
  return {data,freq:Array.from({length:11},(_,i)=>data.filter(x=>x===i+2).length),
    count:data.filter(x=>strict?x>k:x>=k).length};
}
export function estimateErrors([actual,...guesses]:number[]){
  const errors=guesses.map(n=>Math.abs(n-actual));
  return {errors,total:errors.reduce((sum,n)=>sum+n,0)};
}
export type InvestigationModel="s7FieldCards"|"s7Sensors"|"s7TimeClasses"|"s7EstimateTrial"|"s7RollLog";
export const investigationLabs:Record<InvestigationModel,Activity>={
  s7FieldCards:{title:"Sort the recording cards",
    fields:[["Card",1,surveyCards.length,1],["Your group",1,3,1]],
    guide:["Decide whether one response is a name, a count or a measurement.","Choose a group, check the card and move on. Try to make three piles on paper and explain every decision.","Why might a number be a label? Does rounding change the quantity itself?"],
    result:([i,k])=>{const [,answer,why]=surveyCards[i-1];return (k===answer?"Correct · ":"Reconsider · ")+kinds[answer-1]+" · "+why;}},
  s7Sensors:{title:"Compare two readings",
    fields:[["A in tenths",0,200,1],["B in tenths",0,200,1],["Speed (0) or time (1)",0,1,1],["Delay B by one tick",0,1,1]],
    guide:["Read the scale in tenths. Use matching units and decide which two measurements you want to compare.","Move either reading. Try delaying B by one tick on the timeline without changing the readings.","Would measurements from different moments tell you how well two sensors agree at the same moment?"],
    result:([a,b,time,delay])=>"Gap "+readTenths(Math.abs(a-b))+(time?" s":" m/s")+(delay?" · different moments":" · same moment")},
  s7TimeClasses:{title:"Check a boundary in minutes",
    fields:[["Boundary",5,55,1],["Include boundary on left",0,1,1],["Include boundary on right",0,1,1],["Test minutes",0,60,1]],
    guide:["The trial allows any duration from zero to sixty minutes. Read the two groups before recording a value.","Place the marker at the boundary. Change which group includes it. Then try a value on either side.","Does every possible answer enter exactly one group? Use a specific example to support your answer."],
    result:v=>{
      const {first,second,valid}=boundaryTest(v);
      return (first&&second?"Two groups":first?"First group":second?"Second group":"No group")+" · "+(valid?"valid split":"repair the boundary");
    }},
  s7EstimateTrial:{title:"Compare estimates with a count",
    fields:["Count","Estimate A","Estimate B","Estimate C","Estimate D"].map((x):Limit=>[x,0,80,1]),
    guide:["Estimate the number of objects before counting. The same total is used to check four guesses.","Move an estimate across the true count and compare the distances. Find a pair that is equally close.","Why could adding signed differences hide the size of two mistakes?"],
    result:v=>{const {total}=estimateErrors(v);return "Total absolute error "+total+" · mean distance "+total/4;}},
  s7RollLog:{title:"Build a table from trial totals",
    fields:[["Trials shown",1,pilotRolls.length,1],["Target total",2,12,1],["At least (0) or more than (1)",0,1,1],["Show bars",0,1,1]],
    guide:["These are recorded totals for two dice. Predict a common score before looking at the last ten trials.","Reveal the results in order and tally them. Change the target. Compare at least with more than.","How could a second sample produce a different most frequent total?"],
    result:v=>{const {count}=rollData(v);return count+" of "+v[0]+" totals "+(v[2]?"greater than ":"at least ")+v[1];}}
};
export const isInvestigationModel=(m:string):m is InvestigationModel=>Object.hasOwn(investigationLabs,m);
