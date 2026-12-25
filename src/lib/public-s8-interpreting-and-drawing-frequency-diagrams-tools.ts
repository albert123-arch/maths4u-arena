import type {Activity} from "./public-activities";

export type FrequencyDiagrams8Model="s8FrequencyBars"|"s8ContinuousBins"|"s8IntervalDot";
export const timings8=[[5,3,7.5,9,12,10,19.5,5.5,6,4,8,14,18,10,1,15,17,9.5,11,13],[8,10,15,10.5,7,14.5,3,12,14,4,9.5,5,8.5,17,2.5,16],[9,9,4,7,11,18,6,14,4,16,11,13,9,10,11,6,9,1,12,15,17,8,19,16]];
export function inClass8(t:number,upperClosed:number,width=5){
  return upperClosed?Math.ceil(t/width)-1:Math.floor(t/width);
}
export function interval8(i:number,upper:number,width=5){
  return i*width+(upper?" < t ≤ ":" ≤ t < ")+(i+1)*width;
}
export function timeBins8([sample,g,upper]:number[]){
  const width=[5,10,4][g],raw=timings8[sample-1];
  const rows=Array.from({length:20/width},(_,i)=>({
    name:interval8(i,upper,width),items:raw.filter(t=>inClass8(t,upper,width)===i)
  }));
  return {raw,rows,width,counts:rows.map(r=>r.items.length)};
}
export const frequencyDiagrams8Labs:Record<FrequencyDiagrams8Model,Activity>={
  s8FrequencyBars:{
    title:"Build a frequency diagram",
    fields:[["First frequency",0,40,1],["Second frequency",0,40,1],["Third frequency",0,40,1],["Fourth frequency",0,40,1],["Categories, counts or time",0,2,1],["Show heights",0,1,1]],
    guide:["Enter the four frequencies. Choose categories A to D, discrete counts 0 to 3 or continuous times from 0 up to 20 minutes.",
      "Predict where the gaps belong. Keep the counts and switch from categories to consecutive equal time intervals. Label the heights.",
      "Explain what the horizontal position and vertical height tell you. How can you check a group with no observations?"],
    result:v=>{const a=v.slice(0,4);return "Total "+a.reduce((x,y)=>x+y,0)+" · highest frequency "+Math.max(...a)}
  },
  s8ContinuousBins:{
    title:"Group individual waiting times",
    fields:[["Sample",1,3,1],["Class width · 5, 10 or 4",0,2,1],["Include upper boundary",0,1,1],["Show readings by class",0,1,1]],
    guide:["The measurements are in minutes. Read one sample and predict a tally before opening the grouped list.",
      "Switch the included boundary. Track every reading exactly on a class boundary. Then change the class width and compare the shape of the display.",
      "Explain why frequencies may change while the sample size stays fixed. Each sample here lies strictly between 0 and 20 minutes."],
    result:v=>{const p=timeBins8(v);return "Width "+p.width+" · frequencies "+p.counts.join(", ")+" · total "+p.raw.length}
  },
  s8IntervalDot:{
    title:"Choose who owns the boundary",
    fields:[["Time in minutes",0,20,.1],["Include upper boundary",0,1,1],["Mark selected interval",0,1,1]],
    guide:["Four classes run from 0 to 20. A solid dot includes an endpoint. A hollow dot excludes it.",
      "Place the marker exactly at 5, 10 or 15. Switch the included end and check where the reading belongs. Test 0 and 20 too.",
      "Explain why each internal boundary belongs to exactly one class. Which outside endpoint needs a further class?"],
    result:([t,u])=>{const i=inClass8(t,u);return t+" min · "+(i>=0&&i<4?"class "+(i+1)+" · "+interval8(i,u):"outside these classes")}
  }
};
export const isFrequencyDiagrams8Model=(m:string):m is FrequencyDiagrams8Model=>Object.hasOwn(frequencyDiagrams8Labs,m);
