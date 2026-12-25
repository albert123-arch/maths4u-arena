import type {Activity} from "./public-activities";

export type AreaTrapezium8Model="s8SlideTriangle"|"s8DoubleTrap"|"s8TargetArea";
const clean=(x:number)=>Number(x.toFixed(6));
export function trapezium8([b,a,h]:number[]){
  const mean=(a+b)/2;
  return {mean,area:mean*h,twice:(a+b)*h};
}
export function areaTarget8(v:number[]){
  const {area,mean}=trapezium8(v);
  return {area,missing:clean(v[3]/mean),gap:clean(area-v[3])};
}
const widths:Activity["fields"]=[["Bottom length",1,30,.5],["Top length",1,30,.5],["Perpendicular height",1,24,.5]];
export const areaTrapezium8Labs:Record<AreaTrapezium8Model,Activity>={
  s8SlideTriangle:{
    title:"Cut and move the end triangle",
    fields:[["Base",1,30,.5],["Perpendicular height",1,24,.5],["Lean as % of base",0,100,10],["Distance moved as % of base",0,100,5]],
    guide:["Keep the base and height fixed. Tilt the parallelogram and predict which measurements change.",
      "Move the copper triangle all the way to the right. Its vertical edge now completes a rectangle. The triangle can overlap the shape while you move it.",
      "Compare three different tilts. Explain why each finished rectangle has the same area as the original parallelogram."],
    result:([b,h])=>"Rectangle "+b+" × "+h+" · area "+b*h+" square units"
  },
  s8DoubleTrap:{
    title:"Two copies of a trapezium",
    fields:[...widths,["Offset across spare width (%)",0,100,10],["Single, split, pair or mean",0,3,1]],
    guide:["Identify the parallel sides. Slide the shorter edge along the space above or below the longer one.",
      "Split the shape into a rectangle and triangles. Join a rotated copy along the right edge. Trace the base of the new parallelogram.",
      "Show the rectangle of equal area. Explain why its width is the mean of the two parallel lengths, even if the trapezium has no line of symmetry."],
    result:v=>{const p=trapezium8(v);return "Pair "+p.twice+" · mean width "+p.mean+" · one area "+p.area}
  },
  s8TargetArea:{
    title:"Find the missing measurement",
    fields:[...widths,["Target area",1,720,.25],["Show equal-area rectangle",0,1,1]],
    guide:["The target is in square units. Predict the height needed with the two parallel sides fixed.",
      "Move the height until the top edge reaches the dashed target line. Show the rectangle with the same mean width and the target area.",
      "Keep the target fixed. Explain how you can change both parallel sides without changing the required height. Some exact heights lie between slider steps."],
    result:v=>{const p=areaTarget8(v);return "Current area "+p.area+" · required height ≈ "+p.missing+" · area minus target "+p.gap}
  }
};
export const isAreaTrapezium8Model=(m:string):m is AreaTrapezium8Model=>Object.hasOwn(areaTrapezium8Labs,m);
