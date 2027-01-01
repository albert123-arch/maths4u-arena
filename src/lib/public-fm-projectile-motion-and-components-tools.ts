import {storyLabs} from "./public-fm-story";
import {flight} from "./public-fm-projectile";
import {motionValue as f} from "./public-m1-motion";

function launch(kind:"level"|"triangle"|"balcony"|"down"|"speed",ux:number,uy:number,h=0){
  const a=flight(ux,uy,h);
  const instructions={
    level:"Compare equal time steps under gravity. Is the horizontal spacing affected by the initial upward speed?",
    triangle:"Use the speed "+f(a.start.speed)+" m/s and the rise to run ratio "+uy+" to "+ux+" to reconstruct both components.",
    balcony:"Launch from a raised platform. Compare height above ground with displacement from release.",
    down:"The launch is aimed below horizontal. Predict the signs of both velocity components before moving.",
    speed:"Compare the speeds when the projectile passes the same height on ascent and descent."
  };
  const guide=instructions[kind]+" Launch components ("+ux+", "+uy+") m/s from height "+h+" m. Use g = 10 m/s². Dots are equally spaced in time. The arrow shows velocity.";
  const tip=kind==="balcony"?"Subtract "+h+" m from the height for the vertical displacement. At impact the displacement is negative.":
    "Horizontal speed stays at "+ux+" m/s. The upward component changes by −10 m/s each second. Use both components to find the magnitude.";
  const rows=[0,4,8,12,16].map(n=>{const p=a.at(n);return [f(p.t),f(p.x),f(p.y),f(p.vy)]});
  const report="Initial speed = "+f(a.start.speed)+" m/s. Peak height = "+f(a.high)+" m. Final vertical velocity = "+f(a.end.vy)+" m/s.";
  return {...a,kind,guide,tip,report,rows,formula:"x=u_xt,\\quad y=h+u_yt-5t^2",
    columns:["t (s)","x (m)","y (m)","vᵧ (m/s)"],caption:"Ground origin directly below release"};
}

export type FMLaunchDataModel="fmLaunchDataGravity"|"fmLaunchDataTriangle"|"fmLaunchDataHeight"|"fmLaunchDataDown"|"fmLaunchDataSpeed";
export function launchTrial(model:FMLaunchDataModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmLaunchDataGravity")return launch("level",i?16:8,j?15:10);
  if(model==="fmLaunchDataTriangle")return launch("triangle",(i?6:8)*(1+j),(i?8:6)*(1+j));
  if(model==="fmLaunchDataHeight")return launch("balcony",12,j?0:5,i?15:10);
  if(model==="fmLaunchDataDown")return launch("down",i?12:6,j?-8:-4,20);
  return launch("speed",i?15:9,j?20:12);
}

const lab=storyLabs(launchTrial,"Flight time");
export const fmLaunchDataLabs={
  fmLaunchDataGravity:lab("fmLaunchDataGravity","Separate two independent motions","Double horizontal speed","Raise upward speed to 15 m/s"),
  fmLaunchDataTriangle:lab("fmLaunchDataTriangle","Resolve a launch triangle","Select the steeper direction","Double the launch speed"),
  fmLaunchDataHeight:lab("fmLaunchDataHeight","Change the height reference","Launch from 15 m","Project horizontally"),
  fmLaunchDataDown:lab("fmLaunchDataDown","Test a downward launch","Set horizontal component to 12 m/s","Increase downward component to 8 m/s"),
  fmLaunchDataSpeed:lab("fmLaunchDataSpeed","Compare speed with velocity","Increase horizontal speed to 15 m/s","Use 20 m/s upwards")
};
export const isFMLaunchDataModel=(key:string):key is FMLaunchDataModel=>Object.hasOwn(fmLaunchDataLabs,key);
