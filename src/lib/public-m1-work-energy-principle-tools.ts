import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1WorkEnergyModel="m1NetWork"|"m1SmoothChute"|"m1EnergyClimb"|"m1RoughEnergy"|"m1DriveBudget";
export function energyTrial(model:M1WorkEnergyModel,values:number[]){
  const [probe,i,j,view]=values,level=model==="m1NetWork",curve=model==="m1SmoothChute",
    rise=model==="m1EnergyClimb",rough=model==="m1RoughEnergy",drive=model==="m1DriveBudget";
  const m=level||curve?2:rise?(i?4:2):rough?5:4;
  const u=level?6:curve?(i?4:0):rise?(j?12:10):rough?2:(i?6:4);
  const progress=probe/12;
  const fraction=(s:number)=>j?s:2*s-s*s;
  const desired=level?4:rise?probe/2:curve?0:10;
  const grade=level?0:rise?1:rough?-.6:drive?0.3:0;
  const pull=level?probe*2:drive?probe*3:0;
  const drag=level?(i?12:6):rough?probe*(j?2:1):drive?(j?8:4):0;
  const F=pull-drag-m*10*grade;
  const start=m*u*u/2;
  const maxDistance=F<0?start/(-F):Infinity;
  const reached=curve||desired<=maxDistance+1e-9;
  const distance=Math.min(desired,maxDistance);
  const height=curve?-5*fraction(progress):distance*grade;
  const work=pull*distance,loss=drag*distance,potential=10*m*height;
  const K=distance===maxDistance?0:Math.max(0,start+work-loss-potential),speed=Math.sqrt(2*K/m);
  const net=K-start;
  const state=!reached?"Stops short":K<1e-9?"At rest":"Moving";
  const title=level?"Work and kinetic energy":curve?"Smooth track · drop 5 m":rise?"Vertical launch":
    rough?"Rough descent · length 10 m":"Drive uphill · length 10 m";
  const formula=level?"\\Delta K=W_{\\rm net}":curve||rise?"K_f=K_i-mg\\Delta h":"K_f=K_i+W-L-mg\\Delta h";
  const caption=level?"Drive = "+pull+" N":curve?"Horizontal progress = "+f(100*progress)+"%":
    rise?"Target rise = "+desired+" m":rough?"Resistance = "+drag+" N":"Drive = "+pull+" N";
  const report=state+". Speed = "+f(speed)+" m/s. Final KE = "+f(K)+" J. "+(curve||rise?"Height change = "+f(height)+" m.":
    "Travel = "+f(distance)+" m. Net work = "+f(net)+" J.");
  const guide=(level?"A 2 kg cart starts at 6 m/s. The drive acts over a target of 4 m against "+drag+" N of resistance. "+(j?"Display the individual works.":"Display both kinetic energies."):
    curve?"A 2 kg bead starts at "+u+" m/s. It is constrained to a smooth track. Compare the height and speed at the same horizontal position on the two paths.":
    rise?"A "+m+" kg ball is launched vertically at "+u+" m/s. Request a height above the launch point. The diagram stops at the highest point if the requested height is out of reach.":
    rough?"A 5 kg load starts down the slope at 2 m/s. It drops 6 m. Set the resistance and compare losses. The normal reaction is 40 N.":
    "A 4 kg cart starts uphill at "+u+" m/s against "+drag+" N of resistance. It must rise 3 m in 10 m. Adjust the drive to reach the target.")+
    " Take g = 10 m/s². Values use up to three decimal places.";
  const hint=!reached?"The requested point would require negative kinetic energy. Solve for the first point where kinetic energy is zero.":
    curve?"The normal force does no work. At equal heights, both tracks give equal speeds for the same starting speed.":
    "Add the work by the drive, subtract dissipation and subtract the signed increase in gravitational potential energy.";
  return {probe,i,j,view,level,curve,rise,rough,drive,m,u,progress,fraction,desired,grade,pull,drag,F,start,reached,distance,
    height,work,loss,potential,K,speed,net,state,title,formula,caption,report,guide,hint};
}
function lab(key:M1WorkEnergyModel,title:string,slider:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[slider,0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,result:v=>energyTrial(key,v).report};
}
export const m1WorkEnergyLabs:Record<M1WorkEnergyModel,Activity>={
  m1NetWork:lab("m1NetWork","Compare net work and kinetic energy","Drive step","Double resistance","Show works",[
    "Change the drive.","Match the resistance.","Compare the net work with the energy difference."
  ]),
  m1SmoothChute:lab("m1SmoothChute","Trace two smooth paths","Position","Start at 4 m/s","Straight path",[
    "Trace the curved descent.","Compare speeds halfway across.","Compare the two paths at the bottom."
  ]),
  m1EnergyClimb:lab("m1EnergyClimb","Reach a specified height","Height step","Double mass","Launch at 12 m/s",[
    "Raise the target.","Locate the highest point.","Compare two masses at the same launch speed."
  ]),
  m1RoughEnergy:lab("m1RoughEnergy","Account for dissipation","Resistance step","Show coefficient","Double resistance",[
    "Set a resisting force.","Compare the energy dissipated with the gravitational release.","Find the friction coefficient."
  ]),
  m1DriveBudget:lab("m1DriveBudget","Supply work on a climb","Drive step","Start at 6 m/s","Double resistance",[
    "Start with a weak drive.","Find a drive that reaches the top.","Increase resistance and try again."
  ])
};
export const isM1WorkEnergyModel=(key:string):key is M1WorkEnergyModel=>Object.hasOwn(m1WorkEnergyLabs,key);
