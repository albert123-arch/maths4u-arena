import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

type P=readonly [number,number];
const dot=(v:P,w:P)=>v[0]*w[0]+v[1]*w[1];
const travel=(x:P,v:P,t:number):P=>[x[0]+v[0]*t,x[1]+v[1]*t];
const vector=(v:P)=>"("+f(v[0])+", "+f(v[1])+")";
function strike(u:P,n:P,e:number){
  const normal=dot(u,n);
  if(normal>=0||Math.abs(dot(n,n)-1)>1e-8)throw Error("Check wall normal and approach");
  return travel(u,n,-(1+e)*normal);
}

function walls(kind:"corner"|"parallel"|"slope",e:number,k:number,guide:string,tip:string){
  const between=kind==="parallel",inclined=kind==="slope";
  const a:P=[4,between?0:inclined?8:9],u:P=[-4,between?1:inclined?-2:-3];
  const n:P=[1,0],N:P=between?[-1,0]:inclined?[-0.6,0.8]:[0,1];
  const t1=-a[0]/u[0],b=travel(a,u,t1),v=strike(u,n,e);
  const other:P=[between?12:0,0];
  const t2=t1+(dot(other,N)-dot(b,N))/dot(v,N);
  const c=travel(b,v,t2-t1),w=strike(v,N,k),end=travel(c,w,1);
  const xMax=Math.max(12,end[0]+1),yMax=Math.max(10,end[1]+1,between?c[1]+2:0);
  const scale=Math.min(336/xMax,190/yMax);
  const map=([x,y]:P):P=>[220+scale*(x-xMax/2),161+scale*(yMax/2-y)];
  const boundary:P[]=between?[[0,0],[0,yMax],[12,0],[12,yMax]]:[[0,0],[0,yMax],[0,0],[xMax,inclined?0.75*xMax:0]];
  const at=(frame:number)=>{
    const t=frame<4?t1*frame/4:frame<12?t1+(t2-t1)*(frame-4)/8:t2+(frame-12)/4;
    const pos=t<t1?travel(a,u,t):t<t2?travel(b,v,t-t1):travel(c,w,t-t2);
    return {t,pos,vel:t<t1?u:t<t2?v:w};
  };
  const setup="A particle starts at "+vector(a)+" m with velocity "+vector(u)+" m/s on a smooth horizontal table. The first wall is x = 0 with e = "+e+". The second is "+
    (between?"x = 12":inclined?"y = 0.75x":"y = 0")+" with e = "+k+". ";
  const loss=(dot(u,u)-dot(w,w))/2;
  return {kind:"walls" as const,a,b,c,end,n,N,u,v,w,e,k,t1,t2,map,boundary,other,at,loss,
    guide:setup+guide+" Short dashed lines show the inward normals. Use the clock for time.",
    formula:"\\mathbf v=\\mathbf u-(1+e)(\\mathbf u\\cdot\\mathbf n)\\mathbf n",
    tip,report:"Final velocity = "+vector(w)+" m/s. Energy lost per kg = "+f(loss)+" J/kg.",
    columns:["Stage","t (s)","vₓ","vᵧ"],caption:"Signed velocity components (m/s) after each event, to 3 d.p. where needed",
    rows:[["Start","0",f(u[0]),f(u[1])],["Wall 1",f(t1),f(v[0]),f(v[1])],["Wall 2",f(t2),f(w[0]),f(w[1])]]};
}

