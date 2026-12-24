import type {Activity} from "./public-activities";

export type ContextFunctions8Model="s8RoadPair"|"s8RateTrace"|"s8CompleteUnits"|"s8DrainRule"|"s8StepBorder"|"s8ThroughOne";
export const readRate=([m,c,x]:number[])=>({fixed:c,variable:m*x,total:c+m*x});
export function completeUnits([setup,rate,time]:number[]){
  const work=Math.max(0,time-setup),n=Math.floor(work/rate);
  return {work,n,next:setup+(n+1)*rate,spare:work-n*rate};
}
export function drainRule([volume,rate,time]:number[]){
  const empty=volume/rate,raw=volume-time*rate;
  return {empty,raw,actual:Math.max(0,raw)};
}
export function stepBorder([x,p,q]:number[]){
  const w=2*x+p,h=x+q;
  return {w,h,edges:[w,h-x,x,x,w-x,h],perimeter:2*(w+h)};
}
export function throughOne([x,y,m,u]:number[]){
  const c=y-m*x;
  return {c,at:u*m+c};
}
export const contextFunctions8Labs:Record<ContextFunctions8Model,Activity>={
  s8RoadPair:{
    title:"Where are the two travellers?",
    fields:[["Speed A (km/h)",0,20,1],["Start A (km)",0,20,1],["Speed B (km/h)",0,20,1],["Start B (km)",0,20,1],["Hours since departure",0,10,.5]],
    guide:["Both leave at the same time and travel along the same road in the same direction. Predict which one will be ahead.",
      "Move the time marker and compare the two readings. Locate a crossing by narrowing the gap.",
      "Which part of each graph records the starting position? Set equal speeds and compare two different starting positions."],
    result:([m,c,n,d,t])=>"A "+(m*t+c)+" km · B "+(n*t+d)+" km · separation "+Math.abs(m*t+c-n*t-d)+" km"
  },
  s8RateTrace:{
    title:"Trace a rate and a starting value",
    fields:[["Rate per unit",0,30,1],["Fixed amount",0,150,1],["Input x",0,60,.5],["Whole inputs only",0,1,1],["Show guides",0,1,1]],
    guide:["Set a starting value and rate. Predict the output at zero and at your chosen input.",
      "Switch between a line and separate points. Move the input by one. Look for the same increase in the graph and in the calculation.",
      "Which parts of your story can be divided into fractions? Explain when it is reasonable to connect the points."],
    result:v=>{const {fixed,variable,total}=readRate(v);return v[3]&&!Number.isInteger(v[2])?"Choose a whole input for this story":"Fixed "+fixed+" · variable "+variable+" · point ("+v[2]+", "+total+")"}
  },
  s8CompleteUnits:{
    title:"How many whole items are finished?",
    fields:[["Setup minutes",0,30,1],["Minutes per item",1,20,1],["Elapsed minutes",0,180,1]],
    guide:["Predict when the first item will be finished. Mark the end of setup on the time bar.",
      "Increase elapsed time until another item is completed. The next item can be in progress without counting as finished.",
      "Explain how to use division to find the number of complete items. What happens if the available time is shorter than the setup?"],
    result:v=>{const {n,work,next}=completeUnits(v);return "Work time "+work+" min · finished "+n+" · next completion "+next+" min"}
  },
  s8DrainRule:{
    title:"When must the rule stop?",
    fields:[["Initial water (L)",1,360,1],["Litres per minute",1,30,1],["Minutes",0,60,.5],["Extend the rule past empty",0,1,1]],
    guide:["Predict the time when all the water will be gone. Compare that time with the horizontal axis.",
      "Trace a time before and after the tank empties. Extend the dashed line to see where the algebra would take you.",
      "Explain why a model for water in the tank must stop at zero even when its equation gives a negative output."],
    result:v=>{const {empty,raw,actual}=drainRule(v);return "Empty at "+(empty===Number(empty.toFixed(3))?"":"≈ ")+Number(empty.toFixed(3))+" min · water "+actual+" L"+(v[3]?" · formula "+raw+" L":"")}
  },
  s8StepBorder:{
    title:"Move a corner without changing the border",
    fields:[["Square cut x",1,16,1],["Extra width p",1,12,1],["Extra height q",1,12,1],["Restore corner",0,1,1]],
    guide:["The full rectangle is 2x + p wide and x + q tall. Predict the effect of removing a square of side x at the top right.",
      "Compare the two edges removed with the two new edges in the notch. Restore the corner to check.",
      "Trace the outline in both cases. Find a rule in x for fixed p and q and test it for a different cut size."],
    result:v=>{const {w,h,perimeter}=stepBorder(v);return "Width "+w+" · height "+h+" · perimeter "+perimeter}
  },
  s8ThroughOne:{
    title:"Many lines through a fixed point",
    fields:[["Known x",-5,5,1],["Known y",-5,5,1],["Rate",-5,5,1],["Test x",-5,5,1]],
    guide:["Keep the marked point fixed. Choose a rate and predict the starting value needed to reach it.",
      "Change the rate. Compare what happens to the output at the known input and the test input.",
      "Choose a second point with a different input. How many straight lines can now fit both?"],
    result:v=>{const {c,at}=throughOne(v);return "Starting value "+c+" · output at "+v[3]+" is "+at}
  }
};
export const isContextFunctions8Model=(m:string):m is ContextFunctions8Model=>Object.hasOwn(contextFunctions8Labs,m);
