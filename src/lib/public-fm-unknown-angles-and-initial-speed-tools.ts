import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function inverse(kind:"level"|"raised"|"lower"|"fixed"|"timed",i:number,j:number){
  const dual=kind==="level"||kind==="raised"||kind==="lower";
  const D=kind==="level"?(i?24:32):kind==="timed"?(i?32:24):20;
  const H=kind==="level"?0:kind==="lower"?(i?-30:-16.25):kind==="raised"?(i?5:10):kind==="fixed"?(i?10:5):5;
  const U=20,C=5*D*D/(U*U),disc=D*D-4*C*(C+H);
  const T=j?2:1;
  const slopes=dual?[(D-Math.sqrt(disc))/(2*C),(D+Math.sqrt(disc))/(2*C)]:
    [kind==="fixed"?(j?1.5:1):(H+5*T*T)/D];
  const options=slopes.map(k=>{
    const ux=dual?U/Math.hypot(1,k):kind==="fixed"?D*Math.sqrt(5/(D*k-H)):D/T;
    const uy=ux*k,duration=D/ux,speed=Math.hypot(ux,uy);
    const at=(n:number)=>{
      const t=duration*n/16,x=ux*t;
      return {t,x,y:t*(uy-5*t),vy:uy-10*t};
    };
    const high=at(Math.min(16,Math.max(0,16*uy/(10*duration)))).y;
    return {k,ux,uy,speed,angle:Math.atan(k)*180/Math.PI,duration,high,at};
  });
  const chosen=dual?j:0,path=options[chosen];
  const title={level:"Two level paths",raised:"A target above release",lower:"Signed angles",fixed:"Given the launch slope",timed:"Time fixed by a sensor"}[kind];
  const given=dual?"Speed 20 m/s. Compare both rightward launch angles. The dashed path is the other solution.":
    kind==="fixed"?"The launch slope is "+path.k+". Find the least data needed to determine speed.":
    "The projectile reaches the marker after "+T+" s. Use the two positions at this same time.";
  const guide=given+" Target ("+D+", "+H+") m relative to release. Use g = 10 m/s². Assume a clear path up to the target.";
  const formula=dual?"ak^2-Dk+(H+a)=0":kind==="fixed"?"u^2=\\frac{gD^2(1+k^2)}{2(Dk-H)}":"u_x=D/T,\\quad u_y=H/T+5T";
  const tip=dual?"Here k is the tangent of the signed launch angle and a = 5D²/u². For a lower target, check whether a downward launch is permitted.":
    "Use the horizontal distance to find the time or horizontal component. The vertical equation must use exactly that time.";
  const report="Tangent = "+f(path.k)+". Speed = "+f(path.speed)+" m/s. Time to marker = "+f(path.duration)+" s.";
  const rows=options.map((z,n)=>[dual?(n?"High":"Low"):"Given",f(z.angle),f(z.ux),f(z.uy)]);
  return {D,H,C,disc,options,chosen,path,title,kind,dual,formula,guide,tip,report,rows,
    columns:["Path","Angle (°)","uₓ","uᵧ"],caption:"Signed angles and launch components in m/s"};
}

export type FMLaunchInverseModel="fmLaunchInverseLevel"|"fmLaunchInverseRaised"|"fmLaunchInverseSigned"|"fmLaunchInverseAngle"|"fmLaunchInverseTime";
export function inverseTrial(model:FMLaunchInverseModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmLaunchInverseLevel")return inverse("level",i,j);
  if(model==="fmLaunchInverseRaised")return inverse("raised",i,j);
  if(model==="fmLaunchInverseSigned")return inverse("lower",i,j);
  if(model==="fmLaunchInverseAngle")return inverse("fixed",i,j);
  return inverse("timed",i,j);
}

const lab=storyLabs(inverseTrial,"Progress to target");
export const fmLaunchInverseLabs={
  fmLaunchInverseLevel:lab("fmLaunchInverseLevel","Compare two level shots","Move marker to 24 m","Choose high path"),
  fmLaunchInverseRaised:lab("fmLaunchInverseRaised","Hit an elevated marker","Lower marker to 5 m","Choose high path"),
  fmLaunchInverseSigned:lab("fmLaunchInverseSigned","Allow a downward shot","Drop target 30 m below launch","Choose upward launch"),
  fmLaunchInverseAngle:lab("fmLaunchInverseAngle","Recover speed at a fixed angle","Raise target to 10 m","Use slope 1.5"),
  fmLaunchInverseTime:lab("fmLaunchInverseTime","Solve for both components","Move sensor to 32 m","Allow 2 seconds")
};
export const isFMLaunchInverseModel=(key:string):key is FMLaunchInverseModel=>Object.hasOwn(fmLaunchInverseLabs,key);
