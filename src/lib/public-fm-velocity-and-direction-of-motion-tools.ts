import {storyLabs} from "./public-fm-story";
import {flight} from "./public-fm-projectile";
import {motionValue as f} from "./public-m1-motion";

function tangent(kind:"signed"|"chord"|"parallel"|"normal"|"inverse",i:number,j:number){
  const test=kind==="parallel"||kind==="normal";
  const ux=test?10:i?15:10,uy=j?20:15,d=flight(ux,uy);
  const m=kind==="normal"?(i?2:1):(i?1:.5);
  const target=kind==="normal"?-1/m:m;
  const sample=test?d.atTime((uy-target*ux)/10):d.at(12);
  const slope=sample.vy/ux,A=uy/ux,C=5/ux**2;
  const titles={signed:"Signed direction",chord:"Tangent and chord",parallel:"Match a given slope",normal:"Find a right angle",inverse:"Measure a path at one point"};
  const task=kind==="signed"?"Compare the signed direction on either side of the apex.":
    kind==="chord"?"Compare the slope of the chord from release with that of the tangent.":
    test?"Locate the point where the velocity is "+(kind==="normal"?"perpendicular":"parallel")+" to the dashed line of slope "+m+".":
    "At ("+f(sample.x)+", "+f(sample.y)+") m the tangent slope is "+(i&&j?"−2/3":f(slope))+". Reconstruct the initial components.";
  const guide=task+(kind==="inverse"?"":" Launch components ("+ux+", "+uy+") m/s.")+
    " Use g = 10 m/s². The arrow shows the velocity direction. The ring marks "+(test?"the required direction.":"three quarters of the range.");
  const tip=kind==="normal"?"Multiply the two non-vertical slopes. At a right angle their product is −1.":
    kind==="inverse"?"Twice the chord slope minus the tangent slope gives the initial slope. The difference between chord and tangent slopes is Cx.":
    "The horizontal velocity is positive, so a negative slope means descent. The vertical component decreases by 10 m/s each second.";
  const report="At the ring, time = "+f(sample.t)+" s, slope = "+f(slope)+", angle = "+f(sample.angle)+"°. Launch speed = "+f(d.start.speed)+" m/s.";
  const rows=[d.start,d.peak,sample,d.end].sort((a,b)=>a.t-b.t).map(p=>[f(p.t),f(p.x),f(p.vy/ux),f(p.speed)]);
  return {...d,m,target,sample,slope,A,C,title:titles[kind],test,kind,guide,tip,report,rows,
    formula:"\\tan\\beta=\\frac{v_y}{v_x}=A-2Cx",columns:["t (s)","x (m)","Slope","Speed"],caption:"Flight observations in time order, speeds in m/s"};
}

export type FMTangentFlightModel="fmTangentFlightSigned"|"fmTangentFlightChord"|"fmTangentFlightParallel"|"fmTangentFlightNormal"|"fmTangentFlightInverse";
export function directionTrial(model:FMTangentFlightModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmTangentFlightSigned")return tangent("signed",i,j);
  if(model==="fmTangentFlightChord")return tangent("chord",i,j);
  if(model==="fmTangentFlightParallel")return tangent("parallel",i,j);
  if(model==="fmTangentFlightNormal")return tangent("normal",i,j);
  return tangent("inverse",i,j);
}

const lab=storyLabs(directionTrial,"Position through flight");
export const fmTangentFlightLabs={
  fmTangentFlightSigned:lab("fmTangentFlightSigned","Trace the direction of travel","Set horizontal speed to 15 m/s","Set upward speed to 20 m/s"),
  fmTangentFlightChord:lab("fmTangentFlightChord","Compare a tangent with a chord","Use 15 m/s horizontally","Use 20 m/s upwards"),
  fmTangentFlightParallel:lab("fmTangentFlightParallel","Match a line direction","Change line slope to 1","Increase upward speed to 20 m/s"),
  fmTangentFlightNormal:lab("fmTangentFlightNormal","Meet a line at right angles","Change line slope to 2","Increase upward speed to 20 m/s"),
  fmTangentFlightInverse:lab("fmTangentFlightInverse","Rebuild the launch","Choose a wider path","Choose a higher path")
};
export const isFMTangentFlightModel=(key:string):key is FMTangentFlightModel=>Object.hasOwn(fmTangentFlightLabs,key);
