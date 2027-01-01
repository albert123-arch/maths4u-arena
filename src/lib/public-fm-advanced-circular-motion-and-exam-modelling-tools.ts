import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";
import {verticalArc} from "./public-fm-vertical-arc";

function circuit(kind:"rotor"|"peg"|"sensors"|"strike"|"limit",i:number,j:number){
  const flat=kind==="rotor",peg=kind==="peg",sensors=kind==="sensors",limit=kind==="limit";
  const m=flat||sensors?(j?2:1):1;
  const r=flat?(i?3:2):peg?(i?1:2):limit?(j?2:3):2;
  const omega=3,h=j?5:4,A=limit?2:i?3:2,U=limit?(i?13:11):(j?12:10);
  const hit=1.5*A*U/(A+1),other=hit-U/2;
  const u2=flat?(omega*r)**2:peg?20*h:sensors?(i?144:120):hit**2;
  const k=u2/(10*r),slack=!flat&&k<5;
  const to=flat?2*Math.PI:slack?Math.acos((2-k)/3):Math.PI;
  const arc=flat?null:verticalArc(r,m,u2,0,to);
  const at=(step:number)=>{
    if(arc)return arc.at(step);
    const angle=to*step/16,co=Math.cos(angle),si=Math.sin(angle),v=omega*r;
    return {angle,co,si,time:angle/omega,h:0,x:r*si,y:-r*co,v,v2:u2,vx:v*co,vy:v*si,Q:m*r*omega**2};
  };
  const bottom=at(0).Q,last=at(16).Q;
  const guide=flat?"Top view. A "+m+" kg slider moves on a smooth level table at 3 rad/s. The string provides the horizontal force.":
    peg?"A 1 kg bob drops from rest through "+h+" m on a 6 m string. At the bottom it catches a peg "+(6-r)+" m below the pivot. Follow the new orbit.":
    sensors?"Two gauges give "+f(bottom)+" N at the bottom and "+f(last)+" N at the top. Infer the mass and starting speed.":
    "A "+A+" kg striker at "+U+" m/s hits a stationary 1 kg bob directly at the bottom. Restitution coefficient 0.5. Follow only the bob after impact. The striker clears the path.";
  const tip=flat?"Divide the radial pull by mass times radius to obtain angular speed squared.":
    peg?"The tangent is unchanged. Use energy for the drop, then use the shorter radius for the force.":
    sensors?"Subtract the top reading from the bottom reading. Four weights come from the loss of speed squared divided by radius and two more from reversing the weight component.":
    "First conserve horizontal momentum and apply restitution. Only then use the bob speed to test for a loop. Stop the model at the first loss of tension or the top.";
  const report=flat?"Pull = "+f(bottom)+" N. Speed = "+f(Math.sqrt(u2))+" m/s.":
    sensors?"Mass = "+m+" kg. Bottom speed = "+f(Math.sqrt(u2))+" m/s.":
    "Bottom speed = "+f(Math.sqrt(u2))+" m/s. "+(slack?"Slack before the top.":k===5?"Limiting circle.":"Full circle possible.")+" Maximum radius = "+f(u2/50)+" m.";
  const rows=flat?[["Speed (m/s)",f(omega*r)],["Period (s)",f(to/omega)],["Pull (N)",f(bottom)]]:
    [...(peg?[["Before peg (N)",f(m*(10+u2/6))]]:sensors?[["Difference (N)",f(bottom-last)]]:[["Striker after (m/s)",f(other)]]),
      ["Bottom pull (N)",f(bottom)],[slack?"At slackening (N)":"Top pull (N)",f(last)],["Bottom v² / gr",f(k)]];
  return {flat,kind,m,r,u2,omega,h,A,U,hit,other,bottom,last,to,slack,k,at,tip,report,rows,
    guide:guide+" Radius "+r+" m. "+(flat?"":"Vertical circle, g = 10 m/s². ")+"Arrows show velocity and tension directions.",
    formula:flat?"T=mr\\omega^2":sensors?"T_B-T_T=6mg":peg?"r=L-d,\\quad 2gh\\ge 5gr":"v=\\frac{(1+e)AU}{A+m},\\quad v^2\\ge 5gr",
    caption:flat?"Horizontal motion":"Vertical loop test",columns:["Quantity","Value"]};
}

export type FMOrbitReviewModel="fmOrbitReviewRotor"|"fmOrbitReviewPeg"|"fmOrbitReviewGauges"|"fmOrbitReviewStrike"|"fmOrbitReviewLimit";
export function reviewTrial(model:FMOrbitReviewModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmOrbitReviewRotor")return circuit("rotor",i,j);
  if(model==="fmOrbitReviewPeg")return circuit("peg",i,j);
  if(model==="fmOrbitReviewGauges")return circuit("sensors",i,j);
  if(model==="fmOrbitReviewStrike")return circuit("strike",i,j);
  return circuit("limit",i,j);
}

const lab=storyLabs(reviewTrial,"Elapsed time");
export const fmOrbitReviewLabs={
  fmOrbitReviewRotor:lab("fmOrbitReviewRotor","Calibrate a rotating table","Radius 3 m","Use a 2 kg slider"),
  fmOrbitReviewPeg:lab("fmOrbitReviewPeg","Catch a peg at the bottom","Peg 5 m below pivot","Drop through 5 m"),
  fmOrbitReviewGauges:lab("fmOrbitReviewGauges","Decode two force readings","Raise bottom speed","Double the unknown mass"),
  fmOrbitReviewStrike:lab("fmOrbitReviewStrike","Pass from impact to swing","Use a 3 kg striker","Raise approach speed to 12 m/s"),
  fmOrbitReviewLimit:lab("fmOrbitReviewLimit","Design a loop after impact","Launch striker at 13 m/s","Shorten radius to 2 m")
};
export const isFMOrbitReviewModel=(key:string):key is FMOrbitReviewModel=>Object.hasOwn(fmOrbitReviewLabs,key);
