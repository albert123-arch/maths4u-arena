import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1VelocityGraphsModel="m1Gradient"|"m1Rectangle"|"m1Trapezium"|"m1AxisCrossing"|"m1JourneyStages";
export const graphTarget=[0,6,6,-3,0] as const;
export function graphFeedback(points:number[]){
  const first=graphTarget.findIndex((v,k)=>v!==points[k]);
  if(first<0)return "All five points match. The crossing between 4 s and 6 s is a change of direction.";
  return "Check the reading at "+2*first+" s. "+[
    "The motion starts from rest.","The velocity increases by 3 m/s each second for two seconds.",
    "The velocity is constant between 2 s and 4 s.","The motion is now in the negative direction.","The journey ends at rest."
  ][first];
}

export function velocityTrial(model:M1VelocityGraphsModel,values:number[]){
  const [probe,i,j,view]=values,t=probe,gradient=model==="m1Gradient",rectangle=model==="m1Rectangle",
    trapezium=model==="m1Trapezium",cross=model==="m1AxisCrossing",stages=model==="m1JourneyStages";
  const sign=j?-1:1;
  const trace=(u:number)=>sign*(gradient?8-(i?2:1)*u:rectangle?(i?6:3):trapezium?(i?6-u/2:2+u/2):
    cross?(i?2:4)-u:u<=2?3*u:u<=4?6:u<=6||i?6-3*(u-4):0);
  const areas:{from:number;to:number}[]=[];
  let displacement=0,distance=0;
  for(const end of stages?[2,4,6,8]:[8]){
    const from=areas.at(-1)?.to??0,to=Math.min(t,end);
    if(from>=to)break;
    const start=trace(from),finish=trace(to);
    if(start*finish<0){
      const zero=from+(to-from)*start/(start-finish);
      areas.push({from,to:zero},{from:zero,to});
    }else areas.push({from,to});
  }
  for(const {from,to} of areas){
    const area=(trace(from)+trace(to))*(to-from)/2;
    displacement+=area;distance+=Math.abs(area);
  }
  const v=trace(t),corner=stages&&(t===2||t===4||t===6&&!i);
  const acceleration=corner?null:t===8?v-trace(t-1):trace(t+1)-v;
  const title="Velocity (m/s) against time (s)";
  const formula="t="+t+"\\,\\mathrm s,\\quad v="+f(v)+"\\,\\mathrm{m\\,s^{-1}}";
  const caption=gradient?("Acceleration = "+f(acceleration!)+" m/s²"):
    "Displacement = "+f(displacement)+" m";
  const report="Displacement = "+f(displacement)+" m. Distance = "+f(distance)+" m. "+
    (acceleration===null?"No single acceleration at this corner.":"Acceleration = "+f(acceleration)+" m/s².");
  const guide="The particle starts at the origin. Shading runs from 0 s to the clock time. "+
    (gradient?"Use the gradient for acceleration.":rectangle?"Compare a rectangle above the axis with one below.":
      trapezium?"Interchange the starting and finishing velocities.":cross?"Check where the velocity changes sign.":
      "Compare a final stop with a reversal. Try building another graph below.");
  const hint=gradient?"A negative gradient means negative acceleration. If the velocity is also negative, speed is increasing.":
    rectangle?"Multiply the signed height by the width in seconds. A horizontal velocity graph can describe motion.":
    trapezium?"A straight segment gives the mean of its endpoint velocities times the duration. The heights are velocities.":
    cross?"Use separate triangles on either side of the zero. Subtract the negative area magnitude for displacement and add it for distance.":
    "Read each stage separately. A line on the time axis gives no displacement. A sloping line through it changes the sign of velocity.";
  return {probe,i,j,view,t,end:8,gradientModel:gradient,rectangle,trapezium,cross,stages,trace,v,acceleration,
    displacement,distance,position:displacement,left:-48,right:48,low:-8,high:8,areas,title,formula,caption,report,guide,hint};
}
function lab(model:M1VelocityGraphsModel,title:string,first:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Time (s)",0,8,1],[first,0,1,1],["Reverse motion",0,1,1],["View",0,2,1]],
    guide,result:v=>velocityTrial(model,v).report};
}
export const m1VelocityGraphsLabs:Record<M1VelocityGraphsModel,Activity>={
  m1Gradient:lab("m1Gradient","Measure the gradient","Steeper line",[
    "Read two velocities.","Make the gradient steeper.","Watch speed after the velocity becomes negative."
  ]),
  m1Rectangle:lab("m1Rectangle","Measure a rectangle","Double speed",[
    "Choose a duration.","Double the speed.","Reverse motion and compare displacement with distance."
  ]),
  m1Trapezium:lab("m1Trapezium","Compare trapezia","Swap ends",[
    "Find the area in eight seconds.","Swap the endpoint velocities.","Compare the areas at an earlier time."
  ]),
  m1AxisCrossing:lab("m1AxisCrossing","Split at zero","Turn earlier",[
    "Find the reversal.","Read the areas on opposite sides.","Move the crossing and compare distance and displacement."
  ]),
  m1JourneyStages:lab("m1JourneyStages","Build a staged graph","Keep accelerating",[
    "Step through the changes of gradient.","Continue beyond zero velocity.","Build a different graph from the instructions."
  ])
};
export const isM1VelocityGraphsModel=(key:string):key is M1VelocityGraphsModel=>Object.hasOwn(m1VelocityGraphsLabs,key);
