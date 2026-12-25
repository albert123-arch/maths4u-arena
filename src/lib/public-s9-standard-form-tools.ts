import type {Activity} from "./public-activities";
import {scientific} from "./public-standard-tools";

export type StandardForm9Model="s9TripFactor"|"s9DoublingGrid";
export function tripFactor9([scale,power,factor]:number[]){
  const units=BigInt(Math.round(scale*100))*BigInt(10**power);
  const per=BigInt(Math.round(factor*100));
  return {product:scientific(units*per,BigInt(10000),0),quotient:scientific(units,per,0)};
}
export function doubleGrid9([square,first]:number[]){
  const start=BigInt(first);
  let current=start;
  for(let i=1;i<square;i++)current*=BigInt(2);
  const sum=current*BigInt(2)-start;
  return {current:String(current),sum:String(sum),term:scientific(current,BigInt(1),0,3),total:scientific(sum,BigInt(1),0,3)};
}
export const standardForm9Labs:Record<StandardForm9Model,Activity>={
  s9TripFactor:{
    title:"Convert a count into a distance",
    fields:[["Coefficient",1,9.99,.01],["Power of ten",0,10,1],["Distance per step",.01,1000,.01],["Start with distance",0,1,1],["Use wheel turns",0,1,1],["Wheel angle (°)",0,360,1]],
    guide:["Use a travel rate in kilometres per hour or one wheel circumference in metres per turn. Decide whether you need to multiply or divide.",
      "Switch the known quantity between distance and number of steps. When the wheel is selected, turn it and follow the matching length along the strip.",
      "Explain how the units cancel when you divide a distance by a distance per turn. Compare a tenfold change to the starting value with a tenfold change of the step size."],
    result:v=>{const t=tripFactor9(v),r=v[3]?t.quotient:t.product;return (r.approx?"About ":"Exact ")+r.text+(v[3]?(v[4]?" turns":" hours"):(v[4]?" m":" km"))}
  },
  s9DoublingGrid:{
    title:"A doubling board",
    fields:[["Square number",1,64,1],["Starting count",1,10,1],["Show running total",0,1,1],["Show standard form",0,1,1]],
    guide:["Begin at the top left and work across each row. Every square has twice as many counters as the previous square.",
      "Check the fourth, eighth and sixteenth squares. Compare each count with the total so far. Switch to standard form for larger values.",
      "Explain why doubling the last count and subtracting the starting count gives the sum. Check your rule with a different starting count."],
    result:v=>{const p=doubleGrid9(v);return "On square "+p.current+" · through square "+p.sum}
  }
};
export const isStandardForm9Model=(m:string):m is StandardForm9Model=>Object.hasOwn(standardForm9Labs,m);
