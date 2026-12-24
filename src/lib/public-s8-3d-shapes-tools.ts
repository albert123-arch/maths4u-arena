import type {Activity} from "./public-activities";

import {boxMesh,type Mesh,type Point3} from "./public-solid-view";
import {blockViews,viewNames} from "./public-s7-three-dimensional-shapes-tools";
export type SolidViews8Model="s8CutCorner"|"s8Elevation"|"s8HiddenTower";
export function cutBox(tenths:number):Mesh{
  const box=boxMesh(2,2,2);
  if(!tenths)return box;
  const k=1-tenths/10;
  // The clipped point (1,1,1) is replaced by one point on each of its three edges.
  const points=box.points.slice(0,7);
  points.push([k,1,1],[1,k,1],[1,1,k]);
  return {points,faces:[[2,3,9,7,6],box.faces[1],[4,5,8,7,6],box.faces[3],box.faces[4],[1,3,9,8,5],[7,8,9]]};
}
export function countCut(x:number){
  const {points,faces}=cutBox(x);
  return [points.length,faces.length,faces.reduce((sum,f)=>sum+f.length,0)/2];
}
export function building([w,d,wall,rise]:number[]):Mesh{
  if(!rise)return boxMesh(w,wall,d);
  const y=(wall+rise)/2;
  const end=(z:number):Point3[]=>[[-w/2,-y,z],[w/2,-y,z],...wall?[[w/2,wall-y,z] as Point3]:[],
    [0,y,z],...wall?[[-w/2,wall-y,z] as Point3]:[]];
  const front=end(d/2),n=front.length,a=front.map((_,i)=>i);
  const faces=[a,a.map(i=>n+i),...a.map(i=>{
    const j=(i+1)%n;
    return [i,j,j+n,i+n];
  })];
  return {points:[...front,...end(-d/2)],faces};
}
export function elevation([w,d,h,r,t,,view]:number[]){
  if(!h&&!r)return null;
  const width=(view===2?d:w)/t,height=(view===3?d:h+r)/t;
  const ridge=!!r&&view===3,eaves=!!r&&!!h&&view===2;
  const shape=view===1&&r?(h?"pentagon":"triangle"):width===height?"square":"rectangle";
  return {width,height,shape,ridge,eaves};
}
export function hiddenConfig([x,turn,view]:number[]){return [4,x,1,1,4,3,turn,view];}
export const solidViews8Labs:Record<SolidViews8Model,Activity>={
  s8CutCorner:{
    title:"Cut one corner from a cube",
    fields:[["Cut size (tenths)",0,18,1],["Turn (°)",0,359,1],["Tilt (°)",-85,85,1],["Mark vertices",0,1,1]],
    guide:["Count V, F and E before the cut. How many old vertices are lost and how many new ones appear?",
      "Make a cut and drag the model to find the triangular face. Trace its boundary. Compare a small and a large cut.",
      "Use Euler’s formula as an independent check. Why do the counts stay fixed as the triangle grows within the original edges?"],
    result:([a])=>{
      const [v,f,e]=countCut(a);
      return "V "+v+" · F "+f+" · E "+e+" · V + F − E = "+(v+f-e);
    }
  },
  s8Elevation:{
    title:"Draw a scale view of a building",
    fields:[["Width (m)",1,24,1],["Depth (m)",1,30,1],["Wall height (m)",0,16,1],["Roof rise (m)",0,12,1],["Metres per centimetre",1,10,1],["Turn (°)",0,359,1],["View",1,3,1]],
    guide:["The ridge runs from front to back. Set the wall height to zero for a triangular prism or the roof rise to zero for a flat roof. Keep some height.",
      "Rotate to inspect the 3D shape. Choose a fixed view and predict its dimensions in centimetres. Each grid interval represents 1 cm on paper. Use the dimensions to draw your own copy.",
      "Change the scale. Which lengths change on paper and which measurements stay fixed in the building?"],
    result:v=>{
      const a=elevation(v);
      if(!a)return "Add wall height or a roof rise";
      return viewNames[v[6]]+" · "+a.shape+" · "+Number(a.width.toFixed(3))+" by "+Number(a.height.toFixed(3))+" cm"+(a.ridge?" · ridge visible":a.eaves?" · eaves visible":"");
    }
  },
  s8HiddenTower:{
    title:"Change a stack without changing a view",
    fields:[["Front middle height",0,4,1],["Turn (°)",0,359,1],["View",0,3,1]],
    guide:["The front row has heights 4, x, 1. The back row has heights 1, 4, 3. There are no spaces underneath the cubes.",
      "Change x from 1 to 4. Rotate and compare front, right and top views. In the right view the front row appears on the left.",
      "Why do different numbers of cubes give the same three outlines? What changes at x = 0?"],
    result:v=>{
      const {count,front,side,areas}=blockViews(hiddenConfig(v));
      return count+" cubes · front "+front.join(", ")+" · right "+side.join(", ")+" · plan "+areas[2]+" squares";
    }
  }
};
export const isSolidViews8Model=(m:string):m is SolidViews8Model=>Object.hasOwn(solidViews8Labs,m);
