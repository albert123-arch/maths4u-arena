import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type ImpactData={m:number;M:number;u:number;U:number;v:number;V:number};
export function impactFrame({m,M,u,U,v,V}:ImpactData,probe:number){
  const t=(probe-8)/8,after=t>=0,A=after?v:u,B=after?V:U;
  const pA=m*A,pB=M*B,total=pA+pB,maxSpeed=Math.max(1,Math.abs(u),Math.abs(U),Math.abs(v),Math.abs(V));
  return {t,after,A,B,pA,pB,total,xA:198+144*A*t/maxSpeed,xB:242+144*B*t/maxSpeed};
}
export function impactState(data:ImpactData,values:number[],guide:string,hint:string,answer:string){
  const [probe,i,j,view]=values,{m,M,u,U,v,V}=data;
  const before=m*u+M*U,after=m*v+M*V;
  const frame=impactFrame(data,probe);
  const title="Direct impact · right positive";
  const caption=probe===8?"Contact · outgoing velocities":f(Math.abs(frame.t))+" s "+(frame.after?"after":"before")+" impact";
  const formula="m_Au_A+m_Bu_B=m_Av_A+m_Bv_B";
  const report=answer+" Total before = "+f(before)+" kg m/s. Total after = "+f(after)+" kg m/s.";
  return {...data,frame,probe,i,j,view,formula,title,caption,guide,hint,answer,before,after,report};
}
export type ImpactState=ReturnType<typeof impactState>;

export function impactLabs<T extends string>(trial:(key:T,values:number[])=>ImpactState){
  return (key:T,title:string,first:string,second:string,guide:Activity["guide"]):Activity=>({
    title,fields:[["Impact frame",0,16,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>trial(key,v).report
  });
}
