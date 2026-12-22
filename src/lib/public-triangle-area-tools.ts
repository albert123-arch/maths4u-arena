import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {sinD} from "./public-triangle-rules-tools";
import {approx,rad} from "./public-right-triangle-ratios-tools";

export type TriangleAreaModel="taAltitude"|"taSplit"|"taCross";
export function altitude([base,arm,angle]:number[]){
  const x=arm*Math.cos(angle*rad),height=arm*sinD(angle);
  return {x,height,area:base*height/2};
}
export function splitArea([base,left,A,right,B]:number[]){
  const first=altitude([base,left,A]),second=altitude([base,right,B]);
  return {first,second,total:first.area+second.area};
}
export function diagonals([p,q,angle,x,y]:number[]){
  const l=p*x/100,r=p-l,u=q*y/100,v=q-u,s=sinD(angle)/2;
  return {l,r,u,v,pieces:[l*u*s,r*u*s,r*v*s,l*v*s],area:p*q*s};
}
const size=(label:string):Limit=>[label,1,100,0.1];
const angle=(label:string):Limit=>[label,1,179,1];
const toggle=(label:string):Limit=>[label,0,1,1];
export const triangleAreaLabs:Record<TriangleAreaModel,Activity>={
  taAltitude:{
    title:"Swing a side and trace its height",fields:[size("Base AB"),size("Arm AC"),angle("Angle BAC"),toggle("Drop height")],
    guide:["Keep AB horizontal. Predict the perpendicular height when the arm is vertical.","Drop the height, then reflect the angle in 90°. Watch where the perpendicular meets the extended base.","Why can the same area come from an acute angle or its supplement?"],
    result:v=>{const {area,height}=altitude(v);return "Height ≈ "+approx(height)+" · area ≈ "+approx(area)+" · maximum "+approx(v[0]*v[1]/2);}
  },
  taSplit:{
    title:"Share a diagonal",fields:[size("Diagonal AB"),size("Upper arm AC"),angle("Upper angle BAC"),size("Lower arm AD"),angle("Lower angle BAD"),toggle("Both heights")],
    guide:["C and D lie on opposite sides of the common diagonal AB. Find the included angle in each triangle.","Drop both heights and move the lower arm. Compare the sum of the two areas with half the base times the combined height.","If the arms are equal and the angles supplementary, why are the areas equal?"],
    result:v=>{const a=splitArea(v);return "Upper ≈ "+approx(a.first.area)+" · lower ≈ "+approx(a.second.area)+" · total ≈ "+approx(a.total);}
  },
  taCross:{
    title:"Slide the crossing point",fields:[size("Diagonal AB"),size("Diagonal CD"),angle("Angle BOC"),["AO as % of AB",5,95,5],["CO as % of CD",5,95,5],toggle("Four pieces")],
    guide:["Fix the lengths of both diagonals and their crossing angle. Predict the total area.","Reveal the four parts. Slide O along each diagonal and compare the changing areas.","Which sines appear in opposite and adjacent pairs? Why does the total stay the same?"],
    result:v=>{const p=diagonals(v);return "Area ≈ "+approx(p.area)+" · sum of parts ≈ "+approx(p.pieces.reduce((x,y)=>x+y,0));}
  }
};
export const isTriangleAreaModel=(m:string):m is TriangleAreaModel=>Object.hasOwn(triangleAreaLabs,m);
