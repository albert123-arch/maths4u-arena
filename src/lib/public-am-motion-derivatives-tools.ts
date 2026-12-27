import type {Activity} from "./public-activities";
import {cubicRule,type Cubic} from "./public-am-axis-areas-tools";
import {value} from "./public-fractions-tools";

export type AmMotionDerivativesModel="amTravelDirection"|"amTravelSlope"|"amTravelAcceleration"|"amTravelRest"|"amTravelSpeed";
type Motion=[label:string,source:"s",coefficients:Cubic]|[label:string,source:"v",coefficients:[number,number,number?]];
const motions:Record<AmMotionDerivativesModel,Motion[]>={
  amTravelDirection:[
    ["7-3t","s",[7,-3]],
    ["2t-9","s",[-9,2]],
    ["12-5t","s",[12,-5]],
    ["t^2-4t+1","s",[1,-4,1]],
    ["4-t^2","s",[4,0,-1]]
  ],
  amTravelSlope:[
    ["9+5t-2t^2","s",[9,5,-2]],
    ["t^3-6t^2+4t+11","s",[11,4,-6,1]],
    ["2t^3-9t^2+8","s",[8,0,-9,2]],
    ["-2t^2+16t-7","s",[-7,16,-2]],
    ["t^3-3t^2-2t+5","s",[5,-2,-3,1]],
    ["-t^3+3t^2+9t-7","s",[-7,9,3,-1]]
  ],
  amTravelAcceleration:[
    ["4t-7","v",[-7,4]],
    ["3t^2-14t+5","v",[5,-14,3]],
    ["18-t^2","v",[18,0,-1]],
    ["9-6t","v",[9,-6]],
    ["2t^2-10t+1","v",[1,-10,2]]
  ],
  amTravelRest:[
    ["t^2-6t+5","v",[5,-6,1]],
    ["t^3-9t^2+24t-5","s",[-5,24,-9,1]],
    ["(t-3)^2","v",[9,-6,1]],
    ["12t-3t^2","s",[0,12,-3]],
    ["t^2-t-6","v",[-6,-1,1]],
    ["t^3-6t^2+9t+2","s",[2,9,-6,1]],
    ["4t^2-12t+9","v",[9,-12,4]],
    ["2t^3-15t^2+24t-8","s",[-8,24,-15,2]]
  ],
  amTravelSpeed:[
    ["2-3t","v",[2,-3]],
    ["4t^2-20t+7","s",[7,-20,4]],
    ["6t-t^2-5","v",[-5,6,-1]],
    ["-t^3+6t^2-15t-2","s",[-2,-15,6,-1]],
    ["2t^2-12t+9","v",[9,-12,2]],
    ["t^3-12t^2+36t","s",[0,36,-12,1]]
  ]
};

// At half seconds all these positions, rates and one-second changes have denominators dividing 24.
export const motionText=(v:number)=>value(Math.round(24*v),24).replace("-","−");
export function straightMotion([c,u,p=0,q=0]:Cubic){
  const s=cubicRule([c,u,p,q]).f;
  const v=cubicRule([u,2*p,3*q]).f;
  const a=(t:number)=>2*p+6*q*t;
  return {s,v,a};
}

export function travelTrial(model:AmMotionDerivativesModel,[k,i,chart,view]:number[]){
  const [label,source,coefficients]=motions[model][i-1];
  const {s,v,a}=straightMotion(source==="s"?coefficients:[0,coefficients[0],coefficients[1]/2,(coefficients[2]??0)/3]);
  const t=k/2,position=s(t),velocity=v(t),acceleration=a(t),speed=Math.abs(velocity);
  const direction=velocity>0?"right":velocity<0?"left":"at rest";
  const trend=!velocity?"at rest":!acceleration?"zero acceleration":velocity*acceleration>0?"speed increasing":"speed decreasing";
  const curve=[s,v,a][chart],rate=[v(t),a(t),0][chart];
  const other=t<=5?t+1:t-1,average=(curve(other)-curve(t))/(other-t);
  const samples=Array.from({length:145},(_,j)=>j/24);
  const pos=samples.map(s),ys=samples.map(curve);
  const low=Math.floor(Math.min(0,...pos)),high=Math.ceil(Math.max(0,...pos));
  const lo=Math.floor(Math.min(0,...ys)),hi=Math.ceil(Math.max(0,...ys));
  const report="s = "+motionText(position)+" m · v = "+motionText(velocity)+" m/s · a = "+motionText(acceleration)+" m/s²";
  return {s,v,a,source,label,t,k,i,position,velocity,acceleration,speed,direction,trend,chart,curve,rate,other,average,
    samples,low,high:Math.max(low+1,high),lo,hi:Math.max(lo+1,hi),view,report,count:motions[model].length};
}

const setup=(id:AmMotionDerivativesModel,title:string,guide:Activity["guide"]):Activity=>({
  title,guide,fields:[["Half seconds",0,12,1],["Motion",1,motions[id].length,1],["Graph",0,2,1],["View",0,2,1]],
  result:v=>travelTrial(id,v).report
});
export const amMotionDerivativesLabs:Record<AmMotionDerivativesModel,Activity>={
  amTravelDirection:setup("amTravelDirection","Locate a moving particle",[
    "Drag time and watch the marker move.","Compare its position with the origin.","Read the arrow to tell which way it is moving."
  ]),
  amTravelSlope:setup("amTravelSlope","Read a position gradient",[
    "Select Position and move the clock.","Compare the tangent with the one-second chord in Explain.","Switch to Velocity to check the instantaneous gradient."
  ]),
  amTravelAcceleration:setup("amTravelAcceleration","Measure a change of velocity",[
    "Follow the velocity graph.","Find the gradient of its tangent.","Check the acceleration graph at the same instant."
  ]),
  amTravelRest:setup("amTravelRest","Test a possible reversal",[
    "Locate a zero of velocity.","Step half a second to each side.","Decide whether the arrow changes direction."
  ]),
  amTravelSpeed:setup("amTravelSpeed","Compare speed with velocity",[
    "Choose an instant when the arrow points left.","Compare the signs of velocity and acceleration.","Move forward to see whether the speed increases."
  ])
};
export const isAmMotionDerivativesModel=(key:string):key is AmMotionDerivativesModel=>Object.hasOwn(amMotionDerivativesLabs,key);
