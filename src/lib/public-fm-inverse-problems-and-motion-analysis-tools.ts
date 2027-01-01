import {storyLabs} from "./public-fm-story";
import {trace} from "./public-fm-motion-trace";
import {motionValue as f} from "./public-m1-motion";

function analyse(kind:"fit"|"gate"|"peak"|"impulse"|"gap",i:number,j:number){
  const fit=kind==="fit",gate=kind==="gate",peak=kind==="peak",impulse=kind==="impulse";
  const mass=2,u=fit?(i?-1:1):gate?10:peak?(i?5:3):impulse?(i?4:3):i?12:6;
  const A=fit?6:impulse?(j?6:4):0,B=fit?(j?3:6):0;
  const X=gate?(j?8:4):(j?12:6),w=i?6:2;
  const rate=gate?(u-w)/X:u/X;
  const T=fit?2:gate?Math.log(u/w)/rate:peak?u:impulse?Math.log(2):1/rate;
  const duration=peak?T+(j?2:1):impulse?4*T:2*T;
  const read=(t:number)=>{
    if(fit)return {x:u*t+A*t*t/4-B*t**3/12,v:u+A*t/2-B*t*t/4,a:(A-B*t)/2};
    if(gate){
      const v=u*Math.exp(-rate*t);
      return {x:(u-v)/rate,v,a:-rate*v};
    }
    if(peak)return {x:u*t+(u-1)*t*t/2-t**3/3,v:(t+1)*(u-t),a:u-1-2*t};
    if(impulse)return {x:(u-A)*t-A*Math.expm1(-t),v:u+A*Math.expm1(-t),a:-A*Math.exp(-t)};
    const z=1+rate*t;
    return {x:u*t/z,v:u/(z*z),a:-2*rate*u/z**3};
  };
  const p=read(T),turn=impulse&&A>u?Math.log(A/(A-u)):undefined;
  const title={fit:"Reconstruct a force",gate:"Calibrate the drag",peak:"Find the fastest instant",impulse:"Can the push reverse it?",gap:"Measure the remaining gap"}[kind];
  const formula=fit?"F=A-Bt":gate?"F=-kv":peak?"v=(t+1)("+u+"-t)":impulse?"F=-"+(2*A)+"e^{-t}":"v=\\frac{"+u+"}{(1+bt)^2}";
  const guide="A 2 kg cart starts at the origin at "+u+" m/s. "+
    (fit?"At 2 s, position is "+f(p.x)+" m and velocity is "+f(p.v)+" m/s. Use both readings to infer A and B.":
     gate?"A gate at "+X+" m records "+w+" m/s. Find k before checking the event.":
     peak?"Check the two ends and any stationary velocity. Compare speeds over "+duration+" s.":
     impulse?"Event marks half the available impulse. Predict whether the cart turns.":
     "At "+f(T)+" s the position is "+f(p.x)+" m. Infer b and predict the limiting position.");
  const tip=fit?"Impulse gives one linear relation. Integrate again for position to obtain an independent relation.":
    gate?"For positive velocity, divide the spatial force equation by velocity. The velocity drops linearly with distance.":
    peak?"The positive zero of velocity marks a turn. The largest speed can occur at the later endpoint.":
    impulse?"Compare the magnitude of the total impulse with the initial momentum. Equality leaves positive velocity at every finite time.":
    "Express the difference between the limiting position and current position as a positive fraction.";
  const report=fit?"Recovered A = "+A+" N and B = "+B+" N/s.":
    gate?"Drag coefficient = "+f(mass*rate)+" kg/s. Gate time = "+f(T)+" s.":
    peak?"First turn at "+T+" s. Maximum speed = "+f(Math.max((u+1)**2/4,Math.abs(read(duration).v)))+" m/s.":
    impulse?(turn?"First reversal at "+f(turn)+" s.":"No finite reversal.")+" Limiting velocity = "+f(u-A)+" m/s.":
    "Recovered b = "+f(rate)+" per second. Limiting position = "+X+" m.";
  return {...trace({title,mass,duration,read,event:peak?undefined:impulse?4:8,guide,tip,report,formula}),u,A,B,X,w,rate,T,turn,fit,gate,peak,impulse};
}

export type FMInverseMotionModel="fmInverseMotionFit"|"fmInverseMotionGate"|"fmInverseMotionPeak"|"fmInverseMotionImpulse"|"fmInverseMotionGap";
export function inverseTrial(model:FMInverseMotionModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmInverseMotionFit")return analyse("fit",i,j);
  if(model==="fmInverseMotionGate")return analyse("gate",i,j);
  if(model==="fmInverseMotionPeak")return analyse("peak",i,j);
  if(model==="fmInverseMotionImpulse")return analyse("impulse",i,j);
  return analyse("gap",i,j);
}

const lab=storyLabs(inverseTrial,"Time step");
export const fmInverseMotionLabs={
  fmInverseMotionFit:lab("fmInverseMotionFit","Recover two force coefficients","Start at −1 m/s","Use the gentler slope"),
  fmInverseMotionGate:lab("fmInverseMotionGate","Find drag from a gate","Read 6 m/s","Set the gate at 8 m"),
  fmInverseMotionPeak:lab("fmInverseMotionPeak","Compare all speed candidates","Turn at 5 s","Observe one more second"),
  fmInverseMotionImpulse:lab("fmInverseMotionImpulse","Test for reversal","Start at 4 m/s","Use a 12 N initial pull"),
  fmInverseMotionGap:lab("fmInverseMotionGap","Prove a bound from a reading","Start at 12 m/s","Double the limiting distance")
};
export const isFMInverseMotionModel=(key:string):key is FMInverseMotionModel=>Object.hasOwn(fmInverseMotionLabs,key);
