import {storyLabs} from "./public-fm-story";
import {trace} from "./public-fm-motion-trace";
import {motionValue as f} from "./public-m1-motion";

function nonlinear(kind:"coast"|"drive"|"launch"|"fall"|"brake",i:number,j:number){
  const coast=kind==="coast",rise=kind==="launch",fall=kind==="fall",brake=kind==="brake";
  const mass=rise||fall?1:2;
  const u=coast?(i?-4:4):rise?(i?20:10):fall?(i?2:0):brake?(i?8:4):i?8:0;
  const k=coast?(j?1:.5):rise?(j?.025:.1):fall?(j?.4:.1):.5;
  const D=coast?0:rise?-10:fall?10:(brake?-1:1)*(j?18:8);
  const V=coast?0:Math.sqrt(Math.abs(D)/k),rate=coast?k*Math.abs(u)/mass:k*V/mass;
  const alpha=coast?0:Math.atan(u/V);
  const boundary=coast?1/rate:rise||brake?alpha/rate:Math.log(3)/(2*rate);
  const duration=brake?boundary:2*boundary;
  const driven=(t:number,start:number)=>{
    const b=(V-start)/(V+start),z=b*Math.exp(-2*rate*t);
    return {v:V*(1-z)/(1+z),x:V*t+mass/k*(Math.log1p(z)-Math.log1p(b))};
  };
  const read=(t:number)=>{
    let v,x;
    if(coast){
      v=u/(1+rate*t);x=u*Math.log1p(rate*t)/rate;
    }else if(rise||brake){
      const angle=alpha-rate*t;
      if(rise&&t>boundary){
        const p=driven(t-boundary,0);
        v=-p.v;x=-mass/k*Math.log(Math.cos(alpha))-p.x;
      }else{
        v=V*Math.tan(angle);x=mass/k*Math.log(Math.cos(angle)/Math.cos(alpha));
      }
    }else ({v,x}=driven(t,u));
    return {x,v,a:(D-k*v*Math.abs(v))/mass};
  };
  const title={coast:"Free quadratic drag",drive:"Two logarithm branches",launch:"Rise and fall",fall:"Squared speed and drop",brake:"Braking with quadratic drag"}[kind];
  const guide=(rise?"The rightward track shows increasing height. Event is the apex.":fall?"Right represents downward displacement. Check squared speed against the drop.":brake?"Constant braking and drag act until the first stop. Read the force just before rest.":
    coast?"Compare opposite launches. Event marks half the initial speed.":"Compare an initial velocity below the steady value with one above it.")+
    " Use SI units. Mass "+mass+" kg, initial velocity "+u+" m/s, constant force "+D+" N and drag coefficient "+k+" kg/m.";
  const tip=coast?"For either sign of velocity the speed decays as a reciprocal. Its integral grows logarithmically.":
    rise||brake?"Integrate the reciprocal of a sum of squares up to the first zero. Use a new sign for resistance if the motion reverses.":
    "The sign of the initial gap to the steady speed selects the branch. The velocity never crosses the steady value.";
  const report=coast?"Half-speed time = "+f(boundary)+" s. Displacement then = "+f(read(boundary).x)+" m.":
    rise||brake?"First zero = "+f(boundary)+" s. Distance to zero = "+f(read(boundary).x)+" m.":
    "Terminal speed = "+f(V)+" m/s. Event velocity = "+f(read(boundary).v)+" m/s.";
  return {...trace({title,mass,duration,read,event:brake?undefined:8,guide,tip,report,formula:"m\\frac{dv}{dt}="+(D||"")+"-"+(k===1?"":k)+"v\\lvert v\\rvert"}),k,D,V,u,coast,fall,rise,brake,boundary};
}

export type FMNonlinearDragModel="fmNonlinearDragCoast"|"fmNonlinearDragDrive"|"fmNonlinearDragLaunch"|"fmNonlinearDragDrop"|"fmNonlinearDragBrake";
export function nonlinearTrial(model:FMNonlinearDragModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmNonlinearDragCoast")return nonlinear("coast",i,j);
  if(model==="fmNonlinearDragDrive")return nonlinear("drive",i,j);
  if(model==="fmNonlinearDragLaunch")return nonlinear("launch",i,j);
  if(model==="fmNonlinearDragDrop")return nonlinear("fall",i,j);
  return nonlinear("brake",i,j);
}

const lab=storyLabs(nonlinearTrial,"Time step");
export const fmNonlinearDragLabs={
  fmNonlinearDragCoast:lab("fmNonlinearDragCoast","Compare signs of quadratic drag","Launch left","Use coefficient 1"),
  fmNonlinearDragDrive:lab("fmNonlinearDragDrive","Select the solution branch","Start at 8 m/s","Set drive to 18 N"),
  fmNonlinearDragLaunch:lab("fmNonlinearDragLaunch","Connect ascent to descent","Launch at 20 m/s","Use coefficient 0.025"),
  fmNonlinearDragDrop:lab("fmNonlinearDragDrop","Test the spatial solution","Start at 2 m/s","Use coefficient 0.4"),
  fmNonlinearDragBrake:lab("fmNonlinearDragBrake","Combine two opposing forces","Start at 8 m/s","Apply an 18 N brake")
};
export const isFMNonlinearDragModel=(key:string):key is FMNonlinearDragModel=>Object.hasOwn(fmNonlinearDragLabs,key);
