import type {Activity} from "./public-activities";

export const plottedSets=[
  {x:"Day",y:"Snow depth (cm)",values:[4,6,10,9,6,3,2,4]},
  {x:"Practice time (h)",y:"Target hits in 20 tries",values:[4,5,9,8,12,15,14,18]},
  {x:"Outside temperature (°C)",y:"Heater time (h)",values:[16,13,14,11,9,7,8,4]},
  {x:"Locker number",y:"Travel time (min)",values:[7,16,4,13,9,6,15,5]}
];
export const samplePairs=(set:number)=>plottedSets[set-1].values.map((y,i)=>[i+1,y]);
export const waits=[1.5,3,4.5,5,7.5,8,8.5,9,10,10,12.5,14,15,17,18,19.5,20,22];
export function waitingTimes([step,n]:number[]){
  const size=step?5:2.5,raw=waits.slice(0,n);
  const counts=Array.from({length:25/size},(_,i)=>raw.filter(x=>x>=size*i&&x<size*(i+1)).length);
  return {size,raw,counts};
}
export type RepresentDataModel="s7PlotPairs"|"s7WaitGroups";
export const representDataLabs:Record<RepresentDataModel,Activity>={
  s7PlotPairs:{title:"A sequence or separate pairs?",
    fields:[["Snow, practice, heat or lockers",1,4,1],["Horizontal reading",1,8,1],["Trial height",0,20,1],["Show point",0,1,1],["Show guide",0,1,1]],
    guide:["Read the two labels. Use the horizontal reading to choose an observation. A diamond marks your trial height. Find the missing height in the data list and adjust the diamond.",
      "Show the point to check. Daily depths can be joined in time order. Other sets describe different cases, so joining each dot to the next would be misleading.",
      "Try a guide on a scatter graph with a clear trend. Compare a prediction with the observed value. A guide is only an estimate."],
    result:v=>{const y=plottedSets[v[0]-1].values[v[1]-1];return "Point ("+v[1]+", "+y+") · trial gap "+Math.abs(v[2]-y);}
  },
  s7WaitGroups:{title:"Group continuous waiting times",
    fields:[["Interval · 2.5 or 5 minutes",0,1,1],["Records included",1,18,1],["Mark boundaries",0,1,1]],
    guide:["The list gives measured waiting times in minutes. Count each reading in a group that includes its lower end and excludes its upper end.",
      "Find where readings of exactly 5, 10 and 15 minutes go. Compare the bar heights with the frequency table.",
      "Halve the interval size. Predict the total of each pair of adjacent bars. Does the number of appointments change?"],
    result:v=>{const r=waitingTimes(v);return "Frequencies "+r.counts.join(", ")+" · total "+r.raw.length;}
  }
};
export const isRepresentDataModel=(m:string):m is RepresentDataModel=>Object.hasOwn(representDataLabs,m);
