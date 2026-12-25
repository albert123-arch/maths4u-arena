import type {Activity} from "./public-activities";
import {notation,scientific,shiftPoint} from "./public-standard-tools";

export type Distances9Model="s9LightTravel"|"s9LengthSteps";
export const durations9=["Seconds","Minutes","Hours","Days","Years"];
export const durationFactor9=[1,60,3600,86400,31536000];
export function lightTravel9([amount,unit,back]:number[]){
  const seconds=BigInt(amount)*BigInt(durationFactor9[unit-1]);
  const km=seconds*BigInt(300000)/(back?BigInt(2):BigInt(1));
  return {km:String(km),seconds:String(seconds),form:scientific(km,BigInt(1),0,9).text};
}
export const lengthScale9=["nm","μm","mm","m","km","Mm","Gm","Tm"];
export function lengthSteps9([factor,e,from,to]:number[]){
  const power=e+3*(from-to);
  return {power,ordinary:shiftPoint(factor,power),standard:notation(factor,power)};
}
export const distances9Labs:Record<Distances9Model,Activity>={
  s9LightTravel:{
    title:"Follow a light signal",
    fields:[["Elapsed time",1,100,1],["Time unit",1,5,1],["Include return journey",0,1,1],["Progress (%)",0,100,1],["Show distance",0,1,1]],
    guide:["Use a model speed of 300 000 km per second and 365 days per year. Predict the separation for the time shown.",
      "Move the signal along the path. Switch from one-way travel to a return journey in the same total time. Explain why the separation changes.",
      "Change the time unit. Compare one minute, one hour and one year. A light-year describes a length."],
    result:v=>{const r=lightTravel9(v);return r.seconds+" seconds · separation "+r.km+" km"}
  },
  s9LengthSteps:{
    title:"Travel through metric prefixes",
    fields:[["Coefficient",1,9.99,.01],["Starting exponent",-6,6,1],["From unit",1,8,1],["To unit",1,8,1],["Show conversion",0,1,1]],
    guide:["Start at the marked unit. Each step to the right is a unit 1000 times as large. Predict whether the number should grow or shrink.",
      "Move the destination one step at a time and reveal the converted length. Compare mm with Mm and explain the importance of capital letters.",
      "Use metres as a middle step and check the net change in exponent. Does the physical length change?"],
    result:v=>lengthSteps9(v).standard+" "+lengthScale9[v[3]-1]
  }
};
export const isDistances9Model=(m:string):m is Distances9Model=>Object.hasOwn(distances9Labs,m);
