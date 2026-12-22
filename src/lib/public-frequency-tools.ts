import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {central} from "./public-averages-tools";
import {value} from "./public-fractions-tools";
import {sorted,total} from "./public-organising-tools";

export type FrequencyModel="frqRows"|"frqRanks"|"frqTrial"|"frqFeed"|"frqTeams"|"frqStems"|"frqSplit";
export const records=[2,0,3,1,2,4,3,2,0,3,1,4,3,2,3,1];
export const clubs=[[2,4,5,3,1],[0,1,4,3,2]];
export const splitData=[31,32,34,35,35,39,40,43,44,46,49,50,52,55,55,58];
export function stemData(last:number){
  return sorted([12,14,14,17,20,21,21,21,26,31,35,38,last]);
}
export function countsOf(model:FrequencyModel,v:number[]){
  if(model==="frqFeed")return [0,1,2,3,4].map(x=>records.slice(0,v[0]).filter(n=>n===x).length);
  if(model==="frqTeams")return v[0]===3?clubs[0].map((n,i)=>n+clubs[1][i]):clubs[v[0]-1];
  return v.slice(0,5);
}
export function frequencyRows(model:FrequencyModel,v:number[]){
  const counts=countsOf(model,v),n=total(counts),step=model==="frqRanks"?5:1;
  const left=Math.ceil(n/2),right=Math.floor(n/2)+1;
  let seen=0;
  const rows=counts.map((f,i)=>{
    const x=i*step,first=seen+1;
    seen+=f;
    return {x,f,fx:x*f,first,end:seen,hit:f>0&&first<=right&&seen>=left};
  });
  const sum=total(rows.map(row=>row.fx));
  const at=(p:number)=>rows.find(row=>row.end>=p)?.x??0;
  return {rows,sum,n,left,right,middle:n?(at(left)+at(right))/2:null,used:rows.filter(r=>r.f>0)};
}
const counts=Array.from({length:5},(_,i):Limit=>["Count at "+i,0,12,1]);
const toggle=(label:string):Limit=>[label,0,1,1];
function summary(model:FrequencyModel,v:number[]){
  const {n,sum,middle,used}=frequencyRows(model,v);
  if(!n)return "Empty table · add a positive frequency";
  return "Count "+n+" · total "+sum+" · mean "+value(sum,n)+" · median "+middle+" · range "+(used.at(-1)!.x-used[0].x);
}
function leaves(v:number[],d:number){
  const {sum,middle,order,modes}=central(v),k=d?10:1;
  return "Count "+v.length+" · mean "+value(sum,k*v.length)+" · median "+middle/k+" · "+
    (modes.length===1?"mode ":"modes ")+modes.map(n=>n/k).join(" and ")+" · range "+(order.at(-1)!-order[0])/k;
}
export const frequencyLabs:Record<FrequencyModel,Activity>={
  frqRows:{
    title:"Value times frequency",fields:[...counts,toggle("Show products")],
    guide:["Each bar counts observations at a single value x.","Add a zero observation. Compare the new count, total and mean with the old ones.","Why can a zero value affect the mean even with a zero product?"],
    result:v=>summary("frqRows",v)
  },
  frqRanks:{
    title:"Track the middle ranks",fields:[...counts.map((_,i):Limit=>["Count at "+5*i,0,12,1]),toggle("Mark middle")],
    guide:["Read the rows in increasing order. Every dot is a separate observation.","Show the central rank or pair. Move one dot by changing a count and observe the new middle.","When can a median fall between two recorded values?"],
    result:v=>summary("frqRanks",v)
  },
  frqTrial:{
    title:"Trial frequency at four",fields:[...counts,["Target mean",0,4,.5]],
    guide:["The last frequency is a trial. Compare the total it gives with the total needed.","Change the count at 4 until the two totals agree. Each change also alters the number of observations.","How does one extra 4 change the difference between actual and target totals?"],
    result:v=>{
      const {n,sum}=frequencyRows("frqTrial",v);
      return !n?"No data":summary("frqTrial",v)+" · "+(sum===v[5]*n?"target met":"actual minus required = "+(sum-v[5]*n));
    }
  },
  frqFeed:{
    title:"Build a frequency table",fields:[["Entries read",0,16,1],toggle("Show products")],
    guide:["Read the observations from left to right.","Add one reading. Predict which frequency and which product will change before doing so.","How can you check that no record has been counted twice?"],
    result:v=>summary("frqFeed",v)
  },
  frqTeams:{
    title:"One club or both?",fields:[["Club selection",1,3,1],toggle("Show products")],
    guide:["Compare columns for club A, club B and both clubs.","Choose one column. The bars and the products use only that column.","Why do the means of unequal groups carry different weights?"],
    result:v=>summary("frqTeams",v)
  },
  frqStems:{
    title:"A leaf for each reading",fields:[["Last reading",10,39,1],toggle("Tenths"),toggle("Mark middle")],
    guide:["Read the key and count a repeated leaf each time it appears.","Change one reading and follow it to its new stem. Then change the unit in the key.","Which facts about the ordered list stay the same after the unit changes?"],
    result:([n,d])=>leaves(stemData(n),d)
  },
  frqSplit:{
    title:"Two rows for each stem",fields:[toggle("Split stems"),toggle("Tenths"),toggle("Mark middle")],
    guide:["A split stem separates leaves 0 to 4 from leaves 5 to 9.","Switch between a single and a split stem. Count across the row break to locate both middle leaves.","Which values, if any, change when the rows are split?"],
    result:([,d])=>leaves(splitData,d)
  }
};
export const isFrequencyModel=(m:string):m is FrequencyModel=>Object.hasOwn(frequencyLabs,m);
