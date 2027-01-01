import {storyLabs} from "./public-fm-story";
import {trace} from "./public-fm-motion-trace";
import {motionValue as f} from "./public-m1-motion";

function power(kind:"steady"|"coast"|"free"|"linear"|"load",i:number,j:number){
  const steady=kind==="steady",coast=kind==="coast",free=kind==="free",load=kind==="load";
  const mass=2,u=steady?(i?9:0):coast?(i?9:4):free?(i?4:2):i?(load?10:8):2;
  const P=steady||coast?0:free?(j?24:12):load?(j?48:24):j?36:16;
  const k=steady?(j?4:2):coast?(j?2:1):load?6:1;
  const V=steady?12/k:load?P/k:Math.sqrt(P/k);
  const finite=coast&&Boolean(j),half=Math.log(2);
  const T=steady?mass*half/k:coast?(finite?2*mass*Math.sqrt(u)/k:mass*half/k):free?1:
    load?mass*((u-V)/2+V*half)/k:mass*half/(2*k);
  const duration=finite?T:free?2:4*T;
  const read=(t:number)=>{
    if(steady||coast){
      if(finite){
        const z=1-t/T;
        return {x:u*T*(1-z**3)/3,v:u*z*z,a:-2*u*z/T};
      }
      const v=V+(u-V)*Math.exp(-k*t/mass);
      return {x:V*t+mass*(u-v)/k,v,a:k*(V-v)/mass};
    }
    if(free){
      const v=Math.sqrt(u*u+2*P*t/mass);
      return {x:mass*(v**3-u**3)/(3*P),v,a:P/(mass*v)};
    }
    if(load){
      // Solve the separated time equation on the initial side of equilibrium.
      let lo=0,hi=1;
      for(let n=0;n<52;n++){
        const z=(lo+hi)/2;
        if(mass*((u-V)*z-V*Math.log1p(-z))/k<t)lo=z;
        else hi=z;
      }
      const v=u+(V-u)*lo;
      return {x:V*t+mass*(u*u-v*v)/(2*k),v,a:(P/v-k)/mass};
    }
    const v=Math.sqrt(V*V+(u*u-V*V)*Math.exp(-2*k*t/mass));
    const x=V*t+mass/k*(u-v+V*Math.log((V+v)/(V+u)));
    return {x,v,a:(P/v-k*v)/mass};
  };
  const title={steady:"Approach to steady speed",coast:"Does the cart stop?",free:"Power into kinetic energy",linear:"Power with linear drag",load:"Work against a fixed load"}[kind];
  const formula="2\\frac{dv}{dt}="+(steady?"12-"+k+"v":coast?(finite?"-2\\sqrt v":"-v"):
    "\\frac{"+P+"}{v}"+(free?"":load?"-6":"-v"));
  const guide="A 2 kg cart starts at "+u+" m/s at the origin. "+
    (steady?"Event halves the gap to steady speed. Can the curves cross the steady value?":
      coast?(finite?"Use the square-root brake up to first rest.":"Use linear drag. Event marks half speed. Compare the remaining distance with the distance already covered."):
      "Power stays at "+P+" W. "+(free?"Compare the work and the kinetic energy gain at one second.":
      load?"Resistance is 6 N. Event halves the speed gap.":"With linear drag, event halves the gap in squared speed."));
  const tip=steady?"The sign of the initial gap stays fixed. Plot the force for either approach.":
    coast?"Separate variables and inspect the time integral down to zero speed. The distance integral has an extra factor of speed.":
    free?"At positive speed multiply the equation by velocity and integrate with respect to time.":
    load?"Subtract the work against resistance from the supplied energy. The remainder is the change in kinetic energy.":
    "After multiplying by speed, separate variables using squared speed. Compare the power input with the power lost.";
  const report=coast?(finite?"First rest at "+f(T)+" s. Travel = "+f(read(T).x)+" m.":
    "Limiting distance = "+f(mass*u/k)+" m. No finite stop."):
    free?"Energy gained = "+f(P*duration)+" J. Final speed = "+f(read(duration).v)+" m/s.":
    "Steady speed = "+f(V)+" m/s. Event speed = "+f(read(T).v)+" m/s.";
  return {...trace({title,mass,duration,read,event:finite?undefined:free?8:4,guide,tip,report,formula}),u,P,k,V,T,finite,steady,coast,free,load};
}

export type FMPowerLimitsModel="fmPowerLimitsSteady"|"fmPowerLimitsCoast"|"fmPowerLimitsFree"|"fmPowerLimitsLinear"|"fmPowerLimitsLoad";
export function powerTrial(model:FMPowerLimitsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmPowerLimitsSteady")return power("steady",i,j);
  if(model==="fmPowerLimitsCoast")return power("coast",i,j);
  if(model==="fmPowerLimitsFree")return power("free",i,j);
  if(model==="fmPowerLimitsLinear")return power("linear",i,j);
  return power("load",i,j);
}

const lab=storyLabs(powerTrial,"Time step");
export const fmPowerLimitsLabs={
  fmPowerLimitsSteady:lab("fmPowerLimitsSteady","Close a gap to steady speed","Start at 9 m/s","Set drag to 4v"),
  fmPowerLimitsCoast:lab("fmPowerLimitsCoast","Test for finite rest","Start at 9 m/s","Use square-root drag"),
  fmPowerLimitsFree:lab("fmPowerLimitsFree","Power a free cart","Start at 4 m/s","Supply 24 W"),
  fmPowerLimitsLinear:lab("fmPowerLimitsLinear","Follow squared speed","Start at 8 m/s","Supply 36 W"),
  fmPowerLimitsLoad:lab("fmPowerLimitsLoad","Balance energy with a load","Start at 10 m/s","Supply 48 W")
};
export const isFMPowerLimitsModel=(key:string):key is FMPowerLimitsModel=>Object.hasOwn(fmPowerLimitsLabs,key);
