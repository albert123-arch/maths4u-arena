import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {boxMesh} from "./public-solid-view";
import {approx,rad} from "./public-right-triangle-ratios-tools";

export type SpatialTrigModel="stBox"|"stPole";
export const planeNames=["Floor","Width × height wall","Depth × height wall"];
export function projection([x,z,h,plane]:number[],pole=false){
  const mesh=boxMesh(x,h,z),face=pole?0:plane;
  const start=mesh.points[pole?1:0],top=mesh.points[pole?6:7],foot=mesh.points[pole?4:[5,3,6][face]];
  const distance=(a:number[],b:number[])=>Math.hypot(...a.map((p,i)=>p-b[i]));
  const run=distance(start,foot),normal=distance(foot,top),length=distance(start,top);
  return {mesh,start,foot,top,run,normal,length,angle:Math.atan2(normal,run)/rad};
}
const size=(name:string):Limit=>[name,1,100,0.1];
const turn:Limit=["Rotation",0,359,1],flat:Limit=["True shape",0,1,1];
function report(v:number[],pole=false){
  const p=projection(v,pole);
  return (pole?"Ground":planeNames[v[3]])+" · projection "+approx(p.run)+" · perpendicular "+approx(p.normal)+
    " · "+(pole?"wire ":"diagonal ")+approx(p.length)+" · angle "+approx(p.angle)+"°";
}
export const spatialTrigLabs:Record<SpatialTrigModel,Activity>={
  stBox:{
    title:"Project a space diagonal",fields:[size("Width"),size("Depth"),size("Height"),["Plane",0,2,1],turn,flat],
    guide:["A is a lower corner and P the opposite upper corner. Choose a plane through A. Drop the perpendicular PF to that plane.","Rotate to see the projection AF and reveal the true shape. Which two lengths determine AF?","Switch planes. Why does the length AP stay fixed when the angle PAF changes?"],
    result:v=>report(v)
  },
  stPole:{
    title:"Anchor a flagpole",fields:[size("Anchor east (m)"),size("Anchor north (m)"),size("Pole height (m)"),turn,flat],
    guide:["The foot F of a vertical pole is on level ground. A is the ground anchor and P the top of the pole.","Turn the model until you can see both ground offsets. Open the true shape to compare the taut wire with its shadow AF.","Move the anchor farther east. What happens to the angle at A if the pole height stays fixed?"],
    result:v=>report(v,true)
  }
};
export const isSpatialTrigModel=(m:string):m is SpatialTrigModel=>Object.hasOwn(spatialTrigLabs,m);
