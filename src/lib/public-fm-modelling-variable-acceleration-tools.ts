import {storyLabs} from "./public-fm-story";
import {trace} from "./public-fm-motion-trace";

function diagnose(kind:"path"|"distance"|"force"|"space"|"drag",i:number,j:number){
  const mass=j?3:2;
  if(kind==="path"){
    const origin=i?-3:2;
    return trace({title:"Differentiate a position",mass,duration:4,event:4,
      guide:"A "+mass+" kg trolley starts at "+origin+" m. Positive points right. Find the first direction change, then compare the force and velocity graphs.",
      formula:"x=t^3-6t^2+9t"+(i?"-3":"+2"),
      tip:"Velocity is the slope of position. Acceleration is the slope of velocity. A horizontal tangent on the velocity graph can occur while moving.",
      read:t=>({x:t*(t-3)**2+origin,v:3*(t-1)*(t-3),a:6*t-12})});
  }
  if(kind==="distance"){
    const b=i?3:2;
    return trace({title:"Signed area and travel",mass,duration:4,event:b*4,
      guide:"A "+mass+" kg bead starts at the origin. Velocity is signed to the right. Select Shade area, compare the reading at Event and at the end, then find distance.",
      formula:"v=t^2-"+b*b,
      tip:"Split at the zero of velocity. The signed area gives displacement. Add the magnitudes of the two areas for total distance.",
      read:t=>({x:t**3/3-b*b*t,v:t*t-b*b,a:2*t})});
  }
  if(kind==="force"){
    const A=i?18:12;
    return trace({title:"From force to velocity",mass,duration:4,event:A*4/6,
      guide:"A "+mass+" kg cart starts at the origin at 1 m/s to the right. The formula gives the signed resultant in newtons. Shade the force plot to read impulse.",
      formula:"F="+A+"-6t",
      tip:"A positive resultant increases signed velocity. Divide impulse by mass to find the change in velocity.",
      read:t=>({x:t+(A*t*t/2-t**3)/mass,v:1+(A*t-3*t*t)/mass,a:(A-6*t)/mass})});
  }
  if(kind==="space"){
    const dir=i?-1:1,start=i?3:1;
    return trace({title:"Use position as the variable",mass,duration:2,
      guide:"A "+mass+" kg particle follows the given position rule. Compare its velocity and acceleration at x = 8 m for both directions of travel.",
      formula:i?"x=(3-t)^3":"x=(1+t)^3",
      tip:"The same position can have either velocity sign. On each branch a = v dv/dx. Here both branches give the same acceleration at a given position.",
      read:t=>{const q=start+dir*t;return {x:q**3,v:3*dir*q*q,a:6*q};}});
  }
  const u=i?-8:8;
  return trace({title:"Drag and signed velocity",mass,duration:4,
    guide:"A "+mass+" kg body starts at zero with velocity "+u+" m/s. The resisting force is proportional to its signed velocity with a minus sign. Test either direction.",
    formula:"F=-\\tfrac{"+mass+"}{2}v",
    tip:"The force always opposes the current velocity. A negative velocity increasing towards zero corresponds to decreasing speed.",
    read:t=>{const v=u*Math.exp(-t/2);return {x:2*(u-v),v,a:-v/2};}});
}

export type FMMotionModelModel="fmMotionModelPath"|"fmMotionModelSigned"|"fmMotionModelNet"|"fmMotionModelSpace"|"fmMotionModelDrag";
export function motionTrial(model:FMMotionModelModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmMotionModelPath")return diagnose("path",i,j);
  if(model==="fmMotionModelSigned")return diagnose("distance",i,j);
  if(model==="fmMotionModelNet")return diagnose("force",i,j);
  if(model==="fmMotionModelSpace")return diagnose("space",i,j);
  return diagnose("drag",i,j);
}

const lab=storyLabs(motionTrial,"Time step");
export const fmMotionModelLabs={
  fmMotionModelPath:lab("fmMotionModelPath","Read the turning points","Shift start to −3 m","Use mass 3 kg"),
  fmMotionModelSigned:lab("fmMotionModelSigned","Separate distance and displacement","Start at −9 m/s","Use mass 3 kg"),
  fmMotionModelNet:lab("fmMotionModelNet","Use a force reading","Start at 18 N","Use mass 3 kg"),
  fmMotionModelSpace:lab("fmMotionModelSpace","Compare velocity branches","Travel left instead","Use mass 3 kg"),
  fmMotionModelDrag:lab("fmMotionModelDrag","Check the sign of drag","Launch to the left","Use mass 3 kg")
};
export const isFMMotionModelModel=(key:string):key is FMMotionModelModel=>Object.hasOwn(fmMotionModelLabs,key);
