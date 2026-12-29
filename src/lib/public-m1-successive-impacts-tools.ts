import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1SuccessiveImpactsModel="m1PassVelocity"|"m1NextTime"|"m1JoinSecond"|"m1CatchAgain"|"m1ThreeTotal";

export function chainTrial(model:M1SuccessiveImpactsModel,values:number[]){
  const [probe,i,j,view]=values,pass=model==="m1PassVelocity",timing=model==="m1NextTime",
    join=model==="m1JoinSecond",again=model==="m1CatchAgain",all=model==="m1ThreeTotal";
  const m=all&&i?2:1,M=all?2:1,N=join&&i?3:all?2:1;
  const u=all||pass&&i?10:8,c=timing?(j?-2:2):join||all?(j?-2:0):0;
  const a=again&&i?3:2,b=m*(u-a)/M;
  const gap=again?2*b:timing&&i?24:12,T=gap/(b-c);
  const v=join?(M*b+N*c)/(M+N):pass?(j?0:2):again?(j?2:0):c;
  const w=join?v:c+M*(b-v)/N;
  const lead=(b-a)*T,wait=a>v?lead/(a-v):null,end=T+(wait??2);
  // Keep both contacts on selectable frames, even when the middle leg changes length.
  const timeAt=(k:number)=>k<=4?(k-4)/4:k<=10?(k-4)*T/6:T+(k-10)*(end-T)/6;
  const frameAt=(t:number)=>t<=0?4+4*t:t<=T?4+6*t/T:10+6*(t-T)/(end-T);
  const t=timeAt(probe),first=probe>=4,second=probe>=10,third=probe===16&&wait!==null;
  const A=t<0?u*t:a*t,B=t<0?0:b*Math.min(T,t)+v*Math.max(0,t-T),C=gap+c*Math.min(t,T)+w*Math.max(0,t-T);
  const speed=[first?a:u,second?v:first?b:0,second?w:c],mass=[m,M,N],momentum=speed.map((z,k)=>z*mass[k]);
  const min=-u,max=Math.max(gap-c,gap,b*T+w*(end-T)),scale=262/(max-min);
  const centres=[A,B,C].map((x,k)=>45+44*k+(x-min)*scale);
  const title=third?"Next contact · incoming data":second?"After B meets C":first?"After A meets B":"Before A meets B";
  const caption="t = "+f(t)+" s · total = "+f(m*u+N*c)+" kg m/s";
  const guide=(pass?"Use the outgoing velocity of B after the first impact as its incoming velocity at the next one.":
    timing?"The B–C gap is "+gap+" m at the first contact. Include the direction of C in the closing rate.":
    join?"B and C lock together. Compare their common velocity with the unchanged velocity of A.":
    again?"After B hits C, compare A with B again. The animation stops before any further impact is resolved.":
    "Compare the whole system with the two interacting carts at each collision.")+
    " Right is positive. Time starts at the first impact. The rail steps separately through each interval.";
  const hint=pass?"A changes velocity at the first contact only. C keeps its original velocity until the second contact.":
    timing?"Divide the gap at the first contact by B’s velocity minus C’s velocity.":
    join?"Use the combined mass of B and C in the second equation. Keep A out of that equation.":
    again?"At the second contact the gap between A and B is their earlier opening rate times the elapsed time.":
    "The spectator’s momentum is the same on either side of the impact. It cancels from the full equation.";
  const report="B between contacts = "+f(b)+" m/s. Second impact at "+f(T)+" s. Then B = "+f(v)+" m/s and C = "+f(w)+
    " m/s. A–B gap there = "+f(lead)+" m. "+(wait===null?"No further catch.":"Next contact after "+f(wait)+" more s.")+
    " Total = "+f(m*u+N*c)+" kg m/s. Values use up to three decimal places.";
  return {probe,view,m,M,N,u,c,a,b,gap,T,v,w,lead,wait,end,timeAt,frameAt,t,first,second,third,A,B,C,
    speed,mass,momentum,centres,title,caption,guide,hint,report};
}
function lab(key:M1SuccessiveImpactsModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Stage frame",0,16,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>chainTrial(key,v).report};
}
export const m1SuccessiveImpactsLabs:Record<M1SuccessiveImpactsModel,Activity>={
  m1PassVelocity:lab("m1PassVelocity","Pass on a velocity","Faster A","B stops at C",[
    "Pause at the first contact.","Read B’s new velocity.","Use this value to predict C’s velocity."
  ]),
  m1NextTime:lab("m1NextTime","Time the next contact","Double gap","C travels left",[
    "Record the gap at the first contact.","Reverse the direction of C.","Compare the time between impacts."
  ]),
  m1JoinSecond:lab("m1JoinSecond","Join the second pair","Heavier C","C travels left",[
    "Find the incoming momentum of B and C.","Watch them move together.","Decide whether A will catch the pair."
  ]),
  m1CatchAgain:lab("m1CatchAgain","Test a further encounter","A leaves faster","B leaves at 2 m/s",[
    "Measure the lead when B meets C.","Change B’s second exit.","Find the time from the second impact to any further contact."
  ]),
  m1ThreeTotal:lab("m1ThreeTotal","Follow the total momentum","Double A mass","C travels left",[
    "Calculate the total before contact.","Identify the spectator at each impact.","Read all three contributions after the second impact."
  ])
};
export const isM1SuccessiveImpactsModel=(key:string):key is M1SuccessiveImpactsModel=>Object.hasOwn(m1SuccessiveImpactsLabs,key);
