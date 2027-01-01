import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function run(kind:"fall"|"offset"|"launch"|"hill"|"bench",i:number,j:number){
  const bench=kind==="bench",hill=kind==="hill",offset=kind==="offset",launch=kind==="launch";
  const k=bench?(j?100:25):offset?20:j?40:20;
  const m=hill?2:kind==="fall"&&i?2:offset&&j?2:1;
  const sn=bench?0:hill?(i?.8:.6):1,cs=Math.sqrt(1-sn*sn);
  const drive=10*m*sn,eq=drive/k,omega=Math.sqrt(k/m);
  const x0=bench?(i?-.8:-.4):offset?eq+(i?.25:-.25):0;
  const u=launch?(i?4:3):0,dir=x0>eq?-1:1;
  const radius=Math.hypot(x0-eq,u/omega),peak=radius*omega,turn=eq+dir*radius;
  const angle=Math.atan2(u/omega,Math.abs(x0-eq)),time1=(Math.PI/2-angle)/omega;
  const duration=(Math.PI-angle)/omega;
  const at=(n:number)=>{
    const t=n<8?time1*n/8:time1+(duration-time1)*(n-8)/8;
    const phi=angle+t*omega;
    const x=eq-dir*radius*Math.cos(phi),v=dir*peak*Math.sin(phi);
    return {x,v,t,a:(drive-k*x)/m};
  };
  const square=(x:number)=>u*u+2*drive*(x-x0)/m-k*(x*x-x0*x0)/m;
  const title={fall:"The first descent",offset:"Start away from balance",launch:"Launch downwards",hill:"A smooth incline",bench:"A compressed spring"}[kind];
  const guide=(bench?"A horizontal spring on a smooth bench, fixed on the left. Right is positive.":
    hill?"A cord parallel to a smooth downhill track of sine "+sn+". Downhill is positive.":
    "Vertical hanging cord. Down is positive.")+" Natural length 2 m, mass "+m+" kg, stiffness "+k+" N/m, g = 10 m/s². Start at x = "+f(x0)+" m with speed "+u+" m/s. Take θ as the angle below horizontal. The two playback intervals meet at maximum speed. Read physical time on the slider.";
  const tip="Measure x from natural length. The speed squared is a downward quadratic. Its vertex lies on this path. The first turning point is the zero ahead in the direction of travel.";
  const report="Peak speed = "+f(peak)+" m/s at x = "+f(eq)+" m. First turn at x = "+f(turn)+" m.";
  const rows=[0,8,16].map((n,h)=>{
    const p=at(n);
    return [["Start","Peak","Turn"][h],f(p.x),f(p.v),f(p.a)];
  });
  return {title,guide,tip,report,rows,bench,hill,k,m,sn,cs,drive,eq,x0,u,dir,peak,turn,at,square,
    formula:"v^2=u^2+2g\\sin\\theta(x-x_0)-\\tfrac{k}{m}(x^2-x_0^2)",
    columns:["Event","x (m)","v (m/s)","a (m/s²)"],caption:"Signed displacement from natural length, velocity and acceleration"};
}

export type FMElasticTurnsModel="fmElasticTurnsDrop"|"fmElasticTurnsOffset"|"fmElasticTurnsLaunch"|"fmElasticTurnsIncline"|"fmElasticTurnsCompression";
export function turnTrial(model:FMElasticTurnsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmElasticTurnsDrop")return run("fall",i,j);
  if(model==="fmElasticTurnsOffset")return run("offset",i,j);
  if(model==="fmElasticTurnsLaunch")return run("launch",i,j);
  if(model==="fmElasticTurnsIncline")return run("hill",i,j);
  return run("bench",i,j);
}

const lab=storyLabs(turnTrial,"Journey step");
export const fmElasticTurnsLabs={
  fmElasticTurnsDrop:lab("fmElasticTurnsDrop","Trace a first descent","Double the mass","Double the stiffness"),
  fmElasticTurnsOffset:lab("fmElasticTurnsOffset","Displace the equilibrium","Start below balance","Use 2 kg"),
  fmElasticTurnsLaunch:lab("fmElasticTurnsLaunch","Start with a downward velocity","Launch at 4 m/s","Use 40 N/m"),
  fmElasticTurnsIncline:lab("fmElasticTurnsIncline","Move along a slope","Steepen to sine 0.8","Use 40 N/m"),
  fmElasticTurnsCompression:lab("fmElasticTurnsCompression","Release a compressed spring","Compress by 0.8 m","Fit a 100 N/m spring")
};
export const isFMElasticTurnsModel=(key:string):key is FMElasticTurnsModel=>Object.hasOwn(fmElasticTurnsLabs,key);
