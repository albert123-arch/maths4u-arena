import type {Activity} from "./public-activities";
import {staticFriction,forceValue as f} from "./public-m1-static-friction";

export type M1RoughEquilibriumModel="m1Demand"|"m1ChangeNormal"|"m1Grip"|"m1MeasureMu"|"m1TotalContact";
const N="\\,\\mathrm N";
export function roughTrial(model:M1RoughEquilibriumModel,values:number[]){
  const [probe,i,j,view]=values,demand=model==="m1Demand",normal=model==="m1ChangeNormal",
    grip=model==="m1Grip",measure=model==="m1MeasureMu",total=model==="m1TotalContact";
  const W=grip&&j?100:normal?60:measure&&i?80:total?(i?60:40):50;
  const P=grip?probe*W/10:measure?5*(probe+1):total?probe*3:5*probe;
  const along=normal?P*4/5:demand&&j?-P:P;
  const vertical=normal?P*3/5*(j?-1:1):0;
  const R=grip?W*4/5:W-vertical;
  const required=grip?W*3/5-along:total?(j?-P:P):-along;
  const ratio=Math.abs(required)/R;
  const mu=demand?(i?0.6:0.4):normal||grip?(i?0.25:0.5):null;
  const test=mu===null?null:staticFriction(R,mu,required);
  const C=Math.hypot(R,required),angle=Math.atan2(Math.abs(required),R)*180/Math.PI;
  const title=demand?"Demand and limit":normal?"Change the support load":grip?"Take uphill as positive":
    measure?"What does a reading prove?":"Combine the contact forces";
  const formula=measure?"R="+R+N+",\\quad |f|="+P+N:total?"R="+R+N+",\\quad f="+required+N:
    "W="+W+N+",\\quad P="+P+N+",\\quad\\mu="+mu;
  const caption=measure?"μ "+(j?"=":"≥")+" "+ratio:total?"C ≈ "+f(C)+" N · "+f(angle)+"° from R":
    "Required f = "+required+" N · "+test!.verdict;
  const report=measure?caption+". "+(j?"Impending slip fixes the coefficient.":"Rest alone gives only a lower bound."):
    total?caption+". "+(P===0?"No tangential component.":"Contact tilts to the "+(j?"left.":"right.")):
      "R = "+R+" N. Limit = "+f(test!.limit)+" N. "+caption+".";
  const hint=demand?"Static friction supplies only what balance requires, up to the limit. Reversing the push changes the required sign.":
    normal?"An upward component unloads the surface. A downward push increases the limit, even for the same horizontal demand.":
    grip?"Subtract the uphill pull from the downhill weight component. A negative result means friction must act downhill.":
    measure?"Divide the observed friction magnitude by the reaction. A larger coefficient also permits rest unless slipping is imminent.":
    "The normal reaction and friction are perpendicular. The diagonal replaces the two parts of contact in a force diagram.";
  const guide=measure?"Vary the measured friction in newtons. Compare simple rest with impending slip.":
    total?"Change the friction magnitude in newtons. The diagonal C combines R and f. At zero friction C coincides with R. Values use up to three decimal places.":
    (demand?"Vary the horizontal force P. Right is positive. ":
      normal?"Vary P. Its rightward part is four fifths of P and its vertical part has size three fifths of P. Right is positive. ":
      "Vary the uphill pull P. The slope rises 3 units for every 4 across. G is the downhill component of weight. ")+
    "The pointer marks the friction needed for rest. The band shows the available range. An impossible friction arrow is omitted.";
  return {probe,i,j,view,demand,normal,grip,measure,total,W,P,along,vertical,R,required,ratio,mu,test,C,angle,
    title,formula,caption,report,hint,guide};
}
function lab(model:M1RoughEquilibriumModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Force step",0,model==="m1Grip"?12:model==="m1TotalContact"?10:8,1],
    [first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,result:v=>roughTrial(model,v).report};
}
export const m1RoughEquilibriumLabs:Record<M1RoughEquilibriumModel,Activity>={
  m1Demand:lab("m1Demand","Test the required friction","Higher coefficient","Reverse force",[
    "Start at zero applied force.","Find the first limiting case.","Increase the coefficient without changing the force."
  ]),
  m1ChangeNormal:lab("m1ChangeNormal","Compare a pull and a push","Lower coefficient","Push down",[
    "Read the reaction for a pull.","Turn the pull into a push.","Compare the available friction bands."
  ]),
  m1Grip:lab("m1Grip","Find the direction on a ramp","Lower coefficient","Double weight",[
    "Start with a small uphill pull.","Find where the friction vanishes.","Increase the pull until friction would act downhill."
  ]),
  m1MeasureMu:lab("m1MeasureMu","Interpret a measurement","Larger reaction","About to slip",[
    "Set a measured friction magnitude.","Decide whether the coefficient is known exactly.","Specify impending slip."
  ]),
  m1TotalContact:lab("m1TotalContact","Construct total contact","Larger normal","Friction left",[
    "Add friction to the normal reaction.","Reverse the friction.","Set the friction to zero and compare the magnitudes."
  ])
};
export const isM1RoughEquilibriumModel=(key:string):key is M1RoughEquilibriumModel=>Object.hasOwn(m1RoughEquilibriumLabs,key);
