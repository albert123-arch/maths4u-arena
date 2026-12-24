import type {Activity} from "./public-activities";

export const readings=[
  [6,3,5,8,3],[8,4,6,10,6,2],[4,5,4,6,21],[3,6,3,7,6,5],
  [7,7,7,7,7],[3,5,6,8,8],[1,0,2,4,3],[2,2,1,3,2],
  [8,12,7,11,9,13],[6,9,4,7,9,10,4,7,7,5]
];
export function describeData(values:number[]){
  const ordered=[...values].sort((a,b)=>a-b),n=values.length;
  const total=values.reduce((a,b)=>a+b),mean=total/n,median=(ordered[Math.floor((n-1)/2)]+ordered[Math.floor(n/2)])/2;
  const counts=[...new Set(ordered)].map(x=>[x,values.filter(n=>n===x).length]);
  const high=Math.max(...counts.map(row=>row[1]));
  const modes=counts.filter(row=>row[1]===high&&high>1).map(row=>row[0]);
  return {ordered,total,mean,median,modes,range:ordered[n-1]-ordered[0]};
}
export function sampleReadings([set,extra]:number[]){
  const raw=[...readings[set-1]];
  raw[raw.length-1]+=extra;
  return {raw,...describeData(raw)};
}

export const diceSample=[6,4,7,8,5,7,10,3,9,7,12,4,6,7,5,9,8,7,5,11];
export function diceTable([n,selected]:number[]){
  const sample=diceSample.slice(0,n),rows=Array.from({length:11},(_,i)=>[i+2,sample.filter(x=>x===i+2).length,6-Math.abs(i-5)]);
  return {sample,rows,hit:rows[selected-2],...describeData(sample)};
}
export type UsingStatisticsModel="s7Describe"|"s7DiceStats";
export const usingStatisticsLabs:Record<UsingStatisticsModel,Activity>={
  s7Describe:{title:"Move one reading",
    fields:[["List",1,10,1],["Add to last reading",0,20,1],["Order the values",0,1,1],["Mark the centre",0,1,1]],
    guide:["Read the original list and predict the middle value before ordering. A dot represents one reading.",
      "Order the list. Mark the centre to compare the median position with the mean on the dot plot.",
      "Increase only the final entry of the original list. Predict the effect on the mean, median and range before checking."],
    result:v=>{const r=sampleReadings(v);return "Mean "+Number(r.mean.toFixed(2))+" · median "+r.median+" · range "+r.range+" · mode "+(r.modes.join(", ")||"none");}
  },
  s7DiceStats:{title:"Predictions and a trial log",
    fields:[["Recorded trials",1,20,1],["Target sum",2,12,1],["Show possible pairs",0,1,1]],
    guide:["Two standard dice are added on each trial. Read the recorded totals. Which total do you expect to appear most?",
      "Compare trial frequencies with the number of ordered pairs making each sum. The pair counts refer to 36 possible outcomes.",
      "Extend the sample from ten to twenty. Does a larger sample have to match the theoretical pattern exactly?"],
    result:v=>{const r=diceTable(v);return r.hit[1]+" hits in "+v[0]+" trials · "+r.hit[2]+" possible pairs of 36";}
  }
};
export const isUsingStatisticsModel=(m:string):m is UsingStatisticsModel=>Object.hasOwn(usingStatisticsLabs,m);
