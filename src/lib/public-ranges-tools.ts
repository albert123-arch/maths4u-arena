import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {central,extreme} from "./public-averages-tools";
import {value} from "./public-fractions-tools";

export type RangesModel="rngSpan"|"rngPair"|"rngMove"|"rngGoal";
export const comparisons=[
  {title:"Journey times (min)",a:[12,13,14,15,16],b:[9,13,14,15,19]},
  {title:"Game scores",a:[3,6,9,9,13],b:[7,8,8,10,12]},
  {title:"Repair times (min)",a:[4,6,7,8,10],b:[3,5,6,7,19]},
  {title:"Practice scores",a:[2,6,7,8,12],b:[2,2,7,12,12]}
];
export function samples(model:RangesModel,n:number){
  if(model==="rngMove")return {title:"Queue times (min)",a:extreme(n),b:[5,6,6,6,7]};
  if(model==="rngGoal")return {title:"Response times (min)",a:[5,6,7,8,9],b:[4,4,6,11,12,13,13]};
  return comparisons[n-1];
}
export function describe(v:number[]){
  const {order,mean,middle}=central(v);
  return {low:order[0],high:order.at(-1)!,range:order.at(-1)!-order[0],mean,median:middle};
}
const centre:Limit=["Mark centres",0,2,1];
const summary=(v:number[])=>{
  const {mean,median,range}=describe(v);
  return "mean "+mean+", median "+median+", range "+range;
};
function both(model:RangesModel,n:number){
  const {a,b}=samples(model,n);
  return "A · "+summary(a)+" · B · "+summary(b);
}
export const targetCount=(v:number[],t:number)=>v.filter(x=>x<=t).length;
export const rangesLabs:Record<RangesModel,Activity>={
  rngSpan:{
    title:"Find the two ends",fields:[...Array.from({length:5},(_,i):Limit=>["Value "+(i+1),-10,30,1]),["Show span",0,1,1]],
    guide:["Read the smallest and largest observations on the line.","Move a middle reading without passing either end. Then move it beyond one end.","How can different sets of readings have the same range?"],
    result:v=>{
      const {low,high,range}=describe(v.slice(0,5));
      return "Range "+high+" − "+(low<0?"("+low+")":low)+" = "+range;
    }
  },
  rngPair:{
    title:"Two samples, one scale",fields:[["Sample pair",1,4,1],centre],
    guide:["Read one dot for each observation in each row.","Mark the two means. Switch to medians and then compare the distances between the end dots.","Can two samples agree on all three measures but still look different?"],
    result:([n])=>both("rngPair",n)
  },
  rngMove:{
    title:"Move the last queue time",fields:[["Last A time",0,24,1],centre],
    guide:["One reading in queue A can change. Queue B stays fixed.","Try 6, 10 and 20. Compare means, then medians. Check the ranges too.","When do the means coincide? Which median stays lower throughout?"],
    result:([n])=>both("rngMove",n)
  },
  rngGoal:{
    title:"Meet a time target",fields:[["Maximum minutes",3,14,1]],
    guide:["Every dot on or to the left of the target is a success.","Compare the fractions of calls answered in time. Try targets of 5 and 9 minutes.","How do unequal sample sizes affect a comparison based on counts?"],
    result:([n])=>{
      const {a,b}=samples("rngGoal",n);
      return "Within "+n+" min · A "+value(targetCount(a,n),a.length)+" · B "+value(targetCount(b,n),b.length);
    }
  }
};
export const isRangesModel=(m:string):m is RangesModel=>Object.hasOwn(rangesLabs,m);
