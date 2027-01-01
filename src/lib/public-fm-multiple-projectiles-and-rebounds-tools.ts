import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function xy(x0:number,y0:number,vx:number,u:number,t:number){
  return {x:x0+vx*t,y:y0+t*(u-5*t),vx,vy:u-10*t};
}

function pair(delay:number,D:number,miss:number){
  const stop=(D+10*delay)/20,elapsed=stop-delay;
  const a=(t:number)=>xy(0,0,10,20,t);
  const up=(a(stop).y+5*elapsed**2)/elapsed-miss;
  const b=(t:number)=>xy(D,0,-10,up,t);
  const at=(n:number)=>{
    const t=stop*n/16;
    return {t,p:a(t),other:t<delay?null:b(t-delay)};
  };
  const gap=a(stop).y-b(elapsed).y;
  const rows=[["A",f(stop),f(a(stop).x),f(a(stop).y)],["B",f(elapsed),f(b(elapsed).x),f(b(elapsed).y)]];
  return {two:true as const,D,delay,up,stop,elapsed,a,b,at,gap,rows,
    title:delay?"Two launch times":"Two simultaneous launches",
    guide:"A starts at (0, 0) m with (10, 20) m/s. B starts at ("+D+", 0) m with (−10, "+f(up)+") m/s after "+delay+" s. Use g = 10 m/s². Stop at equal x. The hollow marker is A. The solid marker is B.",
    tip:"Set the two horizontal coordinates equal, using B’s own elapsed time. Check both heights at that same global instant. A shared x alone does not imply a meeting.",
    report:"Equal x at "+f(stop)+" s. Height gap = "+f(gap)+" m. "+(Math.abs(gap)<1e-8?"They meet.":"They miss."),
    formula:"10t=D-10(t-\\delta)",columns:["Ball","Age (s)","x (m)","y (m)"],caption:"Elapsed flight times and positions at equal x"};
}

function rebound(kind:"floor"|"wall"|"ramp",i:number,j:number){
  const wall=kind==="wall",ramp=kind==="ramp",e=j?1:.5;
  const ux=kind==="floor"?(i?12:8):10,uy=wall?15:ramp?(i?20:15):10;
  const first=wall?(i?2:1):ramp?(uy-ux/2)/5:uy/5;
  const before=(t:number)=>xy(0,0,ux,uy,t);
  const contact=before(first);
  const nx=wall?-1:ramp?-.5:0,ny=wall?0:1;
  const dot=nx*ux+ny*contact.vy,scale=(1+e)*dot/(nx*nx+ny*ny);
  const vx=ux-scale*nx,vy=contact.vy-scale*ny;
  const after=(t:number)=>xy(contact.x,contact.y,vx,vy,t);
  const second=wall?uy/5-first:(vy+nx*vx)/5,stop=first+second;
  const at=(n:number)=>{
    const t=stop*n/16;
    return {t,p:t<first?before(t):after(t-first),other:null};
  };
  const title=wall?"A smooth vertical wall":ramp?"A smooth inclined plane":"A smooth horizontal floor";
  const boundary=wall?"Wall at x = "+contact.x+" m. Stop when the particle reaches the floor.":
    ramp?"Plane y = x/2. Stop at the next contact with the plane.":"Stop at the second floor contact.";
  const guide=boundary+" Launch from the origin at ("+ux+", "+uy+") m/s. Use g = 10 m/s² and e = "+e+". The ring marks the first impact.";
  const tip="The impulse is normal to the smooth surface. Preserve the tangential velocity. Reverse the normal velocity and multiply by e. Reset the flight clock at impact.";
  const report="After impact = ("+f(vx)+", "+f(vy)+") m/s. Second stage = "+f(second)+" s.";
  const rows=[["Before",f(ux),f(contact.vy)],["After",f(vx),f(vy)],["End",f(vx),f(after(second).vy)]];
  return {two:false as const,kind,wall,ramp,e,ux,uy,nx,ny,first,second,stop,vx,vy,before,after,at,contact,rows,title,guide,tip,report,
    formula:"v'_t=v_t,\\quad v'_n=-e v_n",columns:["Stage","vₓ (m/s)","vᵧ (m/s)"],caption:"Velocity either side of the first impact and before the next"};
}

export type FMFlightStagesModel="fmFlightStagesTogether"|"fmFlightStagesLater"|"fmFlightStagesFloor"|"fmFlightStagesWall"|"fmFlightStagesRamp";
export function stageTrial(model:FMFlightStagesModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmFlightStagesTogether")return pair(0,i?40:30,3*j);
  if(model==="fmFlightStagesLater")return pair(1,i?40:30,4*j);
  if(model==="fmFlightStagesFloor")return rebound("floor",i,j);
  if(model==="fmFlightStagesWall")return rebound("wall",i,j);
  return rebound("ramp",i,j);
}

const lab=storyLabs(stageTrial,"Shared clock");
export const fmFlightStagesLabs={
  fmFlightStagesTogether:lab("fmFlightStagesTogether","Test a possible meeting","Separate by 40 m","Reduce B’s upward speed by 3 m/s"),
  fmFlightStagesLater:lab("fmFlightStagesLater","Start B one second later","Separate by 40 m","Reduce B’s upward speed by 4 m/s"),
  fmFlightStagesFloor:lab("fmFlightStagesFloor","Bounce on a level floor","Increase horizontal speed to 12 m/s","Use restitution 1"),
  fmFlightStagesWall:lab("fmFlightStagesWall","Reverse the horizontal component","Set wall at 20 m","Use restitution 1"),
  fmFlightStagesRamp:lab("fmFlightStagesRamp","Reflect across a ramp","Raise upward speed to 20 m/s","Use restitution 1")
};
export const isFMFlightStagesModel=(key:string):key is FMFlightStagesModel=>Object.hasOwn(fmFlightStagesLabs,key);
