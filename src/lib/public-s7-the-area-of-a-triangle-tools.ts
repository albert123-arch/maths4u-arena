import type {Activity} from "./public-activities";

export function baseProof([b,h,x]:number[]){
  const left=Math.min(0,x),right=Math.max(b,x);
  const excess=(right-left-b)*h/2;
  return {left,right,excess,whole:(right-left)*h/2,area:b*h/2};
}
export function roofShape([width,wall,rise,cut]:number[]){
  const rectangle=width*wall,triangle=width*rise/2;
  const area=cut?rectangle+width*rise-triangle:rectangle+triangle;
  return {rectangle,triangle,area};
}

export type TriangleMeasureModel="s7BaseProof"|"s7RoofCut";
export const triangleMeasureLabs:Record<TriangleMeasureModel,Activity>={
  s7BaseProof:{title:"Move the vertex, keep the height",
    fields:[["Base",1,24,0.5],["Perpendicular height",1,18,0.5],["Vertex position from left end",-10,30,0.5],["Show right triangles",0,1,1]],
    guide:["The base runs from A to B. Move C sideways. The dashed height meets the line through the base at a right angle, even outside the triangle.",
      "Place C above A. Show the rectangle and its diagonal. Move C between the ends and explain why the two right triangles each fill half of their own rectangle.",
      "Move C beyond B. How could subtracting a small right triangle from a larger one give the same rule?"],
    result:v=>"Half of "+v[0]+" × "+v[1]+" = "+baseProof(v).area+" square units"
  },
  s7RoofCut:{title:"Add a roof or cut out a notch",
    fields:[["Width",2,24,1],["Lower rectangle height",1,18,1],["Height of top strip",1,12,1],["Roof or notch",0,1,1],["Show enclosing rectangle",0,1,1]],
    guide:["The dotted join across the figure is the top of the lower rectangle. Find its area first.",
      "Add a triangular roof or start with a taller rectangle and remove a triangle of the same size. Compare the areas left.",
      "Reveal the enclosing rectangle. Can you justify your comparison by moving the two small corners?"],
    result:v=>{const a=roofShape(v);return "Triangle "+a.triangle+" · shape "+a.area+" square units";}
  }
};
export const isTriangleMeasureModel=(m:string):m is TriangleMeasureModel=>Object.hasOwn(triangleMeasureLabs,m);
