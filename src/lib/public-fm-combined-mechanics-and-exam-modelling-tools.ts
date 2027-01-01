import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function transfer(kind:"ramp"|"rim"|"loose"|"impact"|"bounce",i:number,j:number){
  const ramp=kind==="ramp",loose=kind==="loose",rim=kind==="rim",bounce=kind==="bounce";
  const r=j?10:5,c=loose?(i?-.8:-.6):(i?.6:.8),s=Math.sqrt(1-c*c);
  const A=i?2:1,e=j?1:.5,drop=bounce?(i?5:3.2):5;
  const speed=ramp||bounce?Math.sqrt(20*drop):rim?10:loose?Math.sqrt(-10*r*c):(1+e)*A*12/(A+1);
  const vx=(ramp||rim||loose?c:1)*speed,vy=(ramp?-s:rim||loose?s:0)*speed;
  const x0=rim||loose?r*s:0,y0=rim||loose?-r*c:ramp&&j?10:5;
  const base=rim?-r:0;
  const first=loose?4*vy/10:(vy+Math.sqrt(vy**2+20*(y0-base)))/10;
  const next=bounce?e*(10*first-vy):0;
  const stop=first+next/5;
  const point=(t:number)=>{
    const u=t-first,after=bounce&&u>=0;
    const x=x0+vx*t,y=after?next*u-5*u*u:y0+vy*t-5*t*t;
    return {x,y,t,vx,vy:after?next-10*u:vy-10*t,after};
  };
  const at=(n:number)=>point(stop*n/16);
  const before=Array.from({length:65},(_,n)=>{
    const a=Math.acos(c)*n/64,fraction=1-n/64;
    if(rim||loose)return {x:r*Math.sin(a),y:-r*Math.cos(a)};
    if(ramp)return {x:-drop*c/s*fraction,y:y0+drop*fraction};
    return {x:-6*fraction,y:y0+(bounce?drop*fraction**2:0)};
  });
  const path=Array.from({length:81},(_,n)=>point(first*n/80));
  if(bounce)for(let n=1;n<=48;n++)path.push(point(first+(stop-first)*n/48));
  const end=at(16),origin=rim||loose?"circle centre":"floor below the edge";
  const title={ramp:"Ramp to air",rim:"Rising track to air",loose:"A slack string",impact:"A collision at the edge",bounce:"Chute, flight and bounce"}[kind];
  const input=ramp?"Slide from rest down a smooth ramp through 5 m. Slope angle below horizontal has cosine "+c+". Edge height "+y0+" m.":
    rim?"Rise on a smooth inside arc of radius "+r+" m. Bottom speed squared "+f(100+20*r*(1-c))+" m²/s². Rim cosine "+c+" from downward vertical. Land at bottom level.":
    loose?"A "+r+" m string slackens as the particle rises at cosine "+c+" from downward vertical. Stop at full length again.":
    bounce?"Drop from rest through "+drop+" m on a smooth chute. Leave horizontally 5 m up. Smooth floor with restitution "+e+". Stop at second floor impact.":
    "A "+A+" kg slider moving at 12 m/s hits a stationary 1 kg ball at a 5 m high edge. Direct horizontal impact, restitution "+e+". Follow the ball only.";
  const guide=input+" Origin at the "+origin+". Right and up positive. Use g = 10 m/s². Start the clock at release.";
  const tip=loose?"Zero tension gives v² = −gr cos θ. Flight ends when the distance to the centre first returns to the string length.":
    kind==="impact"?"Conserve horizontal momentum during impact. Use restitution to find the ball speed, then allow gravity to act.":
    "Find the exit speed by energy. The smooth edge leaves the velocity tangent to the guide. Use the height of the exit in the new flight equation.";
  const report="Release velocity = ("+f(vx)+", "+f(vy)+") m/s. End x = "+f(end.x)+" m. Total time after release = "+f(stop)+" s.";
  const rows=[["Release",f(x0),f(y0),f(vy)],...(bounce?[["Before bounce",f(vx*first),"0",f(vy-10*first)],["After bounce",f(vx*first),"0",f(next)]]:[]),
    ["End",f(end.x),f(end.y),f(end.vy)]];
  return {kind,loose,rim,bounce,r,c,A,e,drop,speed,vx,vy,x0,y0,base,first,next,stop,point,at,before,path,end,
    title,guide,tip,report,rows,formula:"x=x_0+v_xt,\\quad y=y_0+v_yt-5t^2",columns:["Stage","x (m)","y (m)","vᵧ (m/s)"],caption:"Boundary values, with local clocks for each flight"};
}

export type FMReleaseStagesModel="fmReleaseStagesRamp"|"fmReleaseStagesArc"|"fmReleaseStagesString"|"fmReleaseStagesStrike"|"fmReleaseStagesChute";
export function transferTrial(model:FMReleaseStagesModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmReleaseStagesRamp")return transfer("ramp",i,j);
  if(model==="fmReleaseStagesArc")return transfer("rim",i,j);
  if(model==="fmReleaseStagesString")return transfer("loose",i,j);
  if(model==="fmReleaseStagesStrike")return transfer("impact",i,j);
  return transfer("bounce",i,j);
}

const lab=storyLabs(transferTrial,"Time since release");
export const fmReleaseStagesLabs={
  fmReleaseStagesRamp:lab("fmReleaseStagesRamp","Leave a smooth ramp","Steepen to cosine 0.6","Raise the edge to 10 m"),
  fmReleaseStagesArc:lab("fmReleaseStagesArc","Release at the rim","Use rim cosine 0.6","Double radius to 10 m"),
  fmReleaseStagesString:lab("fmReleaseStagesString","Test the free interval","Use cosine −0.8","Double the length"),
  fmReleaseStagesStrike:lab("fmReleaseStagesStrike","Find the launch by impulse","Double slider mass","Use restitution 1"),
  fmReleaseStagesChute:lab("fmReleaseStagesChute","Change models twice","Increase drop to 5 m","Use restitution 1")
};
export const isFMReleaseStagesModel=(key:string):key is FMReleaseStagesModel=>Object.hasOwn(fmReleaseStagesLabs,key);
