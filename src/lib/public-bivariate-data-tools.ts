import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type BivariateModel="bvPlot"|"bvTrace"|"bvFit"|"bvRead";
type RecordPair=[number,number];
function sample(name:string,x:string,y:string,ys:number[],xs:number[]=[1,2,3,4,5,6,7,8]){
  return {name,x,y,points:ys.map((v,i):RecordPair=>[xs[i],v])};
}
// Original illustrative observations. A pair belongs to one trial, never to independent sorted lists.
export const samples=[
  sample("Art club","Sessions attended","Designs finished",[4,4,6,9,10,10,12,15]),
  sample("Cycle hire","Hours since opening","Bikes available",[19,15,13,13,9,9,7,3]),
  sample("Badge game","Badge number","Points scored",[5,12,15,9,14,6,8,11]),
  sample("Courier runs","Parcels","Minutes",[5,8,9,10,11,12,4,17]),
  sample("Test carts","Load (kg)","Distance (m)",[14,15,14,11,12,9,8,9]),
  sample("Young plants","Age (weeks)","Leaves",[4,6,7,9,10,12,13,14],[1,2,3,4,4,6,7,8]),
  sample("Model boats","Sail area (cm²)","Distance (cm)",[4,7,7,10,10,13,5,14]),
  sample("Ice blocks","Minutes","Mass left (g)",[17,15,15,11,9,10,6,6]),
  sample("Maze trials","Attempt","Time (s)",[16,14,15,11,10,10,8,6]),
  sample("Paper spinners","Blade length (cm)","Flight time (s)",[3,6,5,7,10,11,14,13],[1,2,2,4,5,6,8,8])
];
const round=(n:number)=>Number(n.toFixed(4));
export function data(id:number){return samples[id-1];}
export function byEye([id,left,right]:number[]){
  const slope=(right-left)/10,at=(x:number)=>left+slope*x;
  const offsets=data(id).points.map(([x,y])=>round(y-at(x)));
  const above=offsets.filter(v=>v>0).length,below=offsets.filter(v=>v<0).length;
  return {at,slope,offsets,above,below,on:offsets.length-above-below};
}
export function readOff(v:number[]){
  const [id,left,,across,target]=v,{at,slope}=byEye(v);
  if(across&&!slope)return {message:target===left?"Every x on the line fits.":"The horizontal line misses this level.",point:null};
  const x=across?(target-left)/slope:target,y=across?target:at(x);
  const points=data(id).points;
  const outside=x<points[0][0]-1e-8||x>points[points.length-1][0]+1e-8;
  return {point:[round(x),round(y)] as RecordPair,message:"x ≈ "+round(x)+" · y ≈ "+round(y)+" · "+(outside?"outside the observed x range":"within the observed x range")};
}
export function trace([id,n]:number[]){
  const rows=data(id).points.slice(0,n),sum=rows.reduce((a,[,y])=>a+y,0);
  const avg=sum/n;
  return {rows,mean:round(avg),total:sum,low:Math.min(...rows.map(p=>p[1])),high:Math.max(...rows.map(p=>p[1]))};
}
const series:Limit=["Data set",1,samples.length,1],flag=(name:string):Limit=>[name,0,1,1];
const ends:Limit[]=[["Line at x = 0",0,20,0.5],["Line at x = 10",0,20,0.5]];
export const bivariateLabs:Record<BivariateModel,Activity>={
  bvPlot:{
    title:"Plot one observation",fields:[series,["Observation",1,8,1],["Your x",0,10,1],["Your y",0,20,1],flag("Other points")],
    guide:["Choose a row. Move across to x, then up to y. Use the two sliders to place your cross.","Check the point before adding the other observations. Try the two plants aged four weeks.","Why must you keep the two measurements from a single observation together?"],
    result:([id,row,x,y])=>{const [a,b]=data(id).points[row-1];return x===a&&y===b?"Correct point · ("+a+", "+b+")":"Target ("+a+", "+b+") · change x by "+(a-x)+" and y by "+(b-y);}
  },
  bvTrace:{
    title:"Build up the scatter",fields:[series,["Rows shown",2,8,1],flag("Mark first and last")],
    guide:["Read the cloud from left to right. Is there a consistent rise or fall?","Start with two observations and reveal the rest. Try the badge game, then the courier runs.","Which pattern survives a larger sample? Does an unusual observation need investigating?"],
    result:v=>{const {rows,mean,low,high,total}=trace(v);return rows.length+" pairs · y from "+low+" to "+high+" · total "+total+" · mean ≈ "+mean;}
  },
  bvFit:{
    title:"Fit one ruled line by eye",fields:[series,...ends,flag("Compare sides")],
    guide:["Drag either end of the line, or move its slider. Aim for a line through the middle of the whole cloud.","Compare the counts above and below. Look at each end as well as the totals. Try a horizontal line through a rising cloud.","Why can equal counts still give a poor fit?"],
    result:v=>{const {above,below,on}=byEye(v);return "Above "+above+" · below "+below+" · on "+on+" · check both ends.";}
  },
  bvRead:{
    title:"Read the line in either direction",fields:[series,...ends,flag("Start from y"),["Input value",0,20,0.5],flag("Show guides")],
    guide:["Choose whether to start on the x-axis or the y-axis. Set the input and estimate the other coordinate.","Show the guides. Compare the fitted value with the actual observation at the same x.","Where does the line extend beyond the data? Why are those estimates more uncertain?"],
    result:v=>readOff(v).message
  }
};
export const isBivariateModel=(m:string):m is BivariateModel=>Object.hasOwn(bivariateLabs,m);
