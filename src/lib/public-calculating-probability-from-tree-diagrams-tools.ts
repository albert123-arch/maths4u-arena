import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";
import {paths} from "./public-events-tools";

export type TreeProbabilityModel="tpArea"|"tpRepeat";
export function pathAreas([r,b,s,t,mask]:number[]){
  const w=r+b,h=s+t,n=w*h;
  const leaves=paths.map((name,i)=>{
    const a=i<2?r:b,c=i%2?t:s;
    return {name,count:a*c,first:value(a,w),second:value(c,h),chance:value(a*c,n),chosen:!!(mask&(1<<i))};
  });
  const count=leaves.reduce((sum,leaf)=>sum+(leaf.chosen?leaf.count:0),0);
  return {w,h,n,leaves,count,probability:value(count,n)};
}
export function repeatAreas([red,blue,mask]:number[]){
  return pathAreas([red,blue,red,blue,mask]);
}
const mask=["Path selection",0,15,1] as const;
const result=(a:ReturnType<typeof pathAreas>)=>"Selected "+a.count+" of "+a.n+" · probability "+a.probability;
export const treeProbabilityLabs:Record<TreeProbabilityModel,Activity>={
  tpArea:{title:"From tree to area",fields:[["Red first",1,15,1],["Blue first",1,15,1],["Red second",1,15,1],["Blue second",1,15,1],[...mask]],
    guide:["Predict which path has the largest area.","Use one independent draw from each bag. Select a complete path. Its rectangle has width equal to the first chance and height equal to the second.","When do the two mixed paths have different areas?"],
    result:v=>result(pathAreas(v))},
  tpRepeat:{title:"One bag, two draws",fields:[["Red",1,15,1],["Blue",1,15,1],[...mask]],
    guide:["Which paths contain exactly one red?","Replace and mix after the first draw. Select each successful path once. Compare the two mixed rectangles and the two same-colour squares.","Why are the mixed paths equally likely even when red and blue are not?"],
    result:v=>result(repeatAreas(v))}
};
export const isTreeProbabilityModel=(m:string):m is TreeProbabilityModel=>Object.hasOwn(treeProbabilityLabs,m);
