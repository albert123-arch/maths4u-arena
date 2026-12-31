import {storyLabs} from "./public-fm-story";
import {directImpact} from "./public-fm-impact";
import {motionValue as f} from "./public-m1-motion";

type Setup={m:number;M:number;u:number;U:number;separation:number;r:number;e:number;wall?:number;w?:number};
type Stage={name:string;t:number;x:number;y:number;v:number;V:number};

function chain({m,M,u,U,separation,r,e,wall,w=1}:Setup,guide:string,tip:string){
  const stages:Stage[]=[{name:"Start",t:0,x:0,y:separation,v:u,V:U}];
  const next=(a:Stage)=>{
    const pair=a.v>a.V?(a.y-a.x-2*r)/(a.v-a.V):Infinity;
    const edge=wall!==undefined&&a.V>0?(wall-r-a.y)/a.V:Infinity;
    const dt=Math.min(pair,edge);
    if(!Number.isFinite(dt))return null;
    if(dt<=0||Math.abs(pair-edge)<1e-9)throw Error("Expected distinct, later impacts");
    const when={t:a.t+dt,x:a.x+dt*a.v,y:a.y+dt*a.V};
    if(edge<pair)return {...when,name:"Wall",v:a.v,V:-w*a.V};
    const {v,V}=directImpact({m,M,u:a.v,U:a.V,e},[0,0,0,0],"","");
    return {...when,name:"A–B",v,V};
  };
  let event=next(stages[0]);
  while(event&&stages.length<4){
    stages.push(event);
    event=next(event);
  }
  const last=stages[stages.length-1];
  const remaining=event?Math.min(1,(event.t-last.t)/2):1;
  const end=last.t+remaining;
  // Four notches per approach. The remaining notches show free motion after the last displayed event.
  function at(frame:number){
    const index=Math.min(Math.floor(frame/4),stages.length-1),a=stages[index],b=stages[index+1];
    const dt=(frame-index*4)*(b?(b.t-a.t)/4:remaining/(16-4*index));
    return {t:a.t+dt,x:a.x+dt*a.v,y:a.y+dt*a.V,v:a.v,V:a.V,name:dt===0?a.name:"Free motion"};
  }
  const pts=[...stages,at(16)],lo=Math.min(...pts.map(a=>a.x))-r;
  const hi=wall??Math.max(...pts.map(a=>a.y))+r;
  const X=(x:number)=>48+344*(x-lo)/(hi-lo),Y=(t:number)=>265-140*t/end;
  const setup="A ("+m+" kg) and B ("+M+" kg) start at 0 and "+separation+" m with velocities "+u+" and "+U+" m/s. "+
    (r?"Each radius is "+r+" m. ":"Treat both as particles. ")+"Pair e = "+e+". "+
    (wall===undefined?"No wall. ":"Wall at "+wall+" m with e = "+w+". ");
  const report=stages.slice(1).map(a=>a.name+" at "+f(a.t)+" s.").join(" ")+
    (event?" Next is "+event.name+" at "+f(event.t)+" s.":" No further impact.");
  return {stages,pts,at,X,Y,wall,r,end,m,M,w,e,guide:setup+guide+" Four steps to each impact shown. Read the clock for elapsed time.",
    tip,report,formula:"\\Delta t=\\frac{\\text{clear gap}}{\\text{closing speed}}",
    columns:["Event","t (s)","A (m/s)","B (m/s)"],caption:"Velocities at the start and just after each event, to 3 d.p. where needed",
    rows:stages.map((a,i)=>[(i?i+" · ":"")+a.name,f(a.t),f(a.v),f(a.V)])};
}

export type FMSuccessiveModel="fmSuccessiveCatch"|"fmSuccessiveRace"|"fmSuccessiveReturn"|"fmSuccessiveRadii"|"fmSuccessiveLimit";
export function sequenceTrial(model:FMSuccessiveModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmSuccessiveCatch")return chain({m:1,M:1,u:5,U:i?-2:2,separation:6,r:0,e:j?1:0.5},
    "Predict the first meeting time. How does it change if you alter only restitution?",
    "The slopes of the paths change at contact. Restitution affects the outgoing velocities only. Reversing B changes the closing speed.");
  if(model==="fmSuccessiveRace")return chain({m:1,M:1,u:j?7:6,U:2,separation:6,r:0,e:1,wall:i?8:12,w:0.5},
    "Compute the time to each possible contact assuming undisturbed motion. Which prediction must you discard?",
    "The first event changes B’s velocity. Discard the other forecast and calculate a new delay from the positions at that instant.");
  if(model==="fmSuccessiveReturn")return chain({m:1,M:1,u:4,U:0,separation:4,r:0,e:i?0.5:1,wall:10,w:j?1:0.5},
    "Find A’s position when B reaches the wall. Will A still be there when B returns?",
    "Use the velocity of A after the first collision throughout the wall rebound. Only B receives the wall impulse.");
  if(model==="fmSuccessiveRadii")return chain({m:1,M:1,u:4,U:0,separation:6,r:i?0.8:0.4,e:1,wall:j?12:14,w:1},
    "Compare the graph of centre positions with the clear gap. At which events do the centres remain two radii apart?",
    "Subtract both radii at a pair contact. The centre of B reaches one radius short of the wall. The traces of the centres never cross.");
  return chain({m:1,M:j?1.5:2,u:6,U:0,separation:6,r:0,e:1,wall:12,w:i?0.75:0.5},
    "Compare the two signed velocities immediately after the wall rebound. Does parallel motion guarantee another meeting?",
    "A stays to the left of B. A further meeting needs the velocity of A to exceed that of B. Equal velocities keep a positive gap constant.");
}

const lab=storyLabs(sequenceTrial,"Event step");
export const fmSuccessiveLabs={
  fmSuccessiveCatch:lab("fmSuccessiveCatch","Predict a catch","Reverse B","Make the impact elastic"),
  fmSuccessiveRace:lab("fmSuccessiveRace","Compare two possible next events","Bring the wall closer","Increase A to 7 m/s"),
  fmSuccessiveReturn:lab("fmSuccessiveReturn","Follow a wall return","Lower pair e to 0.5","Make the wall elastic"),
  fmSuccessiveRadii:lab("fmSuccessiveRadii","Compare centres and clear gaps","Double the radius","Move the wall to 12 m"),
  fmSuccessiveLimit:lab("fmSuccessiveLimit","Test the return threshold","Raise wall e to 0.75","Reduce B to 1.5 kg")
};
export const isFMSuccessiveModel=(key:string):key is FMSuccessiveModel=>Object.hasOwn(fmSuccessiveLabs,key);
