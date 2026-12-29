import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1SignedMomentumModel="m1MomentumAxis"|"m1MomentumMass"|"m1FixedMomentum"|"m1AddMomenta"|"m1CancelMomenta";
export function momentumTrial(model:M1SignedMomentumModel,values:number[]){
  const [probe,i,j,view]=values,axis=model==="m1MomentumAxis",grams=model==="m1MomentumMass",fixed=model==="m1FixedMomentum",
    add=model==="m1AddMomenta",cancel=model==="m1CancelMomenta",pair=add||cancel;
  const sign=j?-1:1,direction=axis||add?sign:1;
  const m=axis?(i?4:2):grams?(probe+1)/4:fixed?probe+1:2;
  const v=axis?direction*(probe-6):grams?sign*(i?4:2):fixed?sign*(i?24:12)/m:cancel?(i?6:3):direction*3;
  const massB=add?(i?1:3):cancel?(j?2:3):0,velB=add?direction*(probe-6):cancel?-probe/2:0;
  const p=m*v,q=massB*velB,total=p+q;
  const title=direction===1?"Positive direction to the right":"Positive direction to the left";
  const formula=pair?"P=m_Av_A+m_Bv_B":fixed?"v=\\frac{p}{m}":grams?"m=\\frac{"+1000*m+"}{1000}\\,\\mathrm{kg}":"p=mv";
  const caption=axis?"Rightward component: "+(probe-6)+" m/s":grams?"Mass: "+1000*m+" g":fixed?"Mass: "+m+" kg":
    add?"B rightward component: "+(probe-6)+" m/s":"B speed to the left: "+probe/2+" m/s";
  const report=(pair?"A: ":"")+"Mass = "+m+" kg. Velocity = "+f(v)+" m/s. Momentum = "+f(p)+" kg m/s."+
    (pair?" B: mass = "+massB+" kg. Velocity = "+f(velB)+" m/s. Momentum = "+f(q)+" kg m/s. Total = "+f(total)+" kg m/s.":"");
  const guide=axis?"Slide through rest. Changing the positive direction changes signed readings while the physical arrows stay fixed.":
    grams?"Change the number of 250 g blocks. Keep track of the mass in kilograms when you multiply.":
    fixed?"Change mass with momentum held fixed. Velocity is shown to at most three decimal places.":
    add?"Compare the two momenta on one scale. Change the axis without changing either motion.":
    "Adjust the leftward speed of B until the total arrow vanishes. Compare the masses and speeds.";
  const hint=axis?"For a positive mass, momentum always points in the direction of travel.":
    grams?"A thousand grams is one kilogram. Doubling mass at fixed velocity doubles momentum.":
    fixed?"The same momentum requires half the velocity when mass doubles.":
    add?"Combine the signed values. Equal speeds need not give equal momentum magnitudes.":
    "A zero total requires opposite, equal-sized momenta here. The individual velocities can both be non-zero.";
  return {probe,view,direction,m,v,massB,velB,p,q,total,axis,grams,fixed,add,cancel,pair,title,formula,caption,report,guide,hint};
}
function lab(model:M1SignedMomentumModel,title:string,slider:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[slider,0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>momentumTrial(model,v).report};
}
export const m1SignedMomentumLabs:Record<M1SignedMomentumModel,Activity>={
  m1MomentumAxis:lab("m1MomentumAxis","Choose a positive direction","Velocity step","Double mass","Left positive",[
    "Move to the left of rest.","Double the mass.","Reverse the axis and compare signs and arrows."
  ]),
  m1MomentumMass:lab("m1MomentumMass","Build mass in grams","Block step","Double speed","Move left",[
    "Count blocks of 250 grams.","Convert to kilograms.","Predict the effect of doubling speed and then reversing direction."
  ]),
  m1FixedMomentum:lab("m1FixedMomentum","Keep momentum fixed","Mass step","Double momentum","Move left",[
    "Choose a mass.","Double the mass without changing momentum.","Compare the new velocity with the original one."
  ]),
  m1AddMomenta:lab("m1AddMomenta","Add signed arrows","B velocity step","Lighter B","Left positive",[
    "Choose opposite directions.","Reduce the mass of B.","Reverse the axis and justify the total sign."
  ]),
  m1CancelMomenta:lab("m1CancelMomenta","Make the total vanish","B speed step","Faster A","Lighter B",[
    "Balance the momentum arrows.","Change the mass of B.","Adjust the speed again to restore balance."
  ])
};
export const isM1SignedMomentumModel=(key:string):key is M1SignedMomentumModel=>Object.hasOwn(m1SignedMomentumLabs,key);
