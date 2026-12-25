import type {Activity} from "./public-activities";
import {add,subtract,times,shapeAt,enlarge,showPoint,type Point} from "./public-simple-plane-transformations-tools";
import {shareText8} from "./public-s8-sharing-in-a-ratio-tools";

export type EnlargeShapes8Model="s8RaySteps"|"s8CentreRays"|"s8ScaleTest";
export function expansion8([x,y,u,v,k,shape]:number[],find=false){
  const source:Point=[x,y],given:Point=[u,v];
  const centre=find?add(source,times(subtract(source,given),1/(k-1))):given;
  const original=shapeAt(x,y,shape),image=original.map(p=>enlarge(p,centre,k));
  const fixed=original.filter(p=>p[0]===centre[0]&&p[1]===centre[1]).length;
  return {centre,original,image,fixed};
}
export function compareScale8([w,h,u,v]:number[]){
  return {width:shareText8(u,w),height:shareText8(v,h),same:w*v===u*h};
}
const coord=(name:string):[string,number,number,number]=>[name,-10,10,1];
const lengths=(name:string):[string,number,number,number]=>[name,1,30,1];
const signed=(n:number,d:number)=>(n<0?"−":"")+shareText8(Math.abs(n),d);
const start=[coord("A x"),coord("A y")];
const controls:[string,number,number,number][]=[["Scale factor",2,5,1],["Shape",0,3,1],["Show rays",0,1,1]];
export const enlargeShapes8Labs:Record<EnlargeShapes8Model,Activity>={
  s8RaySteps:{
    title:"Step out from a centre",
    fields:[...start,coord("Centre x"),coord("Centre y"),...controls],
    guide:["Start with the centre on a vertex or outside the object. Count the steps from the centre to A.",
      "Show the rays. The small dots along the ray through A mark repeated copies of its original displacement. Increase the factor by one.",
      "Move the centre to A. Explain why A stays fixed and why every side scales by the same factor."],
    result:v=>{const {image,fixed}=expansion8(v);return "A′ "+showPoint(image[0])+" · fixed vertices "+fixed}
  },
  s8CentreRays:{
    title:"Find where the rays meet",
    fields:[...start,coord("A′ x"),coord("A′ y"),...controls],
    guide:["The factor is known. Count the intervals between A and A′. There is one fewer interval than the scale factor.",
      "Extend the lines through corresponding vertices. Use the factor even if two lines coincide.",
      "Keep both points and change the factor. Compare the new centre with the old one. Why does it move towards A?"],
    result:([x,y,u,v,k])=>"Centre ("+signed(k*x-u,k-1)+", "+signed(k*y-v,k-1)+")"
  },
  s8ScaleTest:{
    title:"Test two side ratios",
    fields:[lengths("Original width"),lengths("Original height"),lengths("Image width"),lengths("Image height")],
    guide:["The rectangles have corresponding horizontal sides. Predict a factor from their widths.",
      "Check the heights. Try to change only the image height until both ratios are equal.",
      "Why must one scale factor work for every corresponding side? Distinguish a similar rectangle from a wider stretch."],
    result:v=>{const {width,height,same}=compareScale8(v);return "Width × "+width+" · height × "+height+" · "+(same?"same ratio":"different ratios")}
  }
};
export const isEnlargeShapes8Model=(m:string):m is EnlargeShapes8Model=>Object.hasOwn(enlargeShapes8Labs,m);
