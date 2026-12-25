import type {Activity} from "./public-activities";
import {shareText8 as fraction} from "./public-s8-sharing-in-a-ratio-tools";

export type HighFives8Model="s8MaxTrial"|"s8SquareEdge";
export function edgeOfSquare8([a,b,k]:number[]){
  const inside=(t:number)=>Math.min(t,a)*Math.min(t,b);
  const outer=inside(k),inner=inside(k-1);
  return {outer,inner,count:outer-inner,total:a*b};
}
// Replaying the same run starts with the same pairs at every sample size.
export function maxTrial8([n,trials,run]:number[]){
  let state=run*9241;
  function turn(){
    state=(state*16807)%2147483647;
    return Math.floor((state-1)*n/2147483646)+1;
  }
  const counts=Array<number>(n).fill(0),pairs:number[][]=[];
  for(let i=0;i<trials;i++){
    const a=turn(),b=turn();
    counts[Math.max(a,b)-1]++;
    if(i<6)pairs.push([a,b]);
  }
  return {counts,pairs};
}
export const highFives8Labs:Record<HighFives8Model,Activity>={
  s8MaxTrial:{
    title:"Keep the higher score",
    fields:[["Sectors per wheel",2,10,1],["Trials",1,1000,1],["Run",1,100,1],["Compare with theory",0,1,1]],
    guide:["Predict the most frequent maximum before looking at the bars. Both wheels have numbers from 1 up to the same limit.",
      "Trace the first few pairs. Count a tie once. Extend the same sample, change the run or show the expected counts as dashes.",
      "Compare different sample sizes and several runs. Explain why a missing score can still have positive probability."],
    result:v=>{const {counts}=maxTrial8(v),n=v[0];return "Top score "+counts.at(-1)+" of "+v[1]+" · model "+fraction(2*n-1,n*n)}
  },
  s8SquareEdge:{
    title:"Peel away the inner rectangle",
    fields:[["Scores on A",2,10,1],["Scores on B",2,10,1],["Chosen maximum",1,10,1],["Show the inner region",0,1,1]],
    guide:["Trace a row and a column. Each dot marks a pair whose larger score equals the chosen maximum.",
      "Show the inner region where both scores are smaller. Subtract its area from the rectangle where both are at most the target.",
      "Compare equal and unequal wheels. Explain what happens at their shared corner and when the target exceeds one wheel's limit."],
    result:v=>{const {outer,inner,count,total}=edgeOfSquare8(v);return outer+" − "+inner+" = "+count+" pairs · probability "+fraction(count,total)}
  }
};
export const isHighFives8Model=(m:string):m is HighFives8Model=>Object.hasOwn(highFives8Labs,m);
