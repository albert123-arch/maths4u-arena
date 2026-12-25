import type {Activity} from "./public-activities";
import {add,subtract,times,turn,shapeAt,showPoint,type Point} from "./public-simple-plane-transformations-tools";

export type Rotating8Model="s8RotationSweep"|"s8RotationHunt";
export function rotate8(p:Point,o:Point,degrees:number):Point{
  if(degrees%90===0)return turn(p,o,degrees/90);
  const r=degrees*Math.PI/180,[x,y]=subtract(p,o);
  return add(o,[x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)]);
}
export function sweep8([x,y,h,k,a,cw,shape]:number[]){
  const start=shapeAt(x,y,shape),centre:Point=[h,k],angle=cw?-a:a;
  const image=start.map(p=>rotate8(p,centre,angle)),radius=Math.max(...start.map(p=>Math.hypot(...subtract(p,centre))));
  const rounded:Point=image[0].map(t=>Number(t.toFixed(2))) as Point;
  return {start,centre,angle,image,radius,rounded};
}
export function hunt8([x,y,u,v,mode]:number[]){
  const p:Point=[x,y],q:Point=[u,v],mid=times(add(p,q),.5);
  const [a,b]=subtract(mid,p);
  const centre=add(mid,mode===0?[-b,a]:mode===1?[b,-a]:[0,0]);
  return {p,q,centre,mid,angle:[90,-90,180][mode]};
}
const coord=(name:string):[string,number,number,number]=>[name,-12,12,.5];
export const rotating8Labs:Record<Rotating8Model,Activity>={
  s8RotationSweep:{
    title:"Turn a tracing around a pin",
    fields:[coord("Vertex A x"),coord("Vertex A y"),coord("Pin x"),coord("Pin y"),["Angle in degrees",0,360,5],["Clockwise",0,1,1],["Shape",0,3,1]],
    guide:["Place the pin and locate vertex A. Predict which way the first corner moves.",
      "Move the angle slowly. Trace the circle followed by A. Reverse the turn and compare at 90°, 180° and 270°.",
      "Explain why the point at the pin stays put and why two descriptions can give the same final image."],
    result:v=>{const g=sweep8(v);return "A′ "+showPoint(g.rounded)+" · "+v[4]+"° "+(v[5]?"clockwise":"anticlockwise")+" · centre "+showPoint(g.centre)}
  },
  s8RotationHunt:{
    title:"Find the pin from one pair",
    fields:[coord("A x"),coord("A y"),coord("A′ x"),coord("A′ y"),["Turn",0,2,1],["Reveal centre",0,1,1]],
    guide:["Join A to A′. For a half-turn, try the midpoint. For a quarter-turn, try the perpendicular bisector.",
      "Reveal the centre and switch turn direction. Compare the two equal radii and the angle between them.",
      "Explain how the same pair can have different centres. Which information makes the answer unique?"],
    result:v=>{const {centre,angle}=hunt8(v);return "Centre "+showPoint(centre)+" · "+(angle===180?"180°":angle===90?"90° anticlockwise":"90° clockwise")}
  }
};
export const isRotating8Model=(m:string):m is Rotating8Model=>Object.hasOwn(rotating8Labs,m);
