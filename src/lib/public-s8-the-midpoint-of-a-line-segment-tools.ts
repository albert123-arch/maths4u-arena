import type {Activity} from "./public-activities";
import {add,subtract,times,showPoint,type Point} from "./public-simple-plane-transformations-tools";
export type MidpointSegment8Model="s8HalfStep"|"s8ThreeSides"|"s8TestDiagonals"|"s8RecoverEnd";
export function middle8(p:Point,q:Point){return times(add(p,q),.5)}
export function halfStep8([x,y,u,v]:number[],recover=false){
  const p:Point=[x,y],given:Point=[u,v],q=recover?subtract(times(given,2),p):given;
  return {p,q,m:middle8(p,q),step:times(subtract(q,p),.5)};
}
export function sides8([x,y,u,v,w,z]:number[]){
  const vertices:Point[]=[[x,y],[u,v],[w,z]];
  const mids=vertices.map((p,i)=>middle8(p,vertices[(i+1)%3]));
  const flat=(u-x)*(z-y)===(v-y)*(w-x);
  return {vertices,mids,flat};
}
export function diagonals8([x,y,a,b,h,k,e,f]:number[]){
  const p:Point=[x,y],q:Point=[x+a,y+b],r:Point=[x+a+h+e,y+b+k+f],t:Point=[x+h,y+k];
  const first=middle8(p,r),second=middle8(q,t);
  const same=first[0]===second[0]&&first[1]===second[1];
  return {vertices:[p,q,r,t],first,second,same};
}
const coord=(name:string):[string,number,number,number]=>[name,-20,20,.5];
const points=[coord("A x"),coord("A y"),coord("B x"),coord("B y")];
export const midpointSegment8Labs:Record<MidpointSegment8Model,Activity>={
  s8HalfStep:{
    title:"Compare three midpoint methods",
    fields:[...points,["View",0,2,1]],
    guide:["Estimate the halfway point by eye. Find the horizontal and vertical changes from A to B.",
      "Show equal steps, then project the midpoint onto the axes. Compare with the mean of each coordinate pair.",
      "Try endpoints on opposite sides of zero. When is a mean easier than counting squares?"],
    result:v=>{const {step,m}=halfStep8(v);return "Half-step "+showPoint(step)+" · midpoint "+showPoint(m)}
  },
  s8ThreeSides:{
    title:"Join the three midpoints",
    fields:[...points,coord("C x"),coord("C y"),["Join midpoints",0,1,1]],
    guide:["Find each midpoint in order round triangle ABC starting at AB.",
      "Join the three halfway points. Move one vertex and track the two midpoints it affects.",
      "Compare the horizontal and vertical changes along a side of the inner triangle with those on the opposite outer side."],
    result:v=>{const {mids,flat}=sides8(v);return (flat?"Collinear · ":"AB, BC, CA · ")+mids.map(showPoint).join(" · ")}
  },
  s8TestDiagonals:{
    title:"Do the diagonals bisect each other?",
    fields:[coord("A x"),coord("A y"),["AB across",3,10,1],["AB up",-1,1,1],["AD across",-2,2,1],["AD up",4,10,1],["C offset across",-1,1,1],["C offset up",-1,1,1]],
    guide:["Begin with both offsets at zero. Predict the midway point of each diagonal.",
      "Move only corner C, then compare the two midpoint markers. Restore the common midpoint.",
      "Explain why shifting one endpoint by one square moves the midpoint by half a square."],
    result:v=>{const {first,second,same}=diagonals8(v);return "AC "+showPoint(first)+" · BD "+showPoint(second)+(same?" · same midpoint":" · different midpoints")}
  },
  s8RecoverEnd:{
    title:"Repeat the displacement",
    fields:[coord("A x"),coord("A y"),coord("M x"),coord("M y"),["Reveal B",0,1,1]],
    guide:["A is an endpoint and M is halfway. Predict the change from A to M.",
      "Repeat that change from M to locate B. Reveal the point and move M while keeping A fixed.",
      "Use the mean of the endpoints to check your construction. How far does B move when M moves one unit?"],
    result:v=>{const {step,q}=halfStep8(v,true);return "Repeat "+showPoint(step)+" · endpoint "+showPoint(q)}
  }
};
export const isMidpointSegment8Model=(m:string):m is MidpointSegment8Model=>Object.hasOwn(midpointSegment8Labs,m);
