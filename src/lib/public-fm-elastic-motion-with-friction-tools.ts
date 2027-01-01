import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function resistance(kind:"hold"|"early"|"coast"|"down"|"up",n:number,i:number,j:number){
  const hold=kind==="hold",down=kind==="down",hill=down||kind==="up";
  const k=down&&i?40:20,m=hold&&!i?1:2,sn=hill?.6:0,cs=hill?.8:1;
  const mu=hold?(j?.4:.2):hill?(j?.25:.125):kind==="early"?(j?.5:.4):(j?.25:.2);
  const R=m*10*cs,F=mu*R,G=m*10*sn,dir=down?1:-1;
  const x0=hold?n/20:down?0:hill?(i?1.6:1.2):kind==="early"?(i?.7:.6):(i?.8:.6);
  const startDrive=G-k*x0,held=Math.abs(startDrive)<=F+1e-8;
  const turning=2*(G-dir*F)/k-x0;
  const slack=!down&&turning< -1e-8&&!hold;
  const stop=hold?0:slack?k*x0*x0/(2*(G+F)):Math.abs(turning-x0);
  const sample=(h:number)=>{
    const s=stop*h/16,x=x0+dir*s,T=k*Math.max(0,x),drive=G-T;
    const loss=s*F,kinetic=Math.max(0,k*x0*x0/2-T*T/(2*k)+G*dir*s-loss);
    const endpoint=hold||h===16;
    const staticOK=endpoint&&Math.abs(drive)<=F+1e-8;
    const friction=staticOK?-drive:endpoint?-Math.sign(drive)*F:-dir*F;
    const state=staticOK?"Can stay at rest":endpoint?drive<0?"Starts towards A":"Starts away from A":x< -1e-8?"Sliding · cord slack":x<1e-8?"At natural length":"Sliding · cord active";
    return {s,x,T,kinetic,loss,v:h===16?0:Math.sqrt(2*kinetic/m),drive,friction,state,staticOK,a:(drive+friction)/m};
  };
  const p=sample(n),end=sample(16);
  const title={hold:"Can friction hold it?",early:"Stop under tension",coast:"Coast after slackening",down:"Down a rough incline",up:"Up a rough incline"}[kind];
  const guide=(hill?"The plane falls right with sine 0.6.":"Horizontal track.")+" A is the left anchor. Use g = 10 m/s². Mass "+m+" kg, natural length 2 m, stiffness "+k+" N/m, coefficient "+mu+". "+
    (hold?"Choose the release extension. Right is positive. Arrows show tension above and friction below.":
    "Start from rest at extension "+x0+" m. Positive is away from A. At the stop retest friction. Arrows show tension above and friction below. U includes gravity and elasticity.");
  const tip=hold?"Compare the force needed for rest with the maximum static force. Equality still allows rest.":
    "Subtract friction times path length from the energy available. A negative x means that the cord has spare length. At the stop use the new tendency to move.";
  const report=hold?"Pull = "+f(p.T)+" N. Limit = "+f(F)+" N. "+p.state+".":
    "Stopping distance = "+f(stop)+" m. Final x = "+f(end.x)+" m. "+end.state+".";
  const row=(name:string,z:typeof p)=>[name,f(z.x),f(z.T),f(z.friction),f(z.a)];
  const rows=hold?[row("Release",p)]:[row("Start",sample(0)),row("Trial",p),row("Stop",end)];
  return {kind,hold,down,hill,k,m,mu,sn,cs,R,F,G,dir,x0,held,turning,slack,stop,sample,p,end,
    title,guide,tip,report,rows,formula:hold?"\\lvert f_s\\rvert\\le\\mu R":"K+U+\\mu Rs=K_0+U_0",
    columns:["Event","x (m)","T (N)","f (N)","a (m/s²)"],caption:"Tension magnitude, signed friction and acceleration"};
}

export type FMElasticFrictionModel="fmElasticFrictionHold"|"fmElasticFrictionStop"|"fmElasticFrictionCoast"|"fmElasticFrictionDown"|"fmElasticFrictionUp";
export function frictionTrial(model:FMElasticFrictionModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmElasticFrictionHold")return resistance("hold",values[0],i,j);
  if(model==="fmElasticFrictionStop")return resistance("early",values[0],i,j);
  if(model==="fmElasticFrictionCoast")return resistance("coast",values[0],i,j);
  if(model==="fmElasticFrictionDown")return resistance("down",values[0],i,j);
  return resistance("up",values[0],i,j);
}

const lab=storyLabs(frictionTrial,"Trial");
export const fmElasticFrictionLabs={
  fmElasticFrictionHold:lab("fmElasticFrictionHold","Check the static limit","Double the mass","Use coefficient 0.4"),
  fmElasticFrictionStop:lab("fmElasticFrictionStop","Test an early stop","Start at 0.7 m","Use coefficient 0.5"),
  fmElasticFrictionCoast:lab("fmElasticFrictionCoast","Test the slack interval","Start at 0.8 m","Use coefficient 0.25"),
  fmElasticFrictionDown:lab("fmElasticFrictionDown","Descend the track","Use 40 N/m","Use coefficient 0.25"),
  fmElasticFrictionUp:lab("fmElasticFrictionUp","Climb towards the anchor","Start at 1.6 m","Use coefficient 0.25")
};
export const isFMElasticFrictionModel=(key:string):key is FMElasticFrictionModel=>Object.hasOwn(fmElasticFrictionLabs,key);
