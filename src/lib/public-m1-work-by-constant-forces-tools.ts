import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1WorkByForcesModel="m1WorkProjection"|"m1WorkInverse"|"m1ResistanceRoute"|"m1WeightWork"|"m1WorkSum";
export function workTrial(model:M1WorkByForcesModel,values:number[]){
  const [probe,i,j,view]=values,angle=model==="m1WorkProjection",inverse=model==="m1WorkInverse",
    route=model==="m1ResistanceRoute",hill=model==="m1WeightWork",sum=model==="m1WorkSum";
  const theta=angle?15*probe:inverse?(i?60:0):sum?(i?60:0):0;
  const force=angle?(i?40:20):inverse?5*probe:sum?30:0;
  const length=angle?(j?0:6):inverse?(j?10:4):route?(j?12:6):sum?probe:10;
  const mass=i?5:2,grade=probe/15;
  const height=hill?(j?-1:1)*length*grade:0;
  const returning=route?length*probe/12:0,travel=length+returning,net=length-returning;
  const R=route?(i?10:5):sum?(j?20:10):0;
  const c=Math.abs(theta-90)<1e-9?0:Math.cos(theta*Math.PI/180),along=force*c;
  const pull=along*length,resist=-R*travel,weight=-10*mass*height;
  const W=pull+resist+weight;
  const sign=Math.abs(W)<1e-8?"Zero":W>0?"Positive":"Negative";
  const title=hill?"Work by weight":route?"Resistance on both legs":sum?"Work by the resultant":"Resolve along the motion";
  const formula=hill?"W_g=-mg\\Delta h":route?"W_R=-R(d_1+d_2)":sum?"W=(F\\cos\\theta-R)d":"W=Fd\\cos\\theta";
  const caption=hill?"Slope sine = "+f(grade):route?"Return distance = "+returning+" m":sum?"Displacement = "+length+" m":
    angle?"Angle = "+theta+"°":"Pull = "+force+" N";
  const report=sign+" work = "+f(W)+" J. "+(route?"Distance = "+travel+" m. Displacement = "+net+" m. Loss = "+f(-resist)+" J.":
    hill?"Height change = "+f(height)+" m. Weight = "+10*mass+" N.":sum?"Pull = "+f(pull)+" J. Resistance = "+f(resist)+" J.":
    "Parallel component = "+f(along)+" N. Distance = "+length+" m.");
  const guide=(angle?"The chosen positive direction is right. Rotate the force from a forward pull to a backward pull. Set the displacement to zero to test a stationary point.":
    inverse?"Adjust the pull until it does 100 J of work. Change the angle and compare the force needed for the same work.":
    route?"A slider travels "+length+" m right, then retraces part of its route. Resistance always opposes travel. Compare the loss with the final displacement.":
    hill?"The path is always 10 m long. Change the gradient or reverse the direction. Take g = 10 m/s². The dashed line measures vertical change.":
    "A 30 N pull moves a crate horizontally. Change the angle and the resistance. Compare each contribution to the net work.")+
    " Values use up to three decimal places.";
  const hint=hill?"An upward displacement gives negative work by gravity. A lower endpoint gives positive work.":
    route?"The resisting force changes direction at the turn. Its work is negative on both legs.":
    sum?"Subtract resistance from the forward component before multiplying by distance.":
    "The dashed line projects the applied force onto the horizontal. Only this component contributes to work.";
  return {probe,i,j,view,angle,inverse,route,hill,sum,theta,force,length,mass,grade,height,returning,travel,net,R,along,
    pull,resist,weight,W,sign,title,formula,caption,report,guide,hint};
}
function lab(key:M1WorkByForcesModel,title:string,slider:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[slider,0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,result:v=>workTrial(key,v).report};
}
export const m1WorkByForcesLabs:Record<M1WorkByForcesModel,Activity>={
  m1WorkProjection:lab("m1WorkProjection","Project the pull","Angle step","Double force","No displacement",[
    "Rotate the applied force.","Find zero work at a right angle.","Keep the force but prevent motion."
  ]),
  m1WorkInverse:lab("m1WorkInverse","Target a fixed work","Pull step","Pull at 60°","Travel 10 m",[
    "Aim for 100 J of work.","Tilt the pull and adjust the force.","Increase the distance and repeat."
  ]),
  m1ResistanceRoute:lab("m1ResistanceRoute","Retrace a rough path","Return step","Double resistance","Double route",[
    "Extend the return journey.","Compare distance and displacement.","Return all the way and measure the loss."
  ]),
  m1WeightWork:lab("m1WeightWork","Reverse a slope","Slope step","Use 5 kg","Go downhill",[
    "Vary the slope at fixed path length.","Find the vertical displacement.","Reverse the direction and compare signs."
  ]),
  m1WorkSum:lab("m1WorkSum","Sum signed contributions","Distance","Incline pull","Raise resistance",[
    "Compare pull and resistance.","Change the angle.","Find when the resultant removes energy."
  ])
};
export const isM1WorkByForcesModel=(key:string):key is M1WorkByForcesModel=>Object.hasOwn(m1WorkByForcesLabs,key);
