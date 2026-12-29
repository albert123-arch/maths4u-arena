import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1KineticPotentialModel="m1SpeedSquare"|"m1KineticChange"|"m1EnergySpeed"|"m1HeightOrigin"|"m1MechanicalTotal";
export function kineticTrial(model:M1KineticPotentialModel,values:number[]){
  const [probe,i,j,view]=values,square=model==="m1SpeedSquare",difference=model==="m1KineticChange",
    reverse=model==="m1EnergySpeed",origin=model==="m1HeightOrigin",system=model==="m1MechanicalTotal";
  const m=origin?(i?4:2):reverse?(i?8:2):i?4:2;
  const initial=difference?6:square?4:reverse?2:0;
  const input=12*probe;
  const v=reverse?Math.sqrt(2*input/m):system?4:origin?0:probe;
  const velocity=(j&&!origin&&!system?-1:1)*v;
  const datum=origin?probe:system&&j?6:0;
  const z0=origin&&j?9:3,z=system?probe:origin&&j?3:9;
  const first=m*initial**2/2,K=m*v**2/2,dK=K-first;
  const U0=m*10*(z0-datum),U=m*10*(z-datum),dU=U-U0,E=K+U;
  const title=origin?"Move the zero of height":system?"Add the energy stores":reverse?"Recover speed from energy":
    square?"Velocity and kinetic energy":"Final energy minus initial energy";
  const formula=origin?"\\Delta U=mg(h_2-h_1)":system?"E=\\tfrac12mv^2+mgh":
    reverse?"v=\\sqrt{\\frac{2K}{m}}":square?"K=\\tfrac12mv^2":"\\Delta K=\\tfrac12m(v^2-u^2)";
  const caption=origin?"Datum at "+datum+" m above ground":system?"Height above ground = "+z+" m":
    reverse?"Target kinetic energy = "+input+" J":"Final velocity = "+f(velocity)+" m/s";
  const report=origin?"Initial GPE = "+U0+" J. Final GPE = "+U+" J. Change = "+dU+" J.":
    system?"KE = "+f(K)+" J. GPE = "+U+" J. Total = "+f(E)+" J.":
    reverse?"Speed = "+f(v)+" m/s. Velocity = "+f(velocity)+" m/s. KE = "+f(K)+" J.":
    "Initial KE = "+first+" J. Final KE = "+f(K)+" J. Change = "+f(dK)+" J.";
  const guide=(origin?"A mass moves from "+z0+" m to "+z+" m above ground. Move the datum through both points, then reverse the journey.":
    system?"The mass travels at 4 m/s. Select its height, then move the datum up by 6 m. Compare both energy stores.":
    reverse?"Supply a target kinetic energy. Change the mass while holding that energy fixed. The velocity arrow can point either way.":
    "The initial speed is "+initial+" m/s to the right. Change the final speed and direction. The arrow represents final velocity.")+
    (origin||system?" Use g = 10 m/s². ":" ")+"Bars share a scale in each view. Values use up to three decimal places.";
  const hint=origin?"Subtract the same reference height at both points. The datum cancels from the change.":
    system?"Only gravitational potential energy depends on the height reference. Kinetic energy cannot be negative.":
    reverse?"The square root gives the non-negative speed. Direction needs separate information.":
    "Calculate the two squares separately. The energy change can be negative even though each kinetic energy is non-negative.";
  return {probe,i,j,view,square,difference,reverse,origin,system,m,initial,input,v,velocity,datum,z0,z,first,K,dK,U0,U,dU,E,
    title,formula,caption,report,guide,hint};
}
function lab(key:M1KineticPotentialModel,title:string,slider:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[slider,0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,result:v=>kineticTrial(key,v).report};
}
export const m1KineticPotentialLabs:Record<M1KineticPotentialModel,Activity>={
  m1SpeedSquare:lab("m1SpeedSquare","Square the speed","Final speed","Double mass","Move left",[
    "Match the initial speed.","Double the speed and compare the energies.","Reverse the final velocity."
  ]),
  m1KineticChange:lab("m1KineticChange","Read a signed change","Final speed","Double mass","Move left",[
    "Bring the particle to rest.","Match its starting speed in reverse.","Choose a negative change in kinetic energy."
  ]),
  m1EnergySpeed:lab("m1EnergySpeed","Recover a possible velocity","Energy step","Use 8 kg","Move left",[
    "Select the target energy.","Quadruple the mass.","Check the speed after reversing the direction."
  ]),
  m1HeightOrigin:lab("m1HeightOrigin","Shift the reference height","Datum","Double mass","Reverse journey",[
    "Place the zero below both points.","Move it between the points.","Place it above both points and compare the change."
  ]),
  m1MechanicalTotal:lab("m1MechanicalTotal","Combine energy stores","Height","Double mass","Raise datum",[
    "Move the particle vertically.","Change the height reference.","Identify the energy term that does not change."
  ])
};
export const isM1KineticPotentialModel=(key:string):key is M1KineticPotentialModel=>Object.hasOwn(m1KineticPotentialLabs,key);
