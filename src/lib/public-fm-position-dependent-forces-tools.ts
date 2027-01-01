import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function work(kind:"drive"|"attract"|"exponential"|"restore"|"barrier",n:number,i:number,j:number){
  const inverse=kind==="attract",reverse=kind==="restore"&&!!j;
  const u=kind==="restore"?(i?6:4):kind==="barrier"?(i?5:3):kind==="exponential"?2:i?(inverse?3:4):2;
  const k=kind==="drive"?(j?4:2):inverse?(j?24:16):kind==="exponential"?(j?2:1):kind==="restore"?8:j?8:6;
  const start=inverse?2:0,span=kind==="drive"?10:inverse?8:4;
  const A=i?-8:8;
  const F=(x:number)=>kind==="drive"?8-k*x:inverse?-k/(x*x):kind==="exponential"?A*Math.exp(-k*x):kind==="restore"?-k*x:k*(x-2);
  const W=(x:number)=>kind==="drive"?8*x-k*x*x/2:inverse?k*(1/x-.5):kind==="exponential"?-A*Math.expm1(-k*x)/k:kind==="restore"?-k*x*x/2:k*x*(x-4)/2;
  const turn=kind==="drive"?(8+Math.sqrt(64+2*k*u*u))/k:inverse?(u*u<k/2?k/(k/2-u*u):null):
    kind==="exponential"?(A<0&&u*u<8/k?-Math.log1p(-u*u*k/8)/k:null):kind==="restore"?u/2:
    u*u<2*k?2-Math.sqrt(4-2*u*u/k):null;
  const read=(step:number)=>{
    const x=start+span*step/16,energy=u*u+W(x);
    const possible=turn===null||x<=turn+1e-9;
    const velocity=possible?(reverse?-1:1)*Math.sqrt(Math.max(0,energy)):null;
    return {x,energy,possible,velocity,force:F(x),work:W(x)};
  };
  const p=read(n),title={drive:"Vary the position force",attract:"An inverse-square pull",exponential:"A fading spatial force",restore:"Choose the velocity branch",barrier:"A forbidden interval"}[kind];
  const formula=kind==="drive"?"F=8-"+k+"x":inverse?"F=-"+k+"/x^2":kind==="exponential"?"F="+A+"e^{-"+(k===1?"":k)+"x}":kind==="restore"?"F=-8x":"F="+k+"(x-2)";
  const guide="A 2 kg particle starts at x = "+start+" m with velocity "+u+" m/s. "+(reverse?"Inspect its return branch after the right turn.":"Inspect the first outward branch.")+" The graph extends the calculation beyond any first turn. Only accessible points have a velocity.";
  const tip="Here K in joules and squared speed in SI units have equal numerical values. Track the signed work from the start and stop at the first barrier to motion.";
  const speed=(z:typeof p)=>z.velocity===null?"Unreachable":f(z.velocity)+" m/s";
  const report="Work = "+f(p.work)+" J. "+speed(p)+". "+(turn===null?"No finite turn.":"First turn at x = "+f(turn)+" m.");
  const rows=[0,4,8,12,16].map(step=>{
    const z=read(step);return [f(z.x),f(z.force),f(z.work),speed(z)];
  });
  return {kind,u,k,start,span,reverse,F,W,turn,read,p,title,formula,guide,tip,report,rows,
    columns:["x (m)","F (N)","Work (J)","Velocity"],caption:"First accessible branch and formal work at five positions"};
}

export type FMPositionForcesModel="fmPositionForcesDrive"|"fmPositionForcesInverse"|"fmPositionForcesDecay"|"fmPositionForcesSpring"|"fmPositionForcesBarrier";
export function positionTrial(model:FMPositionForcesModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmPositionForcesDrive")return work("drive",values[0],i,j);
  if(model==="fmPositionForcesInverse")return work("attract",values[0],i,j);
  if(model==="fmPositionForcesDecay")return work("exponential",values[0],i,j);
  if(model==="fmPositionForcesSpring")return work("restore",values[0],i,j);
  return work("barrier",values[0],i,j);
}

const lab=storyLabs(positionTrial,"Position step");
export const fmPositionForcesLabs={
  fmPositionForcesDrive:lab("fmPositionForcesDrive","Measure work against position","Launch at 4 m/s","Use gradient −4"),
  fmPositionForcesInverse:lab("fmPositionForcesInverse","Test escape from attraction","Launch at 3 m/s","Use strength 24"),
  fmPositionForcesDecay:lab("fmPositionForcesDecay","Reverse a spatial force","Oppose motion","Double decay rate"),
  fmPositionForcesSpring:lab("fmPositionForcesSpring","Select a restoring branch","Launch at 6 m/s","Return branch"),
  fmPositionForcesBarrier:lab("fmPositionForcesBarrier","Reject a later root","Launch at 5 m/s","Use gradient 8")
};
export const isFMPositionForcesModel=(key:string):key is FMPositionForcesModel=>Object.hasOwn(fmPositionForcesLabs,key);
