import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";
import {uniformOrbit} from "./public-fm-orbit";

function circle(kind:"arc"|"clock"|"pair"|"vector"|"force",r:number,omega:number,m=1){
  const w=Math.abs(omega),period=2*Math.PI/w,freq=1/period,span=kind==="clock"?2:period;
  const v=r*w,a=v*w,force=m*a;
  const at=(frame:number)=>{
    const t=span*frame/16,d=uniformOrbit(r,omega,t);
    return {...d,chord:Math.hypot(d.x-r,d.y),turns:w*t/(2*Math.PI)};
  };
  const data={kind,r,omega,m,period,freq,span,v,a,force,at};
  const time=" Playback is scaled. Read model time on the rail.";
  const entry=(guide:string,formula:string,tip:string,report:string,columns:string[],rows:string[][],caption:string)=>
    ({...data,guide:guide+time,formula,tip,report,columns,rows,caption});
  const rate="Radius "+r+" m. Angular speed "+f(w)+" rad/s. ";
  if(kind==="arc")return entry(rate+"Compare the traced arc with the dashed chord as the point returns to its start.",
    "s=r\\theta,\\quad \\theta\\ge0",
    "Use radians swept as a positive measure of travel. A chord measures the magnitude of the displacement.",
    "One turn = "+f(2*Math.PI*r)+" m. Final displacement = 0 m.",["Turn","Arc (m)","Chord (m)"],
    [0,4,8,12,16].map(k=>[f(k/16),f(at(k).distance),f(at(k).chord)]),"Compare distances");
  if(kind==="clock")return entry("A rotor turns at "+f(60*freq)+" rpm. Follow a mark at radius "+r+" m for two seconds. Count complete turns.",
    "f=\\frac{n}{60},\\quad \\omega=2\\pi f",
    "n is the rate in revolutions per minute. Check the time between successive visits to the start.",
    "Frequency = "+f(freq)+" Hz. Period = "+f(period)+" s. Speed = "+f(v)+" m/s.",["t (s)","Turns","Arc (m)"],
    [0,4,8,12,16].map(k=>[f(at(k).time),f(at(k).turns),f(at(k).distance)]),"Rotation clock");
  if(kind==="pair")return entry(rate+"On the same rigid wheel the filled mark is at half the radius. Compare their tangential velocity arrows.",
    "v=r\\omega,\\quad P=2\\pi/\\omega",
    "The marks sweep out equal angles in equal times. The outer mark covers twice as much distance.",
    "Inner speed = "+f(v/2)+" m/s. Outer speed = "+f(v)+" m/s.",["Mark","r (m)","v (m/s)","P (s)"],
    [["Inner",f(r/2),f(v/2),f(period)],["Rim",f(r),f(v),f(period)]],"Two radii, one angular speed");
  if(kind==="vector")return entry(rate+"The tangent arrow shows velocity. The inward arrow shows acceleration on a separate scale. Compare their components at opposite points. Use x right and y up.",
    "a_r=v^2/r=r\\omega^2",
    "Reversing the direction of travel at a point reverses velocity. The acceleration there is unchanged at the same speed.",
    "Speed = "+f(v)+" m/s. Inward acceleration = "+f(a)+" m/s².",["Turn","v (m/s)","a (m/s²)"],
    [0,4,8,12].map(k=>{const p=at(k);return [f(k/16),"("+f(p.vx)+", "+f(p.vy)+")","("+f(p.ax)+", "+f(p.ay)+")"]}),"Vectors at quarter turns");
  return entry("A "+m+" kg particle moves at 6 m/s on a circle of radius "+r+" m. The inward arrow represents the resultant of the real forces. Compare radii at the same speed.",
    "\\sum F_{\\rm in}=mv^2/r",
    "The word centripetal describes the inward resultant. Do not draw a second force to represent it alongside the forces that produce it.",
    "Inward acceleration = "+f(a)+" m/s². Resultant = "+f(force)+" N.",["Quantity","Value"],
    [["Speed (m/s)",f(v)],["Radius (m)",f(r)],["Acceleration (m/s²)",f(a)],["Resultant (N)",f(force)]],"Fixed linear speed");
}

export type FMAngularModel="fmAngularArc"|"fmAngularClock"|"fmAngularPair"|"fmAngularDirection"|"fmAngularForce";
export function angularTrial(model:FMAngularModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmAngularArc")return circle("arc",i?4:2,j?-1:1);
  if(model==="fmAngularClock")return circle("clock",j?1:2,i?2*Math.PI:Math.PI);
  if(model==="fmAngularPair")return circle("pair",j?4:2,i?6:3);
  if(model==="fmAngularDirection")return circle("vector",3,(i?-1:1)*(j?4:2));
  return circle("force",j?4:2,j?1.5:3,i?4:2);
}

const lab=storyLabs(angularTrial,"Time step");
export const fmAngularLabs={
  fmAngularArc:lab("fmAngularArc","Compare arc and chord","Double the radius","Reverse the turn"),
  fmAngularClock:lab("fmAngularClock","Count turns in two seconds","Increase to 60 rpm","Halve radius to 1 m"),
  fmAngularPair:lab("fmAngularPair","Track two marks on a wheel","Double angular speed","Double both radii"),
  fmAngularDirection:lab("fmAngularDirection","Track both vector directions","Reverse velocity","Double angular speed"),
  fmAngularForce:lab("fmAngularForce","Change the inward resultant","Double the mass","Double radius at fixed speed")
};
export const isFMAngularModel=(key:string):key is FMAngularModel=>Object.hasOwn(fmAngularLabs,key);
