import type {Activity} from "./public-activities";

import type {Mesh,Point3} from "./public-solid-view";

export function prismMesh(b:number,h:number,length:number):Mesh{
  const points:Point3[]=[];
  for(const z of [length/2,-length/2]){
    points.push([-b/3,-h/3,z],[2*b/3,-h/3,z],[-b/3,2*h/3,z]);
  }
  return {points,faces:[[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]]};
}
export function prismSize([b,h,length,,box]:number[]){
  const area=b*h/(box?1:2);
  return {area,volume:area*length};
}
export function termValues([x,a,p,b,c]:number[]){
  const power=x**p||0;
  return {power,first:a*power||0,second:b*x||0,total:a*power+b*x+c||0};
}
export function heightReading([feet,inches]:number[]){
  const total=12*feet+inches;
  return {total,cm:Math.round(254*total)/100,estimate:total*2.5};
}
export type ApplyFormulaeModel="s8Prism"|"s8Substitute"|"s8Height";
export const applyFormulaeLabs:Record<ApplyFormulaeModel,Activity>={
  s8Prism:{title:"Compare a prism with its box",
    fields:[["End base",1,20,1],["End height",1,20,1],["Length",1,30,1],["Turn (°)",0,359,1],["Complete the box",0,1,1],["Show measures",0,1,1]],
    guide:["Drag to turn the solid. Face the end to identify the base and the perpendicular height. The length between the two ends is a separate measure.",
      "Calculate the end area and multiply by the length. Fill the matching box and compare both volumes.",
      "Double the length only. Explain the effect on the volume and on the cross-section. Does rotating the model affect either answer?"],
    result:v=>{const {area,volume}=prismSize(v);return "End area "+area+" · volume "+volume;}},
  s8Substitute:{title:"Check one term at a time",
    fields:[["Input x",-15,15,1],["First coefficient",-10,10,1],["Power",2,3,1],["Linear coefficient",-12,12,1],["Constant",-60,60,1],["Show steps",0,1,1]],
    guide:["Replace x with a number in brackets. Calculate the power before multiplying by its coefficient.",
      "Compute the two variable terms separately. Add the signed constant once. Reveal the steps.",
      "Reverse the sign of x. Predict which terms change when the power is two. Repeat with a cube."],
    result:v=>{const {first,second,total}=termValues(v);return "Terms "+first+", "+second+", "+v[4]+" · total "+total;}},
  s8Height:{title:"Measure one height on two scales",
    fields:[["Whole feet",0,8,1],["Additional inches",0,11,1],["Show centimetres",0,1,1]],
    guide:["Each foot contains 12 inches. Find the whole number of inches before converting to centimetres.",
      "Estimate using 2.5 centimetres per inch. Compare with the exact conversion of 2.54 centimetres per inch.",
      "Predict how the gap changes when you add one foot. Explain the change using the difference per inch."],
    result:v=>{const {total,cm,estimate}=heightReading(v);return total+" in · "+cm+" cm · estimate "+estimate+" cm";}}
};
export const isApplyFormulaeModel=(m:string):m is ApplyFormulaeModel=>Object.hasOwn(applyFormulaeLabs,m);
