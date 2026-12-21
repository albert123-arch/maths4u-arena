import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {approx,piTerm,turnField} from "./public-perimeter-tools";

export type SolidsModel="svBox"|"svPrism"|"svChannel"|"svCylinder"|"svPyramid"|"svCone"|"svSphere"|"svJoin"|"svCut";
const length=(name:string):Limit=>[name,1,40,1];
const radius=length("Radius"),height=length("Height");
const measures=(v:number,a:number,e="")=>"Volume ≈ "+approx(v)+" cubic units · surface ≈ "+approx(a)+" square units."+e;
export function solidMeasures(model:SolidsModel,[a,b,c,d]:number[]){
  switch(model){
    case "svBox":return {volume:a*b*c,area:(2-d)*a*b+2*c*(a+b)};
    case "svPrism":return {volume:a*b*c/2,area:a*b+c*(a+b+Math.hypot(a,b))};
    case "svChannel":return {volume:(a+b)*c*d/2,area:(a+b)*c+(a+b+2*Math.hypot(c,(a-b)/2))*d};
    case "svPyramid":return {volume:a*a*b/3,area:a*a+2*a*Math.hypot(a/2,b)};
    case "svCylinder":return {volume:Math.PI*a*a*b,area:Math.PI*a*(2*b+c*a)};
    case "svCone":return {volume:Math.PI*a*a*b/3,area:Math.PI*a*(a+Math.hypot(a,b))};
    case "svSphere":return {volume:Math.PI*a**3*(b?2:4)/3,area:Math.PI*a*a*(b?3:4)};
    case "svJoin":return {volume:Math.PI*a*a*(b+2*c*a/3),area:Math.PI*a*(2*b+(2+c)*a)};
    case "svCut":return {volume:Math.PI*c*(a*a+a*(a+b)+(a+b)**2)/3,area:Math.PI*(a*a+(a+b)**2+(2*a+b)*Math.hypot(b,c))};
  }
}
function result(model:SolidsModel,v:number[],extra=""){
  const {volume,area}=solidMeasures(model,v);
  return measures(volume,area,extra);
}
export const solidsLabs:Record<SolidsModel,Activity>={
  svBox:{title:"Lift the lid",fields:[length("Width"),length("Depth"),height,["Open top",0,1,1],turnField],
    guide:["Pair opposite faces on the net.","Remove the lid. Predict which product disappears.","Does removing a face change the capacity at the brim?"],
    result:v=>result("svBox",v,v[3]?" Five faces.":" Six faces.")},
  svPrism:{title:"Slide a triangular section",fields:[length("Base"),height,length("Length"),turnField],
    guide:["Find the area of the triangular end.","Compare the three widths of the side panels with the sides of that triangle.","Double only the length. Which faces are unchanged?"],
    result:v=>result("svPrism",v," End area = "+v[0]*v[1]/2+".")},
  svChannel:{title:"Follow the water",fields:[["Lower width",.1,10,.1],["Upper width",.1,10,.1],["Depth",.1,10,.1],length("Length"),turnField],
    guide:["Mark both parallel sides of the trapezium.","Keep their sum and the depth fixed. How does changing the slope affect the area?","Double the length and compare the volume with the initial one."],
    result:v=>"Cross-section ≈ "+approx((v[0]+v[1])*v[2]/2)+" square units · volume ≈ "+approx(solidMeasures("svChannel",v).volume)+" cubic units."},
  svCylinder:{title:"Unroll the wrapper",fields:[radius,height,["Discs",0,2,1],turnField],
    guide:["Estimate the rectangle width from the circular rim.","Include zero, one or both discs.","Compare enclosed capacity at the same dimensions. For a sleeve use the volume of the cylindrical space."],
    result:([r,h,d])=>"Volume = "+piTerm(r*r*h)+" cubic units · surface = "+piTerm(r*(2*h+d*r))+" square units."},
  svPyramid:{title:"Two pyramid heights",fields:[length("Base side"),height,turnField],
    guide:["Trace the vertical height from the apex.","Compare it with the slant height to the midpoint of a base edge.","Use four triangular faces for area. Which height gives the volume?"],
    result:v=>result("svPyramid",v," Face height ≈ "+approx(Math.hypot(v[0]/2,v[1]))+".")},
  svCone:{title:"From axis to slope",fields:[radius,height,turnField],
    guide:["Sketch the axis and one radius in the circular base.","Find the slant length from this right triangle.","Compare with a cylinder of the same height and radius."],
    result:v=>result("svCone",v," Slant ≈ "+approx(Math.hypot(v[0],v[1]))+" · volume = "+piTerm(v[0]**2*v[1],3)+".")},
  svSphere:{title:"Cut at the equator",fields:[radius,["Half",0,1,1],turnField],
    guide:["Follow the highlighted meridian as you turn the ball.","Halve the volume and compare the two curved areas.","Include the new flat disc when measuring the surface of the half-ball."],
    result:([r,half])=>"Volume = "+piTerm((half?2:4)*r**3,3)+" cubic units · total surface = "+piTerm((half?3:4)*r*r)+" square units."},
  svJoin:{title:"Build a capsule",fields:[radius,length("Barrel length"),["Domes",1,2,1],turnField],
    guide:["Identify the join between a hemisphere and the cylinder.","Add the second hemisphere. Which flat end disappears?","Predict how much surface the second dome adds overall."],
    result:([r,h,n])=>"Volume = "+piTerm(3*r*r*h+2*n*r**3,3)+" cubic units · exposed surface = "+piTerm(2*r*h+(2+n)*r*r)+" square units."},
  svCut:{title:"Slice a cone · Extended",fields:[length("Top radius"),length("Radius increase"),height,turnField],
    guide:["Extend the sides to imagine the missing tip.","Use similar triangles to recover the removed cone’s height.","Subtract volumes. Include both exposed discs for the closed surface."],
    result:v=>result("svCut",v," Removed height ≈ "+approx(v[0]*v[2]/v[1])+".")}
};
export const isSolidsModel=(m:string):m is SolidsModel=>Object.hasOwn(solidsLabs,m);
