import type {Activity} from "./public-activities";
import {highestFactor} from "./public-equivalent-tools";

export function rimPoints(n:number,r:number){
  return Array.from({length:n},(_,i)=>[r*Math.sin(i*2*Math.PI/n),-r*Math.cos(i*2*Math.PI/n)]);
}
export function chordWalk([n,step,drawn]:number[]){
  const count=n/highestFactor(n,step),done=Math.min(count,drawn);
  const path=Array.from({length:done+1},(_,i)=>i*step%n);
  return {count,done,path,valid:step<n};
}
export function regularFacts(n:number){
  return {between:360/n,inside:180-360/n,parallel:n%2?0:n/2,vertex:n%2?n:n/2,edge:n%2?0:n/2};
}
const degrees=(x:number)=>(Number.isInteger(x)?"":"about ")+String(Number(x.toFixed(2)))+"°";
export type CirclesPolygonsModel="s7CircleSteps"|"s7PolygonFacts";
export const circlesPolygonsLabs:Record<CirclesPolygonsModel,Activity>={
  s7CircleSteps:{title:"Step around a circle",
    fields:[["Equal intervals",3,12,1],["Intervals per chord",1,6,1],["Chords drawn",0,12,1],["Show radii",0,1,1]],
    guide:["Start at the top point numbered 0. Read clockwise round the circle. Keep the step smaller than the number of intervals.",
      "Take one step at a time. Predict the first return to 0. Join neighbouring points first. Then try skipping every other point.",
      "Why can six marks make a hexagon, a triangle or just one diameter? Compare the number of marks visited."],
    result:v=>{
      const {count,valid,done,path}=chordWalk(v);
      return valid?"At mark "+path[done]+" · first return after "+count+" steps · "+degrees(360*v[1]/v[0])+" per step":"Use a step smaller than the interval count";
    }},
  s7PolygonFacts:{title:"Inspect a regular polygon",
    fields:[["Sides",3,12,1],["Show mirrors",0,1,1],["Match a parallel side",0,1,1]],
    guide:["The thick side is the starting side. Compare its direction with each other side. Sketch a mirror line through the top vertex.",
      "Show the mirrors. Follow each from one end to the other. Try a polygon with one more side. Check for a side parallel to the starting side.",
      "How does having an odd or even number of sides affect where the mirrors meet the boundary?"],
    result:([n])=>{
      const {parallel,inside}=regularFacts(n);
      return n+" mirrors · order "+n+" · parallel pairs "+parallel+" · each inside angle "+degrees(inside);
    }}
};
export const isCirclesPolygonsModel=(m:string):m is CirclesPolygonsModel=>Object.hasOwn(circlesPolygonsLabs,m);