function vertical(h:number,e:number,m:number,guide:string,tip:string){
  const g=10,drop=Math.sqrt(2*h/g),speed=g*drop;
  const times=[0,drop],peaks=[h];
  for(let i=1;i<=3;i++){
    times.push(times[i]+2*drop*e**i);
    peaks.push(h*e**(2*i));
  }
  const at=(frame:number)=>{
    const i=Math.min(3,Math.floor(frame/4)),dt=(times[i+1]-times[i])*(frame/4-i);
    const v=i?speed*e**i:0,t=times[i]+dt;
    const y=Math.max(0,(i?0:h)+v*dt-g*dt*dt/2);
    return {t,y,v:v-g*dt,energy:m*g*peaks[i]};
  };
  const X=(t:number)=>109+292*t/times[4],Y=(y:number)=>252-184*y/h;
  const trace=Array.from({length:81},(_,i)=>{
    const p=at(i/5);
    return X(p.t)+","+Y(p.y);
  }).join(" ");
  const total=drop*(1+e)/(1-e),loss=m*g*(h-peaks[3]);
  return {kind:"vertical" as const,times,peaks,h,e,m,g,drop,total,loss,X,Y,trace,at,
    guide:"Drop a "+m+" kg ball from "+h+" m. Use g = 10 m/s² and e = "+e+" throughout, with no air resistance. "+guide+
      " The graph shows the drop and three complete flights. At each rebound read the outgoing state. End shows the next arrival.",
    formula:"h_n=h_0 e^{2n},\\quad T_n=2e^n\\sqrt{2h_0/g}\\ (n\\ge1)",tip,
    report:"Three impacts lose "+f(loss)+" J. Limiting time from release = "+f(total)+" s.",
    columns:["Flight","Time (s)","Peak (m)","Energy (J)"],caption:"Duration and mechanical energy of each flight, to 3 d.p. where needed",
    rows:peaks.map((y,i)=>[i?"Up "+i:"Drop",f(times[i+1]-times[i]),f(y),f(m*g*y)])};
}

export type FMReboundsModel="fmReboundsCorner"|"fmReboundsChannel"|"fmReboundsTurn"|"fmReboundsHeights"|"fmReboundsTime";
export function reboundTrial(model:FMReboundsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmReboundsCorner")return walls("corner",i?1:0.5,j?0.25:0.5,
    "Predict the two exit components. Which coefficient, if any, changes the time of the second impact?",
    "Wall 1 changes only the x component. The y component stays at −3 m/s until the second impact, so neither coefficient changes its arrival time.");
  if(model==="fmReboundsChannel")return walls("parallel",i?1:0.5,j?1:0.5,
    "Predict the time to cross the channel and the signed final velocity.",
    "Between walls the normal speed is four times the first coefficient. The final normal speed contains the product of both coefficients. The upward component is unchanged.");
  if(model==="fmReboundsTurn")return walls("slope",i?0.5:1,j?1:0.5,
    "Use the inward unit normal (−0.6, 0.8) for the second impact. Does the x component change sign?",
    "Resolve the velocity just before wall 2. Subtract its signed projection onto the new unit normal multiplied by one plus the second coefficient.");
  if(model==="fmReboundsHeights")return vertical(20,i?0.75:0.5,j?2:1,
    "Compare adjacent peak heights and the losses at impact. What depends on mass?",
    "Height and flight energy scale by the square of e at each bounce. Doubling the mass doubles the energies but leaves the trajectory unchanged.");
  return vertical(j?20:5,i?0.8:0.6,1,
    "Compare successive flight durations. How much time is left beyond the three flights shown?",
    "The first drop has no upward leg. Each later flight has two legs and its duration scales by e. Add the geometric tail only for e below one.");
}

const lab=storyLabs(reboundTrial,"Journey step");
export const fmReboundsLabs={
  fmReboundsCorner:lab("fmReboundsCorner","Resolve twice at a corner","Make wall 1 elastic","Lower wall 2 e to 0.25"),
  fmReboundsChannel:lab("fmReboundsChannel","Cross between parallel walls","Make wall 1 elastic","Make wall 2 elastic"),
  fmReboundsTurn:lab("fmReboundsTurn","Change the local normal","Halve wall 1 e","Make wall 2 elastic"),
  fmReboundsHeights:lab("fmReboundsHeights","Inspect successive heights","Raise e to 0.75","Double the mass"),
  fmReboundsTime:lab("fmReboundsTime","Sum the flight times","Raise e to 0.8","Quadruple the height")
};
export const isFMReboundsModel=(key:string):key is FMReboundsModel=>Object.hasOwn(fmReboundsLabs,key);
