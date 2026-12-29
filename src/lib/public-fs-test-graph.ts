import type {Chart,Curve} from "./public-fs-graph";
import {normalDensity} from "./public-fs-inference";

export type Tails="left"|"right"|"both";
// All examples use continuous symmetric reference laws. Keep the decision boundary
// separate from the observed point, including when it falls in the opposite tail.
export function tailChart(point:number,boundary:number,tails:Tails,settings?:{
  density?:(x:number)=>number;axis?:string;radius?:number;
}):Chart{
  const value=settings?.density??((z:number)=>normalDensity(z));
  const R=settings?.radius??4;
  const c:Curve={lo:-R,hi:R,value};
  const edges=tails==="both"?[-Math.abs(boundary),Math.abs(boundary)]:[boundary];
  const bounds=edges.filter((x,i)=>edges.indexOf(x)===i&&Math.abs(x-point)>.04);
  const shades=tails==="both"?[{...c,hi:edges[0]},{...c,lo:edges[1]}]:
    tails==="left"?[{...c,hi:boundary}]:[{...c,lo:boundary}];
  return {x:[-R,-R/2,0,R/2,R],y:[0,.1,.2,.3,.4],vertical:"density",horizontal:settings?.axis??"z",
    curves:[c],shades,marks:[...bounds.map(x=>({x,y:value(x),second:true})),{x:point,y:value(point),project:true}]};
}
