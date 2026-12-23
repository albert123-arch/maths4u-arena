import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type RatioScaleModel="rsUnit"|"rsRoute"|"rsWalls";
export const displayScale=(n:number)=>Number(n.toFixed(6));
export function normalise([a,b,side]:number[]){
  return side?[a/b,1]:[1,b/a];
}
export const stops=[[0,0],[30,40],[80,40],[80,10]];
export function mapRoute([first,last,n,follow]:number[]){
  const i=Math.min(first,last),j=Math.max(first,last);
  const distance=(u:number,v:number)=>Math.hypot(stops[u][0]-stops[v][0],stops[u][1]-stops[v][1]);
  const straight=distance(i,j),track=stops.slice(i,j).reduce((s,_,k)=>s+distance(i+k,i+k+1),0);
  const mm=follow?track:straight;
  return {i,j,straight,track,mm,metres:mm*n/1000};
}
export function room([w,h,t,n,inner]:number[]){
  const width=w-(inner?2*t:0),depth=h-(inner?2*t:0);
  return {width,depth,x:width*n/1000,y:depth*n/1000,area:width*depth*n*n/1000000,perimeter:2*(width+depth)*n/1000};
}
const amount=(s:string):Limit=>[s,0.25,3000,0.25];
export const ratioScaleLabs:Record<RatioScaleModel,Activity>={
  rsUnit:{
    title:"Make one term equal to one",fields:[amount("First amount"),amount("Second amount"),["Make second term one",0,1,1]],
    guide:["Both lengths must be in the same unit. Choose which term is to become 1.",
      "Divide both quantities by the selected term. Exchange the choices and check that the non-unit factors are reciprocals. Decimals are displayed to at most six places.",
      "Which form tells you how many real units correspond to one drawing unit?"],
    result:v=>normalise(v).map(displayScale).join(" : ")+" · divide by "+v[v[2]]
  },
  rsRoute:{
    title:"Trace the route on a map",fields:[["Start stop (A = 0)",0,3,1],["End stop (A = 0)",0,3,1],["Scale denominator",1000,50000,1000],["Follow path",0,1,1]],
    guide:["Each grid square represents 10 mm on the original map. The line from A to B crosses three squares across and four up. Its drawn length is 50 mm.",
      "Choose two stops. Compare the direct distance with the route along the track. Use the printed scale for the actual length. Distances are rounded to three decimal places where necessary.",
      "When does the route have the same length as the direct segment?"],
    result:v=>{const {mm,metres}=mapRoute(v);return Number(mm.toFixed(3))+" mm · "+Number(metres.toFixed(3))+" m";}
  },
  rsWalls:{
    title:"Measure between the inner faces",fields:[["Outer width (mm)",60,160,1],["Outer depth (mm)",40,100,1],["Wall (mm)",1,8,1],["Scale denominator",25,250,5],["Use inner faces",0,1,1]],
    guide:["The shaded border is the uniform wall. Compare dimensions between outer edges and between inner faces. All plan lengths are labelled in millimetres.",
      "Change wall thickness while keeping the outer dimensions fixed. Measure across the inside, convert both dimensions to metres and calculate usable area.",
      "Why does subtracting one wall thickness from the width leave too much floor space?"],
    result:v=>{const r=room(v);return r.x+" m × "+r.y+" m · "+displayScale(r.area)+" m² · perimeter "+r.perimeter+" m";}
  }
};
export const isRatioScaleModel=(m:string):m is RatioScaleModel=>Object.hasOwn(ratioScaleLabs,m);
