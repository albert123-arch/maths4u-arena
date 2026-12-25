import type {Activity} from "./public-activities";
import type {Point} from "./public-simple-plane-transformations-tools";
import {value} from "./public-fractions-tools";

export function divideLine9([x,y,u,v,d,i]:number[]){
  const point=(j:number):Point=>[x+(u-x)*j/d,y+(v-y)*j/d];
  const joins=Array.from({length:Math.min(40,Math.max(i,d)-Math.min(i,0)+1)},(_,j)=>point(j+Math.min(i,0)));
  const label=(j:number)=>"("+value(x*d+(u-x)*j,d)+", "+value(y*d+(v-y)*j,d)+")";
  return {joins,point,label,report:"One step ("+value(u-x,d)+", "+value(v-y,d)+") · point "+label(i)};
}
export function shrinking9([a,n]:number[]){
  const corner=(i:number):Point=>[a/2**i,2*a*(1-1/2**i)];
  const squares=Array.from({length:n},(_,i)=>({width:a/2**i,base:corner(i)[1]}));
  const [x,y]=corner(n);
  return {squares,corner,report:"Next lower right ("+x+", "+y+") · current height "+y};
}
export function kitePoints9([x,y,r,h,k]:number[]){
  const vertices:Point[]=[[x,y+h],[x+r,y],[x,y-k],[x-r,y]];
  return {vertices,report:"Crossing ("+x+", "+y+") · left vertex ("+(x-r)+", "+y+")"};
}
export type Segments9Model="s9DivideLine"|"s9ShrinkTower"|"s9KitePoints";
export const segments9Labs:Record<Segments9Model,Activity>={
  s9DivideLine:{
    title:"Walk equal signed steps",
    fields:[["A x",-15,15,1],["A y",-15,15,1],["B x",-15,15,1],["B y",-15,15,1],["Equal parts from A to B",1,12,1],["Step index from A",-6,26,1],["Show projections",0,1,1],["Show coordinates",0,1,1]],
    guide:["A is at step zero. Use the number of equal gaps from A to B to split each coordinate change.",
      "Choose a step between the endpoints. Trace its two coordinates. Compare the distances on each side of it.",
      "Pass B or use a negative index to extend the same straight line. If A and B coincide there is no direction to extend."],
    result:v=>divideLine9(v).report
  },
  s9ShrinkTower:{
    title:"Stack shrinking squares",
    fields:[["Initial side",2,32,2],["Squares drawn",1,7,1],["Join lower right corners",0,1,1],["Show next point",0,1,1]],
    guide:["Align the left edges on the vertical axis. Begin at the origin and halve every new side.",
      "Follow the lower right corner of each square. Compare its horizontal movement with its vertical rise.",
      "Mark the next corner after the final square. How close does the height get to twice the first side?"],
    result:v=>shrinking9(v).report
  },
  s9KitePoints:{
    title:"Reflect the missing vertex",
    fields:[["Axis x",-8,8,1],["Crossing y",-8,8,1],["Half width",1,10,1],["Height above",1,9,1],["Depth below",1,9,1],["Complete shape",0,1,1]],
    guide:["The vertical diagonal lies on a line of symmetry. Trace the horizontal line from the right vertex.",
      "Reflect the right vertex in the axis. Check the midpoint of the two opposite points.",
      "Compare the two parts of the vertical diagonal. Is the crossing necessarily its midpoint too?"],
    result:v=>kitePoints9(v).report
  }
};
export const isSegments9Model=(m:string):m is Segments9Model=>Object.hasOwn(segments9Labs,m);
