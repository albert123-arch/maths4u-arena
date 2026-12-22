import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type ReciprocalModel="hyTrace"|"hyTable"|"hyCompare"|"hyDrive";
export const reading=(v:number)=>Number(v.toFixed(4));
export function reciprocal(a:number,x:number,square=false,shift=0){
  return x===0?null:a/(square?x*x:x)+shift;
}
export function ruleText(a:number,square:boolean,b:number){
  return "y = "+a+(square?" / x²":" / x")+(b===0?"":(b<0?" − ":" + ")+Math.abs(b));
}
export function travel([distance,speed,other]:number[]){
  const hours=distance/speed,alternative=distance/other;
  return {hours,alternative,gap:Math.abs(hours-alternative)};
}
export function branchIntervals(){
  // Never sample the forbidden value or draw an artificial vertical join.
  return [[-8,-0.02],[0.02,8]] as const;
}
const a:Limit=["Numerator a",-24,24,1],x:Limit=["Trace x",-8,8,0.25],b:Limit=["Shift b",-6,6,0.5];
function trace([n,t,k]:number[],square=false){
  const y=reciprocal(n,t,square,k);
  const readingText=y===null?"x = 0 is excluded":"point ("+t+", "+reading(y)+")";
  const lines=n===0?"hole at (0, "+k+")":"asymptotes x = 0 and y = "+k;
  return ruleText(n,square,k)+" · "+readingText+" · "+lines;
}
export const reciprocalLabs:Record<ReciprocalModel,Activity>={
  hyTrace:{
    title:"Trace two separate branches",fields:[a,x,b,["Show asymptotes",0,1,1]],
    guide:["Choose a non-zero numerator. Move the probe towards zero from each side.","Reflect the input, reverse the numerator and move the horizontal asymptote with b. Readings use up to four decimal places.","What changes when the numerator becomes zero? Does that put x = 0 into the domain?"],
    result:v=>trace(v)
  },
  hyTable:{
    title:"From values to a hyperbola",fields:[a,x,b,["Draw branches",0,1,1]],
    guide:["Calculate each entry before choosing a row. The gap at x = 0 matters.","Draw the branches through the dots. Use the trace control to look between rows. Values use up to four decimal places.","Why would a segment joining the nearest two points across the vertical axis be wrong?"],
    result:v=>trace(v)
  },
  hyCompare:{
    title:"Square the denominator",fields:[a,x,["Compare with a / x",0,1,1],["Show table",0,1,1]],
    guide:["The solid graph squares the denominator. The optional dashed graph uses the input itself.","Compare opposite inputs and then double a positive input. Values use up to four decimal places.","Which graph has equal heights for opposite inputs? Which has opposite heights?"],
    result:([n,t])=>trace([n,t,0],true)+(t===0?"":" · a / x = "+reading(n/t))
  },
  hyDrive:{
    title:"Fixed distance, changing speed",fields:[["Distance (km)",30,600,5],["Speed (km/h)",15,120,1],["Other speed (km/h)",15,120,1],["Compare times",0,1,1]],
    guide:["Choose a distance and keep it fixed. Each point gives a positive speed and a journey time.","Show a second speed. Compare the two times in hours. Readings are rounded to at most four decimal places.","Why does a doubling of the speed halve the travelling time? What happens as speed approaches zero?"],
    result:v=>{const p=travel(v);return "Time "+reading(p.hours)+" h · second time "+reading(p.alternative)+" h · gap "+reading(60*p.gap)+" min";}
  }
};
export const isReciprocalModel=(model:string):model is ReciprocalModel=>Object.hasOwn(reciprocalLabs,model);
