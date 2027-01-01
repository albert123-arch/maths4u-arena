import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function examine(kind:"cord"|"sensor"|"slope"|"capture"|"clear",n:number,i:number,j:number){
  const fall=kind==="cord",sensor=kind==="sensor",slope=kind==="slope",impact=kind==="capture",clear=kind==="clear";
  const k=fall?(j?32:20):sensor?(j?32:16):impact?(j?100:64):j?40:20,m=slope?2:impact?4:1;
  const u=impact?(i?12:8):0,initial=impact?m*(u/m)**2/2:0;
  const start=fall?(i?.1:.2):sensor?(i?-.75:-.5):clear?-1:0;
  const resistance=slope?(i?4:2):0,G=slope?12:fall||clear?10:0;
  const sign=impact?-1:1,barrier=clear?(i?2.5:1.5):null;
  const E=(x:number)=>k*(sensor||impact?x:Math.max(0,x))**2/2;
  const free=G-resistance;
  const target=impact?Math.sqrt(2*initial/k):sensor?-2*start:
    (free+Math.sqrt(free**2+2*k*(E(start)-free*start)))/k-start;
  const stop=Math.min(target,barrier??target),blocked=barrier!==null&&target>barrier+1e-9;
  const measure=(step:number)=>{
    const s=stop*step/16,x=start+sign*s,stored=E(x),loss=resistance*s;
    const K=Math.max(0,initial+E(start)+G*s-loss-stored);
    const v2=2*K/m;
    return {s,x,stored,loss,K,v2,length:2+x};
  };
  const p=measure(n),end=measure(16),middle=measure(8);
  const title={cord:"Infer a second turn",sensor:"A spring between sensors",slope:"A stop on a slope",capture:"Capture then compress",clear:"Test the clearance"}[kind];
  const input=fall?"Release 1 kg from rest on a vertical cord extended "+start+" m. Check the second rest position.":
    sensor?"Release 1 kg from compression "+(-start)+" m on a smooth bench. Locate equal speed readings on opposite sides.":
    slope?"Release 2 kg from zero extension down a slope with sine 0.6. Friction limit "+resistance+" N. Check the first stop.":
    impact?"A 1 kg puck at "+u+" m/s sticks to a stationary 3 kg carriage at zero compression. Smooth track. The graph starts after capture (§3.6). M is the combined mass.":
    "Release 1 kg at 1 m below a peg. The floor is another "+barrier+" m down. Stop at the earlier of floor and turn.";
  const guide=input+" Natural length 2 m, stiffness "+k+" N/m, g = 10 m/s². s measures travel from the start of the elastic calculation.";
  const tip=impact?"Use momentum during capture. Only the kinetic energy left after capture is available for compression.":
    slope?"Subtract friction times distance. At zero speed decide whether static friction can balance the remaining forces.":
    "The curve shows the kinetic energy on the accessible interval. A positive final value means a boundary has intervened.";
  const result=blocked?"Floor reached first":slope?Math.abs(k*end.x-G)>resistance+1e-8?"Reverses":"Can stay at rest":"Turn reached";
  const report=result+". Travel = "+f(stop)+" m. Final length = "+f(end.length)+" m. Final kinetic energy = "+f(end.K)+" J.";
  const rows=[measure(0),middle,end].map((q,h)=>[["Start","Halfway","End"][h],f(q.length),f(q.stored),f(q.K),f(q.v2)]);
  return {kind,sensor,slope,impact,clear,m,k,start,u,initial,resistance,G,sign,target,stop,blocked,measure,p,end,title,guide,tip,report,rows,
    formula:impact?"mu=MV,\\quad MV^2=kx_{\\max}^2":"K=K_0+E_0-E+W_g-W_{\\rm lost}",
    columns:["Point","L (m)","E (J)","K (J)","v² (SI)"],caption:"Measured length, elastic and kinetic energies, and squared speed"};
}

export type FMElasticExamModel="fmElasticExamCord"|"fmElasticExamSensors"|"fmElasticExamRough"|"fmElasticExamImpact"|"fmElasticExamFloor";
export function examTrial(model:FMElasticExamModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmElasticExamCord")return examine("cord",values[0],i,j);
  if(model==="fmElasticExamSensors")return examine("sensor",values[0],i,j);
  if(model==="fmElasticExamRough")return examine("slope",values[0],i,j);
  if(model==="fmElasticExamImpact")return examine("capture",values[0],i,j);
  return examine("clear",values[0],i,j);
}

const lab=storyLabs(examTrial,"Travel");
export const fmElasticExamLabs={
  fmElasticExamCord:lab("fmElasticExamCord","Reconstruct a turning point","Use initial stretch 0.1 m","Use 32 N/m"),
  fmElasticExamSensors:lab("fmElasticExamSensors","Compare speed sensors","Compress by 0.75 m","Use 32 N/m"),
  fmElasticExamRough:lab("fmElasticExamRough","Decide whether motion restarts","Increase friction to 4 N","Use 40 N/m"),
  fmElasticExamImpact:lab("fmElasticExamImpact","Capture a puck","Use 12 m/s","Use 100 N/m"),
  fmElasticExamFloor:lab("fmElasticExamFloor","Check a floor constraint","Allow 2.5 m of travel","Use 40 N/m")
};
export const isFMElasticExamModel=(key:string):key is FMElasticExamModel=>Object.hasOwn(fmElasticExamLabs,key);
