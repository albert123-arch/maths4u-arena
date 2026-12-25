import type {Activity} from "./public-activities";
import {describeData} from "./public-s7-using-statistics-tools";
export type UsingStats8Model="s8CompareStats"|"s8WeightGroups";
export const sets8=[[8,9,9,10,11,13],[3,7,9,11,13,17],[4,4,5,6,6,7,7,9],[4,5,5,5,6,6,8,9],[2,3,4,4,5,6],[6,6,6,7,7,10]];
export function statsPair8([left,right,extra]:number[]){
  return [left,right].map((n,i)=>{
    const values=sets8[n-1].slice();
    if(i===1)values[values.length-1]+=extra;
    return describeData(values);
  });
}
export function weightedData8(v:number[]){
  const values=v.slice(0,5).flatMap((n,i)=>Array<number>(n).fill(i+1));
  return {...describeData(values),count:values.length};
}
export const statNum8=(x:number)=>Number(x.toFixed(3));
export const usingStats8Labs:Record<UsingStats8Model,Activity>={
  s8CompareStats:{
    title:"Compare centres on a common scale",
    fields:[["Group A",1,6,1],["Group B",1,6,1],["Add to highest B reading",0,20,1],["Show centres",0,1,1],["Show ranges",0,1,1]],
    guide:["Choose two groups and compare the positions of their dots. Decide which group has the larger range before revealing the lines.",
      "Set both groups to the same list. Increase just one top value in B and compare the means, medians and ranges.",
      "Explain which summary is most affected by the changed point. Does a higher average mean that every result is higher?"],
    result:v=>statsPair8(v).map((p,i)=>(i?"B":"A")+" mean "+statNum8(p.mean)+" · median "+p.median+" · range "+p.range).join(" · ")
  },
  s8WeightGroups:{
    title:"Unpack a frequency table",
    fields:[["Frequency of 1",1,10,1],["Frequency of 2",0,10,1],["Frequency of 3",0,10,1],["Frequency of 4",0,10,1],["Frequency of 5",0,10,1],["Show products",0,1,1],["Show list",0,1,1]],
    guide:["Every dot is one observation. Use the height of each stack to recover the count of that score.",
      "Write the total of the repeated scores, then reveal the products. Compare the total number of observations with the number of possible scores.",
      "Explain which number divides the sum to give the mean. Add one extra high score and predict which measures will change."],
    result:v=>{const p=weightedData8(v);return "Count "+p.count+" · sum "+p.total+" · mean "+statNum8(p.mean)+" · median "+p.median}
  }
};
export const isUsingStats8Model=(m:string):m is UsingStats8Model=>Object.hasOwn(usingStats8Labs,m);
