import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

type Body={mass:number;tangent:number;normal:number};
type Setup={a:Body;b?:Body;e:number};
export type Position=readonly [number,number,number];
export const radius=0.35;
const speed=(p:Body)=>Math.hypot(p.tangent,p.normal);
const energy=(p:Body)=>p.mass*speed(p)**2/2;
const angle=(p:Body)=>speed(p)<1e-9?"At rest":f(Math.atan2(Math.abs(p.normal),Math.abs(p.tangent))*180/Math.PI)+"°";
const record=(p:Body,delta:number,side:number)=>{
  const q={...p,normal:p.normal+delta};
  const at=(frame:number):Position=>{
    const t=(frame-8)/16,v=t<0?p:q;
    return [v.tangent*t,side*radius+v.normal*t,radius];
  };
  return {p,q,at,initial:energy(p),final:energy(q),entry:speed(p),exit:speed(q)};
};

// In plan view the positive normal points down the page, from B or the wall towards A.
// The origin is the point of contact. The tangent points right.
export function contactTrial({a,b,e}:Setup,guide:string,hint:string){
  const approach=(b?.normal??0)-a.normal;
  if(a.mass<=0||(b&&b.mass<=0)||approach<=0||e<0||e>1)throw new RangeError("Check approach and restitution");
  const impulse=(1+e)*approach/(1/a.mass+(b?1/b.mass:0));
  const A=record(a,impulse/a.mass,1),B=b?record(b,-impulse/b.mass,-1):null;
  const loss=A.initial-A.final+(B?B.initial-B.final:0);
  const bodies=B?[A,B]:[A];
  const rows=bodies.flatMap(({p,q,initial,final,entry,exit},i)=>{
    const name=B?(i?"B · ":"A · "):"";
    return [[name+"Tangent (m/s)",f(p.tangent),f(q.tangent)],
      [name+"Normal (m/s)",f(p.normal),f(q.normal)],[name+"Speed (m/s)",f(entry),f(exit)],
      [name+"Energy (J)",f(initial),f(final)],[name+"To tangent",angle(p),angle(q)]];
  });
  const vector=(v:Body)=>"("+f(v.tangent)+", "+f(v.normal)+")";
  const incoming="A ("+f(a.mass)+" kg) at "+vector(a)+(b?", B ("+f(b.mass)+" kg) at "+vector(b):"")+" m/s. ";
  const report="A leaves at "+vector(A.q)+(B?", B at "+vector(B.q):"")+" m/s. Normal impulse on A = "+f(impulse)+" N s. Loss = "+f(loss)+" J.";
  const formula=B?"v_{An}-v_{Bn}=e(u_{Bn}-u_{An})":"v_n=-eu_n,\\quad v_t=u_t";
  return {A,B,bodies,approach,e,impulse,loss,formula,rows,guide:incoming+"e = "+f(e)+". "+guide,hint,report};
}
export type Contact=ReturnType<typeof contactTrial>;

export function contactLabs<T extends string>(trial:(key:T,values:number[])=>Contact){
  return (key:T,title:string,first:string,second:string):Activity=>({
    title,fields:[["Impact frame",0,16,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide:["Read the signed velocity components.","Step from approach to contact and separation.","Test the normal impulse and energy loss."],
    result:v=>trial(key,v).report
  });
}

// Rotate the table, then project along a camera at elevation 38 degrees.
// A single scale covers the complete path, both centres and the top of the wall.
export function contactScene(trial:Contact,oblique:boolean){
  const turn=oblique?Math.PI/12:0,lift=oblique?38*Math.PI/180:Math.PI/2;
  const flat=([x,y,z]:Position)=>[
    x*Math.cos(turn)-y*Math.sin(turn),
    (y*Math.cos(turn)+x*Math.sin(turn))*Math.sin(lift)-z*Math.cos(lift)
  ];
  const points=trial.bodies.flatMap(b=>[b.at(0),b.at(8),b.at(16)]);
  const reach=Math.max(1.8,...points.map(([u])=>Math.abs(u)+0.65));
  const top=oblique?2.5*radius:0;
  const wall:Position[]=[[-reach,0,0],[reach,0,0],[reach,0,top],[-reach,0,top]];
  const axis:Position[]=[[0,trial.B?-1:0,0],[0,1.7,0]];
  const all=[...points,...axis,...(trial.B?[]:wall)].flatMap(p=>[flat(p),flat([p[0],p[1],0])]);
  const xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);
  const left=Math.min(...xs)-radius,right=Math.max(...xs)+radius;
  const bottom=Math.min(...ys)-radius,end=Math.max(...ys)+radius;
  const scale=Math.min(366/(right-left),194/(end-bottom));
  const project=(p:Position)=>{
    const [x,y]=flat(p);
    return [220+scale*(x-(right+left)/2),169+scale*(y-(bottom+end)/2)] as const;
  };
  return {project,scale,wall,axis};
}
