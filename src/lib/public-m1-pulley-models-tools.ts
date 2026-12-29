import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1PulleyModelsModel="m1HangingPair"|"m1PulleyTable"|"m1PulleyRamp"|"m1PulleyDrop"|"m1PulleyFloor";
export function pulleyTrial(model:M1PulleyModelsModel,values:number[]){
  const [probe,i,j,view]=values,pair=model==="m1HangingPair",table=model==="m1PulleyTable",
    ramp=model==="m1PulleyRamp",drop=model==="m1PulleyDrop",floor=model==="m1PulleyFloor";
  const plane=table||ramp,sliding=plane&&!!j;
  const A=pair?2+3*i+2*j:table?4+4*i:ramp?5:3-i;
  const B=pair?2+probe+2*j:plane?1+probe/2:5+i;
  const mu=(table||ramp&&i)?0.25:0,gravity=table?0:ramp?6*A:10*A;
  const limit=plane?mu*A*(table?10:8):0,drive=B*10-gravity;
  // Along the string: A towards the pulley and B down. At rest, use only the friction needed.
  const friction=sliding?-limit:-Math.max(-limit,Math.min(limit,drive));
  const a=(drive+friction)/(A+B),tension=B*(10-a);
  const h=drop?(probe+1)/4:j?2.5:1.25,u=drop&&j?2:0;
  const v=drop||floor?Math.sqrt(u*u+2*a*h):0;
  const hit=drop||floor?2*h/(v+u):0,peak=hit+v/10;
  const timeAt=(n:number)=>n<=8?n*hit/8:hit+(n-8)*v/40;
  const time=floor?timeAt(probe):hit,slack=floor&&probe>=8,elapsed=slack?time-hit:0;
  const fall=slack||drop?h:0.5*a*time*time;
  const rise=fall+elapsed*(v-5*elapsed);
  const speed=slack?v-10*elapsed:u+a*time;
  const T=slack?0:tension;
  const state=slack?"Slack":floor||drop?"Taut":sliding?(a<0?"B slows":a>0?"B speeds up":"Constant speed"):
    a>0?"B descends":a<0?"B rises":"Balance";
  const title=floor?"Follow A after B lands":drop?"Speed just before landing":plane?"A towards pulley · B down positive":"A up · B down positive";
  const formula=slack?"v_A=v_{\\rm hit}-g\\tau":drop?"v^2=u^2+2ah":plane?"(m_A+m_B)a=m_Bg-W_{\\parallel}+f":
    "(m_A+m_B)a=(m_B-m_A)g";
  const caption=floor?"t = "+f(time)+" s · "+state:drop?"Drop = "+f(h)+" m · start at "+u+" m/s":"Hanging mass B = "+f(B)+" kg";
  const report=floor?state+". A speed = "+f(speed)+" m/s. A rise = "+f(rise)+" m. B fall = "+f(fall)+" m. T = "+f(T)+" N.":
    drop?"Acceleration = "+f(a)+" m/s². Landing speed = "+f(v)+" m/s. Time = "+f(hit)+" s.":
    state+". Acceleration = "+f(a)+" m/s². T = "+f(T)+" N."+(plane?" Signed friction = "+f(friction)+" N.":"");
  const guide=(pair?"Release both bodies from rest. Vary B and then add mass to both sides. Compare the same difference in weights.":
    plane?(ramp?"The slope has sine 0.6 and cosine 0.8. ":"The table is horizontal. ")+"The friction coefficient is "+mu+
      ". "+(sliding?"A is already moving towards the pulley.":"Release from rest. Test for equilibrium before choosing the friction direction.")+" W∥ is the part of A’s weight acting away from the pulley.":
    drop?"Adjust the distance B falls. Compare release from rest with a downward start. Read the speed just before B hits the floor.":
    "Release from rest. B falls "+h+" m and stops on the floor. At contact the display switches to the instant just after landing. Follow A up to its highest point.")+
    " Take g = 10 m/s². Values use up to three decimal places.";
  const hint=slack?"B is supported. A is still moving upwards until gravity reduces its speed to zero. Measure time from landing.":
    plane?"Include the signed friction on A. If the pair can stay at rest, friction need only balance the difference in driving forces.":
    drop||floor?"Both masses have the same speed before contact. Use the difference of the weights and the sum of the masses.":
    "Recover the tension from the descending body’s equation, or use the same signed equation when B rises.";
  return {probe,i,j,view,pair,table,ramp,drop,floor,plane,sliding,A,B,mu,gravity,limit,drive,friction,a,tension,h,u,v,hit,peak,
    timeAt,time,slack,fall,rise,speed,T,state,title,formula,caption,report,guide,hint};
}
function lab(key:M1PulleyModelsModel,title:string,slider:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[slider,0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>pulleyTrial(key,v).report};
}
export const m1PulleyModelsLabs:Record<M1PulleyModelsModel,Activity>={
  m1HangingPair:lab("m1HangingPair","Two suspended masses","Mass step","Add 3 kg to A","Add 2 kg to each",[
    "Change the hanging mass B.","Find a balance.","Keep the difference fixed while increasing both masses."
  ]),
  m1PulleyTable:lab("m1PulleyTable","Pull across a rough table","Mass step","Double A mass","B moving down",[
    "Release the system from rest.","Increase the hanging weight.","Compare release with an initial motion."
  ]),
  m1PulleyRamp:lab("m1PulleyRamp","Pull along a slope","Mass step","Rough slope","B moving down",[
    "Match the downhill component.","Introduce friction.","Find the interval of hanging masses allowing equilibrium."
  ]),
  m1PulleyDrop:lab("m1PulleyDrop","Find the landing speed","Height step","Move 1 kg to B","Start at 2 m/s",[
    "Change the drop height.","Read the linked acceleration.","Compare the speed and time just before landing."
  ]),
  m1PulleyFloor:lab("m1PulleyFloor","Follow a slack string","Frame","Move 1 kg to B","Double drop",[
    "Follow B to the floor.","Compare the tensions on either side of landing.","Trace A to the top of its free rise."
  ])
};
export const isM1PulleyModelsModel=(key:string):key is M1PulleyModelsModel=>Object.hasOwn(m1PulleyModelsLabs,key);
