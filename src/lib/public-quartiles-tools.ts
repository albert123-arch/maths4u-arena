import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {median,sorted} from "./public-organising-tools";

export type QuartilesModel="qtRanks"|"qtEnds"|"qtPercent"|"qtRule"|"qtCompare"|"qtTies";
export const sampleLists=[
  [7,12,8,4,19,21,17,10],
  [23,18,15,19,12,30,17,14,22,28],
  [3,4,4,4,6,7,7,8,9,9,10,12]
];
export const oddLists=[[2,3,5,9,10,12,17,21,26],[3,5,8,10,12,12,18,19,20,24,26]];
export const runs=[
  {label:"Delivery times (min)",a:[4,7,8,8,10,10,11,14],b:[3,5,6,8,8,11,12,15]},
  {label:"Quiz scores",a:[4,9,11,12,14,15,17,20],b:[6,9,10,11,13,14,15,16]},
  {label:"Waiting times (min)",a:[2,7,8,9,9,10,11,18],b:[5,6,7,8,10,11,12,13]}
];
export const percentData=[21,24,24,25,27,28,28,29,30,31,32,33,34,35,37,38,39,42,47,49];
export const tiedData=[2,3,3,3,3,4,5,6,7,7,7,9];
export const tailSample=([lo,hi,,fourth=8]:number[])=>[lo,7,7,fourth,9,10,10,11,12,14,14,hi];

export function quarters(input:number[],include=false){
  const data=sorted(input),n=data.length;
  const half=include?Math.ceil(n/2):Math.floor(n/2);
  const left=data.slice(0,half),right=data.slice(n-half);
  const q1=median(left),q2=median(data),q3=median(right);
  return {data,half,q1,q2,q3,iqr:q3-q1,range:data[n-1]-data[0]};
}
export const nearestRank=(n:number,p:number)=>Math.ceil(n*p/100);
function result(data:number[],include=false){
  const {q1,q2,q3,iqr,range}=quarters(data,include);
  return "Q1 "+q1+" · median "+q2+" · Q3 "+q3+" · IQR "+iqr+" · range "+range;
}
const flag=(name:string):Limit=>[name,0,1,1];
export const quartilesLabs:Record<QuartilesModel,Activity>={
  qtRanks:{
    title:"Find the middle of each half",fields:[["List",1,3,1],flag("Order"),["Mark Q",1,3,1]],
    guide:["Read the positions above the observations.","Order the sample. Mark Q1, the median and Q3. Look for a pair of highlighted positions.","Why can a quartile be halfway between two observations?"],
    result:([n])=>result(sampleLists[n-1])
  },
  qtEnds:{
    title:"Move the outer readings",fields:[["Minimum",0,7,1],["Maximum",14,50,1],flag("Mark middle half"),["Position 4",7,9,1]],
    guide:["Start by moving only the endpoints. Then adjust the fourth reading.","Increase the greatest value. Then bring the smallest up to 7. Track both spans.","Does changing a single observation always leave the IQR unchanged?"],
    result:v=>result(tailSample(v))
  },
  qtPercent:{
    title:"Use a stated percentile rule",fields:[["Percentile",1,100,1],flag("Show rank")],
    guide:["For this experiment only, choose the first rank reaching the requested percentage.","Slide the target across a multiple of five. Keep an exact integer rank and round other ranks upwards.","Why might two adjacent percentile targets pick the same value?"],
    result:([p])=>{
      const rank=nearestRank(percentData.length,p);
      return "Nearest rank "+rank+" · value "+percentData[rank-1];
    }
  },
  qtRule:{
    title:"Compare two conventions",fields:[["Sample",1,2,1],flag("Include middle"),["Mark Q",1,3,1]],
    guide:["Find the overall median of the odd-sized sample.","Compare leaving it out of both halves with including it in both. Check the boundary of each half.","Why is it important to use the same rule when comparing two groups?"],
    result:([n,include])=>result(oddLists[n-1],!!include)
  },
  qtCompare:{
    title:"Compare the middle halves",fields:[["Pair",1,3,1],flag("Show IQR"),flag("Mark medians")],
    guide:["Each row uses the same scale. Read the data in the table.","Predict which sample has a smaller IQR. Then reveal the middle spans and the medians.","When might the group with the smaller overall range have a larger IQR?"],
    result:([n])=>"A · "+result(runs[n-1].a)+" · B · "+result(runs[n-1].b)
  },
  qtTies:{
    title:"Count tied observations",fields:[["Threshold",2,9,1],flag("Include equality")],
    guide:["Filled dots count towards the total on the left.","Switch between strictly below and at most. Try thresholds of 3 and 7.","How many observations can share the value of a quartile?"],
    result:([n,include])=>"Count "+tiedData.filter(x=>x<n||include&&x===n).length+" of "+tiedData.length
  }
};
export const isQuartilesModel=(m:string):m is QuartilesModel=>Object.hasOwn(quartilesLabs,m);
