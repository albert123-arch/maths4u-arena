import type {Activity} from "./public-activities";
import {surfaceMesh} from "./public-solid-mesh";
import {boxMesh,type Mesh} from "./public-solid-view";

export const viewNames=["Explore","Front","Right","Top"];
export const cameraAngles=[[0,0],[0,0],[270,0],[0,90]];
export function studioSolid([id,w,d,h]:number[]):Mesh{
  if(id===1)return boxMesh(w,h,d);
  if(id===2)return surfaceMesh("svPrism",[w,h,d]);
  return surfaceMesh("svPyramid",[w,h]);
}
export function profileName([id,w,d,h,,view]:number[]){
  if(!view)return id===3?"Square-based pyramid":id===2?"Triangular prism":w===h&&h===d?"Cube":"Cuboid";
  const width=view===2&&id!==3?d:w,height=view===3?(id===3?w:d):h;
  const triangle=id===2&&view===1||id===3&&view!==3;
  return viewNames[view]+" outline · "+(triangle?"triangle":width===height?"square":"rectangle")+" · "+width+" by "+height;
}

export function blockViews(v:number[]){
  const heights=v.slice(0,6);
  const front=heights.slice(0,3).map((h,i)=>Math.max(h,heights[i+3]));
  const side=[Math.max(...heights.slice(0,3)),Math.max(...heights.slice(3))];
  const sum=(a:number[])=>a.reduce((s,x)=>s+x,0);
  const top=heights.map(h=>Number(h>0));
  return {heights,front,side,top,count:sum(heights),areas:[sum(front),sum(side),sum(top)]};
}
export const studioLabels=["Cuboid","Right triangular prism","Square-based pyramid"];
export type ThreeDimensionalModel="s7ViewStudio"|"s7BlockViews";
export const threeDimensionalLabs:Record<ThreeDimensionalModel,Activity>={
  s7ViewStudio:{title:"Look straight at the solid",
    fields:[["Solid",1,3,1],["Width",1,9,1],["Depth for box or prism",1,9,1],["Height",1,9,1],["Turn (°)",0,359,1],["View",0,3,1]],
    guide:["Start with the sloping view. The triangular end of the prism faces the front. A pyramid uses the width for both base dimensions.",
      "Drag to turn the solid. Choose a fixed view below the model and sketch its outside edge. Change one dimension at a time and watch which outlines change.",
      "How can a square appear in one view of a box that is not a cube? Which two measurements can you see from each direction?"],
    result:profileName},
  s7BlockViews:{title:"Build a skyline",
    fields:[["Front left",0,4,1],["Front middle",0,4,1],["Front right",0,4,1],["Back left",0,4,1],["Back middle",0,4,1],["Back right",0,4,1],["Turn (°)",0,359,1],["View",0,3,1]],
    guide:["Each height counts cubes standing on the floor or on other cubes. The front edge is marked F. Columns have no gaps.",
      "Predict a front, right or top drawing, then reveal it on the grid. In the right view the front is on the left. In the top view the front is at the bottom.",
      "Change a hidden stack without changing the three views. Can the views tell you the exact number of cubes?"],
    result:v=>{
      const {count,front,side,areas}=blockViews(v);
      return count+" cubes · front "+front.join(", ")+" · right "+side.join(", ")+" · top squares "+areas[2];
    }}
};
export const isThreeDimensionalModel=(m:string):m is ThreeDimensionalModel=>Object.hasOwn(threeDimensionalLabs,m);
