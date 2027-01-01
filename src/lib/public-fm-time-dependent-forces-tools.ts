import {storyLabs} from "./public-fm-story";
import {trace} from "./public-fm-motion-trace";

function clock(kind:"poly"|"fade"|"pulse"|"tail"|"product",i:number,j:number){
  const mass=j?3:2;
  if(kind==="poly"){
    const u=i?-2:1,b=6/mass;
    return trace({title:"A polynomial drive",mass,duration:4,event:8,
      formula:"F=12t-6t^2",
      guide:"A "+mass+" kg cart leaves the point x = 3 m at "+u+" m/s. Compare the impulse up to the first force sign change with the impulse over 4 s.",
      tip:"Integrate the acceleration from time zero. With a negative starting velocity there can be a reversal before the force changes sign.",
      read:t=>({x:3+u*t+b*(t**3/3-t**4/12),v:u+b*(t*t-t**3/3),a:b*(2*t-t*t)})});
  }
  if(kind==="fade"){
    const u=i?-1:-2,b=12/mass;
    return trace({title:"A fading push",mass,duration:4,
      formula:"F=12e^{-t}",
      guide:"A "+mass+" kg particle begins at the origin with velocity "+u+" m/s. Estimate the first reversal. Read the signed displacement at the end.",
      tip:"Compare the impulse 12(1 − exp(−t)) with the magnitude of the initial momentum.",
      read:t=>({x:(u+b)*t+b*Math.expm1(-t),v:u-b*Math.expm1(-t),a:b*Math.exp(-t)})});
  }
  if(kind==="pulse"){
    const w=i?2:1,b=6/mass;
    return trace({title:"One full force cycle",mass,duration:2*Math.PI/w,event:8,
      formula:i?"F=6\\cos(2t)":"F=6\\cos t",
      guide:"A "+mass+" kg puck starts at rest at zero. Inspect the two signed areas in one cycle. Event marks half a cycle.",
      tip:"The first integration gives a sine term. The second needs a constant so that the position starts at zero.",
      read:t=>({x:b*(1-Math.cos(w*t))/w**2,v:b*Math.sin(w*t)/w,a:b*Math.cos(w*t)})});
  }
  if(kind==="tail"){
    const b=12/mass;
    return trace({title:"Compare two force tails",mass,duration:4,
      formula:i?"F=12/(1+t)^2":"F=12/(1+t)",
      guide:"A "+mass+" kg cart starts at rest at the origin. Do both force laws give a bounded velocity as time grows?",
      tip:"The first impulse contains a logarithm. The inverse-square force has a finite total impulse.",
      read:t=>i?{x:b*(t-Math.log1p(t)),v:b*t/(1+t),a:b/(1+t)**2}:
        {x:b*((1+t)*Math.log1p(t)-t),v:b*Math.log1p(t),a:b/(1+t)}});
  }
  const u=i?-1:1,b=12/mass;
  return trace({title:"A pulse with delayed peak",mass,duration:4,event:4,
    formula:"F=12te^{-t}",
    guide:"A "+mass+" kg body starts at x = 0 with velocity "+u+" m/s. Compare the instant of greatest force with the greatest velocity on the interval.",
    tip:"Use integration by parts for the impulse. Force starts decreasing after the peak but it still increases velocity.",
    read:t=>({x:(u+b)*t+b*((t+2)*Math.exp(-t)-2),v:u+b*(1-(t+1)*Math.exp(-t)),a:b*t*Math.exp(-t)})});
}

export type FMTimeForcesModel="fmTimeForcesPolynomial"|"fmTimeForcesFade"|"fmTimeForcesCycle"|"fmTimeForcesTail"|"fmTimeForcesProduct";
export function clockTrial(model:FMTimeForcesModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmTimeForcesPolynomial")return clock("poly",i,j);
  if(model==="fmTimeForcesFade")return clock("fade",i,j);
  if(model==="fmTimeForcesCycle")return clock("pulse",i,j);
  if(model==="fmTimeForcesTail")return clock("tail",i,j);
  return clock("product",i,j);
}

const lab=storyLabs(clockTrial,"Time step");
export const fmTimeForcesLabs={
  fmTimeForcesPolynomial:lab("fmTimeForcesPolynomial","Integrate the signed drive","Start at −2 m/s","Use a 3 kg cart"),
  fmTimeForcesFade:lab("fmTimeForcesFade","Locate the first reversal","Start at −1 m/s","Use a 3 kg mass"),
  fmTimeForcesCycle:lab("fmTimeForcesCycle","Follow one force cycle","Double frequency","Use a 3 kg puck"),
  fmTimeForcesTail:lab("fmTimeForcesTail","Compare total impulses","Square the denominator","Use a 3 kg cart"),
  fmTimeForcesProduct:lab("fmTimeForcesProduct","Measure a delayed pulse","Launch at −1 m/s","Use a 3 kg body")
};
export const isFMTimeForcesModel=(key:string):key is FMTimeForcesModel=>Object.hasOwn(fmTimeForcesLabs,key);
