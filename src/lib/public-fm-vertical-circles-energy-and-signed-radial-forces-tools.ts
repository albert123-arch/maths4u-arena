import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";
import {verticalArc,degree} from "./public-fm-vertical-arc";

function trial(kind:"energy"|"string"|"rod"|"wire"|"start"|"gauge",r:number,m:number,u2:number,from:number){
  const arc=verticalArc(r,m,u2,from,Math.PI);
  const start=arc.point(from),end=arc.point(Math.PI),side=arc.point(Math.PI/2);
  const name=kind==="rod"?"a light rod":kind==="string"||kind==="gauge"?"a light string":"a smooth circular wire through the bead";
  const setup=kind==="gauge"?"The top tension reads "+f(end.Q)+" N. Recover the bottom speed and compare tensions.":
    "The initial speed squared is "+u2+" m²/s² at "+f(degree(from))+"° from the downward vertical.";
  const guide="A "+m+" kg particle follows a vertical circle of radius "+r+" m, constrained by "+name+". "+setup+
    " Use g = 10 m/s². The tangent arrow shows velocity direction. Switch between the constraint and the weight. Time is scaled for viewing.";
  const tip=kind==="rod"||kind==="wire"?"A negative Q means an outward push. A string in the same situation would already have lost tension.":
    "Use the height difference to obtain speed squared, then take the inward direction as positive. Gravity points outwards at the bottom and inwards at the top.";
  const formula=kind==="energy"||kind==="start"?"v^2=u^2+2gr(\\cos\\theta-\\cos\\theta_0)":"Q-mg\\cos\\theta=mv^2/r";
  const report="Start speed² = "+u2+" m²/s². Top speed² = "+f(end.v2)+" m²/s². Top Q = "+f(end.Q)+" N.";
  const rows=[start,side,end].filter((p,i)=>i!==1||p.angle>from).map(p=>[f(degree(p.angle))+"°",f(p.h),f(p.v2),f(p.Q)]);
  return {...arc,kind,end,start,side,guide,tip,formula,report,rows,caption:"Height from the bottom and signed force",
    columns:["Angle","h (m)","v² (m²/s²)","Q (N)"]};
}

function gauge(top:number,m:number){
  return trial("gauge",2,m,2*(top/m+50),0);
}

export type FMVerticalModel="fmVerticalEnergy"|"fmVerticalString"|"fmVerticalRod"|"fmVerticalStart"|"fmVerticalGauge";
export function radialTrial(model:FMVerticalModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmVerticalEnergy")return trial("energy",i?3:2,1,j?196:169,0);
  if(model==="fmVerticalString")return trial("string",2,i?2:1,j?144:100,0);
  if(model==="fmVerticalRod")return trial(i?"wire":"rod",2,1,j?110:90,0);
  if(model==="fmVerticalStart")return trial("start",2,2,j?110:90,i?Math.PI/2:Math.PI/3);
  return gauge(i?20:10,j?2:1);
}

const lab=storyLabs(radialTrial,"Time step");
export const fmVerticalLabs={
  fmVerticalEnergy:lab("fmVerticalEnergy","Compare height with speed","Increase radius to 3 m","Set initial speed to 14 m/s"),
  fmVerticalString:lab("fmVerticalString","Sign the weight component","Double particle mass","Increase initial speed to 12 m/s"),
  fmVerticalRod:lab("fmVerticalRod","Watch the rod push","Switch to a threaded bead","Increase bottom speed squared to 110"),
  fmVerticalStart:lab("fmVerticalStart","Release above the bottom","Start at the side","Add 20 to initial speed squared"),
  fmVerticalGauge:lab("fmVerticalGauge","Recover a launch speed","Raise top pull to 20 N","Use a 2 kg particle")
};
export const isFMVerticalModel=(key:string):key is FMVerticalModel=>Object.hasOwn(fmVerticalLabs,key);
