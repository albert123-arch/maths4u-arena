import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type RatesModel="rateTriangle"|"rateJourney"|"rateFlow"|"rateUnits";
export const showRate=(x:number)=>Number(x.toFixed(4));
export function distanceRule([unknown,a,b]:number[]){
  if(unknown===1)return {distance:a*b/60,speed:a,minutes:b};
  if(unknown===2)return {distance:a,speed:60*a/b,minutes:b};
  return {distance:a,speed:b,minutes:60*a/b};
}
export function journey([km1,min1,pause,km2,min2]:number[]){
  const distance=km1+km2,moving=min1+min2,total=moving+pause;
  return {distance,moving,total,average:60*distance/total,rolling:60*distance/moving,first:60*km1/min1,last:60*km2/min2};
}
export function flow([input,output,minutes,start]:number[]){
  const net=input-output;
  return {net,final:Math.max(0,start+minutes*net),change:Math.max(-start,net*minutes),dry:net<0?start/(-net):null};
}
export function speedUnits([n,mode,t]:number[]){
  const kph=mode?n*3.6:n,mps=mode?n:n/3.6;
  return {kph,mps,metres:mps*t};
}
const measure=(label:string):Limit=>[label,0.5,360,0.5];
export const ratesLabs:Record<RatesModel,Activity>={
  rateTriangle:{
    title:"Choose the missing measurement",fields:[["Missing quantity",1,3,1],measure("First known value"),measure("Second known value"),["Reveal answer",0,1,1]],
    guide:["Choose distance, speed or time. The two known values appear below the diagram with their units. Every time input uses minutes.",
      "Cover the missing quantity. Convert minutes to hours for speeds in km/h. A time found in hours is converted back to minutes here.",
      "If the distance stays fixed, why does doubling the speed halve the travel time?"],
    result:v=>{const r=distanceRule(v);return showRate(r.distance)+" km · "+showRate(r.speed)+" km/h · "+showRate(r.minutes)+" min";}
  },
  rateJourney:{
    title:"Build a two-stage journey",fields:[measure("First leg (km)"),["First leg (min)",1,300,1],["Stop (min)",0,180,1],measure("Last leg (km)"),["Last leg (min)",1,300,1]],
    guide:["The widths of the time blocks show the duration of each leg and any stop. The distance strip includes only the two moving sections.",
      "Lengthen the stop with the two distances and moving times fixed. Compare the average for the whole journey with the moving average.",
      "Under what condition can you simply average the two leg speeds when there is no stop?"],
    result:v=>{const r=journey(v);return r.distance+" km in "+r.total+" min · average "+showRate(r.average)+" km/h · moving "+showRate(r.rolling)+" km/h";}
  },
  rateFlow:{
    title:"Balance two water flows",fields:[["Inlet (L/min)",0,60,0.5],["Outlet (L/min)",0,60,0.5],["Elapsed (min)",0,90,1],["Initially (L)",0,1000,1]],
    guide:["The change per minute is inlet rate minus outlet rate while water is available. There is no upper capacity limit in this model.",
      "Change the outlet. See what happens at equal rates. The amount cannot be negative. Once empty, the outlet can only remove the new inflow.",
      "How could you find the inlet rate from the observed change and the outlet rate?"],
    result:v=>{const r=flow(v);return "Net while water remains "+r.net+" L/min · change "+r.change+" L · final "+r.final+" L";}
  },
  rateUnits:{
    title:"Compare speed units",fields:[["Speed reading",0.5,240,0.5],["Input in m/s",0,1,1],["Elapsed (s)",1,120,1]],
    guide:["The same journey can be measured in kilometres per hour or metres per second. One hour is 3600 seconds and one kilometre is 1000 metres.",
      "Switch the input unit without changing the number. Now choose a value that gives the same physical speed as before.",
      "Why is the numerical reading in km/h larger than the reading in m/s?"],
    result:v=>{const r=speedUnits(v);return showRate(r.kph)+" km/h · "+showRate(r.mps)+" m/s · "+showRate(r.metres)+" m";}
  }
};
export const isRatesModel=(m:string):m is RatesModel=>Object.hasOwn(ratesLabs,m);
