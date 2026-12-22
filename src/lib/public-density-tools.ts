import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type DensityModel="densityTrial";
export const surveys=[
  {edges:[0,5,15,30],counts:[20,30,15]},
  {edges:[0,10,20,30],counts:[20,40,30]},
  {edges:[0,6,18,30],counts:[21,18,24]}
];

export function areas([set,...heights]:number[]){
  const {edges,counts}=surveys[set-1];
  return counts.map((target,i)=>{
    const left=edges[i],right=edges[i+1],width=right-left,h=heights[i];
    return {target,left,right,width,h,area:width*h};
  });
}
const heights=["A","B","C"].map((letter):Limit=>["Height "+letter,0,5,0.5]);
export const densityLabs:Record<DensityModel,Activity>={
  densityTrial:{
    title:"Build a histogram by area",fields:[["Survey",1,3,1],...heights,["Show areas",0,1,1]],
    guide:["Each column represents an interval of waiting times. Use the target counts in the table.","Set the height of each bar so its area equals its frequency. Show areas and compare the three rows.","Why can a lower bar represent more people than a taller one?"],
    result:v=>{
      const rows=areas(v),hits=rows.filter(r=>r.area===r.target).length;
      return "Areas "+rows.map(r=>r.area).join(", ")+" · "+hits+" of 3 correct · total area "+rows.reduce((s,r)=>s+r.area,0);
    }
  }
};
export const isDensityModel=(m:string):m is DensityModel=>m==="densityTrial";
