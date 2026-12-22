import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {approx,rad} from "./public-right-triangle-ratios-tools";
import type {Mesh,Point3} from "./public-solid-view";

export type TrigProblemsModel="tpGate"|"tpHeight"|"tpSlice"|"tpFan";
export function bridge([length,angle]:number[]){
  const reach=length*Math.cos(angle*rad),rise=length*Math.sin(angle*rad);
  return {reach,rise,gap:2*(length-reach)};
}
export function observer([run,angle,eye]:number[]){
  const rise=run*Math.tan(angle*rad);
  return {rise,height:eye+rise,distance:Math.hypot(run,rise)};
}
export function pyramid([side,h,diagonal]:number[]){
  const x=side/2,y=-h/2;
  const top:Point3=[0,-y,0],centre:Point3=[0,y,0],end:Point3=[x,y,diagonal?x:0];
  const mesh:Mesh={points:[[-x,y,-x],[x,y,-x],[x,y,x],[-x,y,x],top],faces:[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]]};
  const run=Math.hypot(end[0],end[2]);
  return {mesh,top,centre,end,run,slant:Math.hypot(h,run),angle:Math.atan2(h,run)/rad};
}
export function fan([n,length,bySide]:number[]){
  const theta=Math.PI/n,r=bySide?length/(2*Math.sin(theta)):length;
  const a=r*Math.cos(theta),side=bySide?length:2*r*Math.sin(theta);
  return {r,a,side,area:n*a*side/2,theta:180/n};
}
const flag=(label:string):Limit=>[label,0,1,1];
const size=(label:string):Limit=>[label,1,100,0.1];
export const trigProblemsLabs:Record<TrigProblemsModel,Activity>={
  tpGate:{
    title:"Raise the two bridge leaves",fields:[size("Length per leaf"),["Opening angle",0,90,1],flag("Drop perpendiculars")],
    guide:["Two equal leaves meet when flat. Predict the opening as they rise.","Change the angle. Drop perpendiculars from the tips to see what is left of the two horizontal projections.","What happens to the rise and the gap when both leaves stand upright?"],
    result:v=>{const p=bridge(v);return "Rise "+approx(p.rise)+" · reach per leaf "+approx(p.reach)+" · gap "+approx(p.gap);}
  },
  tpHeight:{
    title:"Raise the observation point",fields:[size("Horizontal run"),["Elevation",1,89,1],["Eye height",0,10,0.1],flag("Upper horizontal")],
    guide:["Predict what changes if the observation point is raised with the run and angle fixed.","Compare the vertical rise above eye level and total height. Show the horizontal through the top.","What is the angle of depression back to the observer?"],
    result:v=>{const p=observer(v);return "Rise "+approx(p.rise)+" · height "+approx(p.height)+" · sight line "+approx(p.distance);}
  },
  tpSlice:{
    title:"Cut through a square pyramid",fields:[size("Base side"),size("Vertical height"),flag("Through corner"),["Rotation",0,359,1],flag("Flat section")],
    guide:["Pick a line from the apex to a side midpoint or a corner. Predict the length of its projection onto the base.","Drag to turn. Switch sections, then open a true-size sketch of the highlighted right triangle.","Why is the angle with the base smaller for the edge to a corner?"],
    result:v=>{const p=pyramid(v);return "Run "+approx(p.run)+" · slope length "+approx(p.slant)+" · angle "+approx(p.angle)+"°";}
  },
  tpFan:{
    title:"Split a regular polygon",fields:[["Number of sides",3,48,1],size("Known length"),flag("Use side length"),flag("Show all sectors")],
    guide:["Join the centre to the ends of one side. Bisect the central angle.","Switch between a given radius and a given side. Count the equal triangles before using the area of one.","What changes as you add more sides while keeping the radius fixed?"],
    result:v=>{const p=fan(v);return "Radius "+approx(p.r)+" · side "+approx(p.side)+" · apothem "+approx(p.a)+" · area "+approx(p.area);}
  }
};
export const isTrigProblemsModel=(model:string):model is TrigProblemsModel=>Object.hasOwn(trigProblemsLabs,model);
