import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1EnergyStagesModel="m1ChuteRun"|"m1TwoPatches"|"m1ReturnLoss"|"m1PairBalance"|"m1LandingLoss";
export function stageTrial(model:M1EnergyStagesModel,values:number[]){
  const [probe,i,j,view]=values,chute=model==="m1ChuteRun",patch=model==="m1TwoPatches",
    turn=model==="m1ReturnLoss",pair=model==="m1PairBalance",land=model==="m1LandingLoss";
  const A=chute||land?4:patch?2:turn?5:3-i,B=pair?5+i:land?2:0;
  const u=patch?10:turn?(j?12:8):pair&&j?2:0;
  const h=chute?(i?5:2):land?(i?2:1):pair?probe/4:0;
  const R=chute?(j?20:12):patch?(j?20:10):turn?(i?10:5):land?(j?8:4):0;
  const firstDrag=patch?(i?10:5):0;
  const start=(A+B)*u*u/2;
  const top=turn?start/(30+R):0;
  const impact=land?(10*B-R)*h:0;
  const removed=impact*B/(A+B);
  const entry=chute?A*10*h:patch?start-4*firstDrag:land?impact-removed:start;
  const stopping=R?entry/R:0;
  const after=land?probe>=6:turn?probe>6:patch?probe>=4:chute;
  const before=chute?0:patch?Math.min(4,probe):turn?top*Math.min(probe,6)/6:pair?h:h*Math.min(probe,6)/6;
  const second=land?stopping*Math.max(0,probe-6)/6:turn?top*Math.max(0,probe-6)/6:
    patch||chute?Math.min(stopping,Math.max(0,probe-(patch?4:0))):0;
  const loss=turn?R*(before+second):patch?firstDrag*before+R*second:land?R*(before+second):R*second;
  const release=turn?-30*(before-second):chute?entry:pair?(B-A)*10*before:land?10*B*before:0;
  const discarded=land&&after?removed:0;
  const K=Math.max(0,start+release-loss-discarded),mass=land&&after?A:A+B;
  const speed=K<1e-9?0:Math.sqrt(2*K/mass);
  const state=pair?"Taut string":land?after?"Slack string":"Taut string":turn?probe===6?"Turn":after?"Descending":"Ascending":
    speed===0?"Stopped":patch&&!after?"First patch":"Run-out";
  const title=chute?"Smooth chute to rough level":patch?"Two rough patches":turn?"Out and back on a slope":
    pair?"Two hanging masses":"Table and landing";
  const formula=turn?"K=K_0-mg\\Delta h-Rs":pair?"\\Delta K=(m_B-m_A)gh":
    land?(after?"K_A=K_{A,0}-Rs":"K_A+K_B=m_Bgh-Rh"):patch?"K=K_i-R_1s_1-R_2s_2":"K=K_{\\rm entry}-Rs";
  const caption=turn?"Travel = "+f(before+second)+" m":pair?"B falls "+f(before)+" m":
    land?(after?"After impact · A travels "+f(second)+" m":"B falls "+f(before)+" m"):
    "Actual level travel = "+f(before+second)+" m";
  const report=state+". Speed = "+f(speed)+" m/s. KE = "+f(K)+" J. "+(land?"Impact loss = "+f(discarded):
    pair?"Net GPE released = "+f(release):"Resistance loss = "+f(loss))+" J.";
  const guide=(chute?"A 4 kg cart drops "+h+" m from rest on a smooth chute, then faces "+R+" N on the level. Request a horizontal distance. The cart stops when its kinetic energy runs out.":
    patch?"A 2 kg slider starts at 10 m/s. Resistance is "+firstDrag+" N for 4 m and "+R+" N afterwards. Request a distance from the start.":
    turn?"A 5 kg slider starts uphill at "+u+" m/s on a slope of sine 0.6. Resistance of "+R+" N reverses at the top. The downhill weight component exceeds resistance.":
    pair?"A and B hang from a light inextensible string over a smooth pulley. B starts down at "+u+" m/s. Compare the two potential energy changes.":
    "A 4 kg box on a table faces "+R+" N of resistance. A 2 kg load falls "+h+" m from rest over a smooth pulley and stays on the floor. The box continues alone.")+
    " Take g = 10 m/s². Values use up to three decimal places.";
  const hint=land?"Just after contact, retain only A’s share of the kinetic energy and remove the tension.":
    pair?"The two tensions do opposite amounts of work. Count the kinetic energies of both masses.":
    turn?"Gravity returns the energy stored on the climb. Resistance removes energy in both directions.":
    "Transfer the kinetic energy at the join without a jump. Subtract only the resistance work for the distance actually travelled.";
  return {probe,i,j,view,chute,patch,turn,pair,land,A,B,u,h,R,firstDrag,start,top,impact,removed,entry,stopping,after,before,second,
    loss,release,discarded,K,mass,speed,state,title,formula,caption,report,guide,hint};
}
function lab(key:M1EnergyStagesModel,title:string,slider:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[slider,0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,result:v=>stageTrial(key,v).report};
}
export const m1EnergyStagesLabs:Record<M1EnergyStagesModel,Activity>={
  m1ChuteRun:lab("m1ChuteRun","Carry speed through the join","Level distance","Drop 5 m","Raise resistance",[
    "Find the energy entering the level.","Request a longer horizontal run.","Change the drop height."
  ]),
  m1TwoPatches:lab("m1TwoPatches","Locate the stopping point","Distance","Rougher first patch","Rougher second patch",[
    "Find the energy at 4 m.","Move on to the second surface.","Change the roughness of one patch only."
  ]),
  m1ReturnLoss:lab("m1ReturnLoss","Trace a complete return","Journey step","Double resistance","Start at 12 m/s",[
    "Follow the outward motion.","Find the turning point.","Compare speeds at the same height."
  ]),
  m1PairBalance:lab("m1PairBalance","Combine two hanging masses","Fall step","Move 1 kg to B","Start at 2 m/s",[
    "Compare the change in height of each particle.","Subtract the energy gained by A.","Share the kinetic energy."
  ]),
  m1LandingLoss:lab("m1LandingLoss","Remove the landed mass","Journey step","Double drop","Double resistance",[
    "Run the linked system to the floor.","Identify the energy lost at contact.","Follow the box until it stops."
  ])
};
export const isM1EnergyStagesModel=(key:string):key is M1EnergyStagesModel=>Object.hasOwn(m1EnergyStagesLabs,key);
