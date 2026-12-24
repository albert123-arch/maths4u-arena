import type {Activity} from "./public-activities";
import {shapeAt,showPoint,type Point} from "./public-simple-plane-transformations-tools";
export function mirrorAcross([x,y,axis,shape,vertex]:number[]){
  const object=shapeAt(x,y,shape),index=(vertex-1)%object.length;
  const image:Point[]=object.map(([u,w])=>axis?[0-u,w]:[u,0-w]);
  const p=object[index],q=image[index],gap=Math.abs(p[1-axis]);
  return {object,image,index,p,q,gap,fixed:object.filter(v=>v[1-axis]===0).length};
}
export type AxisMirrorModel="s7AxisMirror";
export const axisMirrorLabs:Record<AxisMirrorModel,Activity>={
  s7AxisMirror:{title:"Match equal gaps to the mirror",
    fields:[["Corner A x",-5,5,1],["Corner A y",-5,5,1],["Mirror x-axis or y-axis",0,1,1],["Point, triangle, rectangle or arrow",0,3,1],["Vertex number",1,7,1],["Reveal image",0,1,1]],
    guide:["Each square is one unit. The heavy line is the mirror. Count the shortest distance from the selected corner to the mirror. Vertex numbers wrap around the shape.",
      "Predict the matching point the same distance beyond the axis. Show the image, then step around the vertices to check all corresponding pairs.",
      "Switch axes. Which coordinate stays fixed each time? Put a vertex on the mirror and explain what happens to that vertex and to the shape."],
    result:v=>{const g=mirrorAcross(v);return "ABCDEFG"[g.index]+"′ "+showPoint(g.q)+" · gap to mirror "+g.gap+" · fixed vertices "+g.fixed;}
  }
};
export const isAxisMirrorModel=(m:string):m is AxisMirrorModel=>Object.hasOwn(axisMirrorLabs,m);
