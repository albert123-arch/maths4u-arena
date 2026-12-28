import type {Activity} from "./public-activities";
import {cartesian,complexText,type Complex} from "./public-p3-complex";

export type P3ComplexAnglesModel="p3CXLength"|"p3CXQuadrant"|"p3CXAngleRange"|"p3CXRebuild"|"p3CXStep";

export function complexAngleTrial(model:P3ComplexAnglesModel,values:number[]){
  const [probe,i,j,view]=values,length=model==="p3CXLength",quadrant=model==="p3CXQuadrant",
    range=model==="p3CXAngleRange",polar=model==="p3CXRebuild",step=model==="p3CXStep";
  const k=(probe-6)*(j?-1:1),turn=k*Math.PI/6,radius=i?4:2;
  const fixed:Complex=[-2,-1];
  const moving:Complex=polar?[radius*Math.cos(turn),radius*Math.sin(turn)]:
    [probe-4,length?(j?0:i?-3:3):quadrant?(i?-1:1)*(j?3:2):range?(i?0:-2):i?-1:2];
  const a:Complex=step?(j?moving:fixed):[0,0],b:Complex=step&&j?fixed:moving;
  const x=b[0]-a[0],y=b[1]-a[1],distance=Math.hypot(x,y);
  const theta=Math.atan2(Math.abs(y)<1e-10?0:y,x);
  const angle=distance===0?null:range&&j&&theta<0?theta+2*Math.PI:theta;
  const deg=angle===null?null:angle*180/Math.PI;
  const z=cartesian([x,y]),label=step?"b − a":"z";
  const piStep=["0","\\frac{\\pi}6","\\frac{\\pi}3","\\frac{\\pi}2","\\frac{2\\pi}3","\\frac{5\\pi}6","\\pi"];
  const formula=step?"a="+cartesian(a,true)+",\\quad b="+cartesian(b,true):
    polar?"r="+radius+",\\quad\\theta="+(k<0?"-":"")+piStep[Math.abs(k)]:"z="+cartesian(b,true);
  const title=length?"Measure the radius":quadrant?"Locate the quadrant":range?"Change the angle interval":
    polar?"Build the Cartesian point":"Read a displacement";
  const hint=length?"The two perpendicular components give the legs of a right triangle. A sign change leaves their squares fixed.":
    quadrant?"Start from the positive real axis. Check the signs of both components before choosing the angle.":
    range?"Adding a full turn keeps the point fixed. Zero has no argument and the negative real axis uses positive pi.":
    polar?"Project the radius onto the real and imaginary axes. Compare the sine signs when you reverse the angle.":
    "Start at the ring and finish at the dot. Subtract the starting number from the destination. Coincident points have no direction of travel.";
  const convention=range&&j?"0 ≤ θ < 2π":"−π < θ ≤ π";
  const degrees=deg===null?"No argument":complexText(deg)+"°";
  const caption=length?"Modulus = "+complexText(distance):polar?"z ≈ "+z:step?"b − a = "+z:degrees;
  const report=label+" = "+z+". Length = "+complexText(distance)+". "+(angle===null?"No argument.":
    "Argument = "+complexText(angle)+" rad ("+degrees+").");
  return {probe,i,j,view,length,quadrant,range,polar,step,a,b,x,y,distance,angle,deg,formula,title,hint,convention,caption,report};
}
function lab(model:P3ComplexAnglesModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[model==="p3CXRebuild"?"Angle step":"Horizontal step",0,model==="p3CXRebuild"?12:8,1],
    [first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,result:v=>complexAngleTrial(model,v).report};
}
export const p3ComplexAnglesLabs:Record<P3ComplexAnglesModel,Activity>={
  p3CXLength:lab("p3CXLength","Measure a modulus","Reflect","Real axis",[
    "Compare the two side lengths.","Reflect the point.","Move onto the real axis and drag to zero."
  ]),
  p3CXQuadrant:lab("p3CXQuadrant","Choose an argument","Below axis","Larger height",[
    "Choose a point in the second quadrant.","Move below the axis.","Check the sign of the angle and its size."
  ]),
  p3CXAngleRange:lab("p3CXAngleRange","Represent the angle","On real axis","Non-negative angle",[
    "Start below the real axis.","Switch intervals and follow the arc.","Test both the negative real axis and the origin."
  ]),
  p3CXRebuild:lab("p3CXRebuild","Use a radius and angle","Double radius","Reverse turn",[
    "Choose a multiple of a sixth of pi.","Predict the signs of both coordinates.","Change the radius without moving the direction."
  ]),
  p3CXStep:lab("p3CXStep","Take the correct difference","Same height","Reverse step",[
    "Start at the ring.","Reverse the displacement and compare lengths.","Move both points together and check the argument."
  ])
};
export const isP3ComplexAnglesModel=(key:string):key is P3ComplexAnglesModel=>Object.hasOwn(p3ComplexAnglesLabs,key);
