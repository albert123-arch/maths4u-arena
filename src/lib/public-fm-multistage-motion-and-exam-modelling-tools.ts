import {storyLabs} from "./public-fm-story";
import {trace} from "./public-fm-motion-trace";
import {motionValue as f} from "./public-m1-motion";

function stages(kind:"trigger"|"flight"|"motor"|"fluid"|"brake",i:number,j:number){
  const trigger=kind==="trigger",flight=kind==="flight",motor=kind==="motor",fluid=kind==="fluid",brake=kind==="brake";
  const mass=2,u=trigger?(i?2:0):flight?(i?5:0):motor?(i?4:2):fluid?(i?12:8):i?2:0;
  const timer=j?.5:2,T=trigger?Math.min(1,timer):motor?(36-u*u)/12:fluid?Math.log(2):2;
  const k=motor?(j?1:2):fluid?(j?1:.5):brake?(j?4/3:4):0;
  const drive=flight?(j?25:20):12;
  const first=(t:number)=>{
    if(motor){
      const v=Math.sqrt(u*u+12*t);
      return {x:(v**3-u**3)/18,v,a:6/v};
    }
    if(fluid){
      const v=u*Math.exp(-t);
      return {x:u-v,v,a:-v};
    }
    const c=brake?0:drive/2,b=brake?(4-u)/2:flight?-5:-3;
    return {x:u*t+c*t*t/2+b*t**3/6,v:u+c*t+b*t*t/2,a:c+b*t};
  };
  const switchState=first(T),{x:X,v:W}=switchState;
  const duration=brake?T+mass*W/k:2*T;
  const read=(t:number)=>{
    if(t<T)return first(t);
    const s=t-T;
    if(motor){
      const v=W*Math.exp(-k*s/mass);
      return {x:X+mass*(W-v)/k,v,a:-k*v/mass};
    }
    if(fluid){
      const z=k*W*s/mass,v=W/(1+z);
      return {x:X+mass*Math.log1p(z)/k,v,a:-k*v*v/mass};
    }
    const a=trigger?0:flight?-10:-k/mass;
    return {x:X+W*s+a*s*s/2,v:W+a*s,a};
  };
  const title={trigger:"First trigger wins",flight:"Powered lift and flight",motor:"Power cut and coast",fluid:"Change of resistance",brake:"End at first rest"}[kind];
  const formula=trigger?"12-6t\\ \\to\\ 0":flight?(drive+"-10t\\ \\to\\ -20"):
    motor?"12/v\\ \\to\\ -"+(j?"":"2")+"v":fluid?"-2v\\ \\to\\ -"+(j?"":"0.5")+"v^2":
    (4-u)+"t\\ \\to\\ -"+(j?"4/3":"4");
  const guide="Resultant forces in N before and after the event. A 2 kg body starts at "+u+" m/s at the origin. "+
    (trigger?"Coast after gaining 4.5 m/s or at "+timer+" s, whichever comes first.":
     flight?"Right is up. Thrust ends at 2 s. Take g = 10 m/s².":
     motor?"Cut power at 6 m/s. Predict the limiting position.":
     fluid?"Switch to quadratic resistance at half speed.":
     "Apply the brake at 2 s. End at first rest.")+" Event shows the new force.";
  const tip=trigger?"Solve the speed condition on the first branch and compare the earliest admissible root with the timer.":
    flight?"Use the height and velocity at cutoff as the initial data for vertical motion under gravity.":
    motor?"The speed decays exponentially after cutoff. Add the limiting coast to the powered distance.":
    fluid?"The drag law changes instantaneously. The velocity is continuous and the second distance grows logarithmically.":
    "The brake impulse must cancel the momentum at the switch. The force at the endpoint is the value just before rest.";
  const report=trigger?"Switch at "+f(T)+" s. Speed = "+f(W)+" m/s.":
    flight?"Apex at "+f(T+W/10)+" s. Height = "+f(X+W*W/20)+" m.":
    motor?"Cut at "+f(T)+" s. Limiting position = "+f(X+mass*W/k)+" m.":
    fluid?"Switch speed = "+f(W)+" m/s. Additional time to halve again = "+f(mass/(k*W))+" s.":
    "Stop at "+f(duration)+" s. Final position = "+f(read(duration).x)+" m.";
  return {...trace({title,mass,duration,read,event:brake&&j?4:8,guide,tip,report,formula:"F:\\ "+formula}),
    u,k,T,X,W,drive,timer,first,forceBefore:mass*switchState.a,trigger,flight,motor,fluid,brake};
}

export type FMMotionStagesModel="fmMotionStagesTrigger"|"fmMotionStagesFlight"|"fmMotionStagesMotor"|"fmMotionStagesFluid"|"fmMotionStagesBrake";
export function switchTrial(model:FMMotionStagesModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmMotionStagesTrigger")return stages("trigger",i,j);
  if(model==="fmMotionStagesFlight")return stages("flight",i,j);
  if(model==="fmMotionStagesMotor")return stages("motor",i,j);
  if(model==="fmMotionStagesFluid")return stages("fluid",i,j);
  return stages("brake",i,j);
}

const lab=storyLabs(switchTrial,"Time step");
export const fmMotionStagesLabs={
  fmMotionStagesTrigger:lab("fmMotionStagesTrigger","Compare two triggers","Start at 2 m/s","Set timer to 0.5 s"),
  fmMotionStagesFlight:lab("fmMotionStagesFlight","Cut thrust and rise","Launch at 5 m/s","Add 5 N of thrust"),
  fmMotionStagesMotor:lab("fmMotionStagesMotor","Switch off the motor","Start at 4 m/s","Halve the drag coefficient"),
  fmMotionStagesFluid:lab("fmMotionStagesFluid","Change the drag law","Start at 12 m/s","Double quadratic drag"),
  fmMotionStagesBrake:lab("fmMotionStagesBrake","Predict the stop","Start at 2 m/s","Use a weaker brake")
};
export const isFMMotionStagesModel=(key:string):key is FMMotionStagesModel=>Object.hasOwn(fmMotionStagesLabs,key);
