import {motionValue as f} from "./public-m1-motion";

export type MotionReading={x:number;v:number;a:number};
type TraceInput={
  title:string;mass:number;duration:number;read:(t:number)=>MotionReading;
  guide:string;tip:string;formula:string;event?:number;report?:string;
};
export function trace(d:TraceInput){
  const at=(n:number)=>{
    const t=n*d.duration/16,p=d.read(t);
    return {...p,t,F:d.mass*p.a};
  };
  const end=at(16),start=at(0);
  const pivots=[0,4,8,12,16];
  if(d.event!==undefined&&!pivots.includes(d.event))pivots.push(d.event);
  const rows=pivots.sort((a,b)=>a-b).map(n=>{
    const p=at(n);return [f(p.t),f(p.x),f(p.v),f(p.F)];
  });
  const report=d.report??"Displacement = "+f(end.x-start.x)+" m. Final velocity = "+f(end.v)+" m/s. Final force = "+f(end.F)+" N.";
  return {...d,at,rows,report,columns:["t (s)","x (m)","v (m/s)","F (N)"],caption:"Signed motion and resultant force at selected times"};
}
export type MotionTrace=ReturnType<typeof trace>;
