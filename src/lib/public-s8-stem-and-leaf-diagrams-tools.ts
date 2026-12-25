import type {Activity} from "./public-activities";
import {describeData} from "./public-s7-using-statistics-tools";
export type StemLeaves8Model="s8BuildStem"|"s8BackToBack";
export const stemLists8=[[24,13,30,19,24,31,20,27,12,26],[37,45,28,40,32,41,37,34,39,37,30],[53,18,22,51,16,49,13,24,20,20,57,45],[44,32,28,36,31,35,29,33,38,34],[25,27,28,29,29,30,32,40],[17,20,23,27,31,35,41,46],[8,10,8,15,7,12,19,20,12,13,8,16]];
export const leafValue8=(raw:number,key:number)=>key===1?raw/10:key===2?raw*10:raw;
export function stemPlot8([sample,key,sort,include,extra]:number[]){
  const raw=stemLists8[sample-1].concat(include?[extra]:[]),sorted=[...raw].sort((a,b)=>a-b);
  const rows=Array.from({length:1+Math.floor(sorted[sorted.length-1]/10)},(_,i)=>(sort?sorted:raw).filter(x=>Math.floor(x/10)===i).map(x=>x%10));
  const stats=describeData(raw);
  return {raw,sorted,rows,first:Math.floor(sorted[0]/10),values:raw.map(n=>leafValue8(n,key)),
    median:leafValue8(stats.median,key),range:leafValue8(stats.range,key),mean:leafValue8(stats.mean,key)};
}
export function pairedLeaves8([left,right]:number[]){
  return [left,right].map(n=>stemPlot8([n,0,1,0,0]));
}
export const stemLeaves8Labs:Record<StemLeaves8Model,Activity>={
  s8BuildStem:{
    title:"Sort the leaves and set the key",
    fields:[["Data set",1,7,1],["Leaf value · 1, 0.1 or 10",0,2,1],["Order leaves",0,1,1],["Include extra value",0,1,1],["Extra two-digit code",0,59,1],["Mark middle positions",0,1,1]],
    guide:["Use the key to decode a leaf, including any zero leaf. Check the total number of leaves against the raw list.",
      "Order the leaves and mark the middle positions. Change the value of one leaf unit, keeping the same digits.",
      "Insert another code and explain when the range can change without a change to the median. Test a repeated code as well as a new extreme."],
    result:v=>{const p=stemPlot8(v);return "Count "+p.raw.length+" · median "+p.median+" · range "+p.range}
  },
  s8BackToBack:{
    title:"Compare two stem-and-leaf diagrams",
    fields:[["Left data set",1,7,1],["Right data set",1,7,1],["Compare medians",0,1,1],["Compare ranges",0,1,1]],
    guide:["Start at the shared stem. On the left read towards the left, starting with the smallest leaf nearest the stem. On the right read out to the right.",
      "Find the middle one or two positions for each group separately. Compare the medians, then the ranges.",
      "Try sets 5 and 6 together. Explain how two sets can agree on their centre but have different spreads."],
    result:v=>pairedLeaves8(v).map((p,i)=>(i?"Right":"Left")+" median "+p.median+" · range "+p.range).join(" · ")
  }
};
export const isStemLeaves8Model=(m:string):m is StemLeaves8Model=>Object.hasOwn(stemLeaves8Labs,m);
