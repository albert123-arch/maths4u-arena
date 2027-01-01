import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function launch(kind:"rim"|"string"|"dome"|"cap"|"cut",r:number,c:number,v2=10*r*Math.abs(c)){
  const outside=kind==="dome"||kind==="cap",loose=kind==="string",g=10;
  const s=Math.sqrt(1-c*c),x0=r*s,y0=(outside?1:-1)*r*c,v=Math.sqrt(v2);
  const vx=v*c,vy=(outside?-1:1)*v*s;
  const base=outside?0:-r;
  const u2=v2+2*g*(y0-(outside?r:-r));
  const duration=loose?4*vy/g:(vy+Math.sqrt(vy*vy+2*g*(y0-base)))/g;
  const at=(frame:number)=>{
    const t=duration*frame/16,x=x0+vx*t,y=y0+vy*t-g*t*t/2;
    return {t,x,y,vx,vy:vy-g*t,distance:Math.hypot(x,y)};
  };
  const end=at(16),high=y0+Math.max(0,vy)**2/(2*g);
  const step=kind==="rim"?"A rising inside arc ends. Rim cosine "+f(c)+" and speed "+f(v)+" m/s.":
    loose?"A string goes slack at cosine "+f(c)+". Stop when the distance from the peg first returns to the string length.":
    kind==="dome"?"Natural separation from an outer dome. Top speed squared divided by gr is "+f(u2/(g*r))+".":
    kind==="cap"?"An outer cap ends at cosine 0.8. Top speed squared divided by gr is "+f(u2/(g*r))+".":
    "The string is cut at the top. Bottom speed squared divided by gr is "+f(u2/(g*r))+".";
  const guide=step+" Radius "+r+" m. Angle from "+(outside?"upward":"downward")+" vertical. Right and up are positive from the centre. Start time at release. Use g = 10 m/s², no drag."+
    (loose?"":" Stop at y = "+base+" m. The path is clear.");
  const tip=loose?"At release v² = gy₀. Expanding x² + y² − r² gives gt³(gt/4 − vᵧ₀). The later positive root ends the free flight.":
    "The dashed arc shows the approach. Use the solid tangent at release. The horizontal displacement is measured from the rim or release point. Add its x coordinate to measure from the centre.";
  const report="Launch velocity = ("+f(vx)+", "+f(vy)+") m/s. Flight time = "+f(duration)+" s. End x = "+f(end.x)+" m.";
  const rows=[0,8,16].map(n=>{const p=at(n);return [f(p.t),f(p.x),f(p.y),f(p.vy)]});
  const trace=Array.from({length:65},(_,i)=>{
    const a=Math.acos(c)*i/64;
    return [r*Math.sin(a),(outside?1:-1)*r*Math.cos(a)];
  });
  const path=Array.from({length:65},(_,i)=>{const p=at(i/4);return [p.x,p.y]});
  const points=[[0,0],...trace,...path];
  const left=Math.min(...points.map(p=>p[0])),right=Math.max(...points.map(p=>p[0]));
  const bottom=Math.min(...points.map(p=>p[1])),top=Math.max(high,...trace.map(p=>p[1]),0);
  const scale=Math.min(320/(right-left),139/(top-bottom));
  const map=([x,y]:number[])=>[220+(x-(left+right)/2)*scale,163-(y-(top+bottom)/2)*scale];
  return {kind,loose,outside,r,c,x0,y0,u2,v2,vx,vy,high,base,duration,at,end,trace,path,map,scale,guide,tip,report,rows,
    formula:"x=x_0+u_xt,\\quad y=y_0+u_yt-\\tfrac12gt^2",
    columns:["t (s)","x (m)","y (m)","vᵧ (m/s)"],caption:"Flight from the release point"};
}

export type FMFlightModel="fmFlightRim"|"fmFlightLoose"|"fmFlightDome"|"fmFlightCap"|"fmFlightCut";
export function flightTrial(model:FMFlightModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmFlightRim")return launch("rim",5,i?.8:.6,j?100:25);
  if(model==="fmFlightLoose")return launch("string",j?10:5,i?-.8:-.6);
  if(model==="fmFlightDome")return launch("dome",j?10:5,i?.9:.8);
  if(model==="fmFlightCap")return launch("cap",j?10:5,.8,(j?100:50)*(i?.7:.55));
  return launch("cut",j?10:5,-1,(j?100:50)*(i?2:1));
}

const lab=storyLabs(flightTrial,"Flight time");
export const fmFlightLabs={
  fmFlightRim:lab("fmFlightRim","Take a tangent at the end","Move rim to cosine 0.8","Increase rim speed to 10 m/s"),
  fmFlightLoose:lab("fmFlightLoose","Measure a slack interval","Release at cosine −0.8","Double radius to 10 m"),
  fmFlightDome:lab("fmFlightDome","Land beyond a dome","Raise launch ratio to 0.7","Double radius to 10 m"),
  fmFlightCap:lab("fmFlightCap","Leave a short cap","Raise launch ratio to 0.3","Double radius to 10 m"),
  fmFlightCut:lab("fmFlightCut","Cut the string at the top","Increase bottom k to 6","Double radius to 10 m")
};
export const isFMFlightModel=(key:string):key is FMFlightModel=>Object.hasOwn(fmFlightLabs,key);
