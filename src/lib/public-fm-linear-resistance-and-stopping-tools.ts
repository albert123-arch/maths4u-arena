import {storyLabs} from "./public-fm-story";
import {trace} from "./public-fm-motion-trace";
import {motionValue as f} from "./public-m1-motion";

function drag(kind:"coast"|"drive"|"rise"|"stop"|"switch",i:number,j:number){
  const stop=kind==="stop",rise=kind==="rise",cut=kind==="switch";
  const mass=kind==="drive"&&j?4:2;
  const k=kind==="drive"?2:j?2:1,tau=mass/k;
  const u=kind==="coast"?(i?12:8):kind==="drive"?(i?10:2):rise?(i?20:10):stop?(i?12:6):0;
  const D=kind==="coast"?0:kind==="drive"?12:rise?-20:stop?-6:i?16:12;
  const V=D/k,boundary=stop||rise?tau*Math.log1p(-u/V):tau*Math.log(2);
  const duration=stop?boundary:2*boundary;
  const read=(t:number)=>{
    const a=cut?Math.min(t,boundary):t,v0=V+(u-V)*Math.exp(-a/tau);
    const x0=V*a+(u-V)*tau*(-Math.expm1(-a/tau));
    if(cut&&t>=boundary){
      const v=v0*Math.exp(-(t-boundary)/tau);
      return {x:x0+tau*(v0-v),v,a:-v/tau};
    }
    return {x:x0,v:v0,a:(D-k*v0)/mass};
  };
  const title={coast:"Coasting with drag",drive:"Approach a steady speed",rise:"Rise against gravity",stop:"Brake to rest",switch:"Switch off the drive"}[kind];
  const notes=kind==="coast"?"No drive acts. Event marks the speed half-life. Compare the area with the limiting distance.":
    kind==="drive"?"A 12 N drive acts to the right. Event halves the gap to steady velocity.":
    rise?"Right on the track represents increasing height. Use g = 10 m/s². Event marks the top. Gravity stays downward after reversal.":
    stop?"An extra 6 N of sliding friction opposes travel. Stop at the first zero. Final force is the value just before stopping.":
    "Switch off the "+D+" N drive at Event, after "+f(boundary)+" s. At the switch the force reading is for the new phase.";
  const guide="Mass "+mass+" kg, drag coefficient "+k+" kg/s, initial velocity "+u+" m/s, initial coordinate zero. "+notes;
  const tip=stop?"The constant resistance applies during forward sliding only. Continuing that equation beyond rest would create a false reversal.":
    "Subtract the constant solution of each velocity equation. The remaining difference decays exponentially with time constant m/k.";
  const report=stop?"First stop = "+f(boundary)+" s. Distance = "+f(read(boundary).x)+" m.":
    rise?"Top at "+f(boundary)+" s. Height gain = "+f(read(boundary).x)+" m.":
    cut?"Speed at switch = "+f(read(boundary).v)+" m/s. Limiting distance = "+f(V*boundary)+" m.":
    kind==="coast"?"Half-life = "+f(boundary)+" s. Limiting distance = "+f(tau*u)+" m.":
    "Steady velocity = "+f(V)+" m/s. Halfway reading = "+f(read(boundary).v)+" m/s.";
  const formula=cut?"m\\frac{dv}{dt}=D-kv,\\quad D\\to0":"m\\frac{dv}{dt}="+(D||"")+"-"+(k===1?"":k)+"v";
  return {...trace({title,mass,read,duration,event:stop?undefined:8,formula,guide,tip,report}),u,D,k,tau,V,boundary,stop,cut,rise};
}

export type FMLinearDragModel="fmLinearDragCoast"|"fmLinearDragDrive"|"fmLinearDragRise"|"fmLinearDragBrake"|"fmLinearDragCut";
export function linearTrial(model:FMLinearDragModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmLinearDragCoast")return drag("coast",i,j);
  if(model==="fmLinearDragDrive")return drag("drive",i,j);
  if(model==="fmLinearDragRise")return drag("rise",i,j);
  if(model==="fmLinearDragBrake")return drag("stop",i,j);
  return drag("switch",i,j);
}

const lab=storyLabs(linearTrial,"Time step");
export const fmLinearDragLabs={
  fmLinearDragCoast:lab("fmLinearDragCoast","Test a half-life","Start at 12 m/s","Set drag to 2 kg/s"),
  fmLinearDragDrive:lab("fmLinearDragDrive","Start above or below balance","Start at 10 m/s","Double mass to 4 kg"),
  fmLinearDragRise:lab("fmLinearDragRise","Follow a change of direction","Launch at 20 m/s","Set drag to 2 kg/s"),
  fmLinearDragBrake:lab("fmLinearDragBrake","Measure a finite stop","Start at 12 m/s","Set drag to 2 kg/s"),
  fmLinearDragCut:lab("fmLinearDragCut","Remove the drive","Use drive 16 N","Set drag to 2 kg/s")
};
export const isFMLinearDragModel=(key:string):key is FMLinearDragModel=>Object.hasOwn(fmLinearDragLabs,key);
