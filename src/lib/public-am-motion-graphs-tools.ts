import type {Activity} from "./public-activities";
import {tripMotion,tripText as read,type Journey} from "./public-am-motion-distance-tools";

export type AmMotionGraphsModel="amSketchDisplacement"|"amSketchVelocity"|"amSketchSpeed"|"amSketchDistance"|"amSketchAcceleration";
const journeys:Record<AmMotionGraphsModel,Journey[]>={
  amSketchDisplacement:[
    ["s","3t-4",3,0,0,-4,0,4],
    ["s","4+6t-t^2",6,-2,0,4,0,6],
    ["s","t^2-4t-5",-4,2,0,-5,0,6],
    ["s","2(t-2)^3+3",24,-24,6,-13,0,4],
    ["s","-t^3+6t^2-9t+5",-9,12,-3,5,0,4],
    ["s","2t^2-4t-6",-4,4,0,-6,0,4]
  ],
  amSketchVelocity:[
    ["s","2+t^2-6t",-6,2,0,2,0,6],
    ["s","7-2t",-2,0,0,7,0,4],
    ["s","t^3-6t^2+9t+5",9,-12,3,5,0,4],
    ["v","5-2t",5,-2,0,0,0,6],
    ["v","t^2-4t+3",3,-4,1,0,0,4]
  ],
  amSketchSpeed:[
    ["v","3t-6",-6,3,0,0,0,4],
    ["s","8t-t^2-1",8,-2,0,-1,0,6],
    ["v","t^2-6t+8",8,-6,1,0,0,6],
    ["v","-(t-1)^2",-1,2,-1,0,0,4],
    ["v","3-t",3,-1,0,0,0,6],
    ["v","2t-3",-3,2,0,5,0,3]
  ],
  amSketchDistance:[
    ["s","4-2t",-2,0,0,4,0,4],
    ["v","2t-4",-4,2,0,0,0,4],
    ["v","(t-1)(t-3)",3,-4,1,0,0,4],
    ["v","-3t",0,-3,0,0,0,4],
    ["s","t^3-3t^2+3t+2",3,-6,3,2,0,4],
    ["s","2+6t-3t^2/2",6,-3,0,2,0,4]
  ],
  amSketchAcceleration:[
    ["s","3t^2-8t+1",-8,6,0,1,0,4],
    ["s","-t^3+6t^2",0,12,-3,0,0,4],
    ["v","2t^2-8t+6",6,-8,2,0,0,4],
    ["v","7-2t",7,-2,0,0,0,6],
    ["s","t^3-9t^2+24t+2",24,-18,3,2,0,6],
    ["v","-2t^2+8t-6",-6,8,-2,0,0,4],
    ["s","2t^3-21t^2+60t+2",60,-42,6,2,0,6]
  ]
};

export const chartNames=["Displacement","Velocity","Speed","Distance","Acceleration"];
const units=["m","m/s","m/s","m","m/s²"];
export function motionGraph(model:AmMotionGraphsModel,[k,i,graph,view]:number[]){
  const d=tripMotion(journeys[model][i-1]),t=d.instant(k);
  const curve=[d.s,d.v,d.speed,d.distance,d.a][graph];
  const dots=Array.from({length:145},(_,j)=>d.instant(j/12));
  const ys=dots.map(curve),min=Math.min(0,...ys),max=Math.max(0,...ys);
  const gridStep=[1,2,4,5,10,20,25,50,100].find(n=>Math.ceil(max/n)-Math.floor(min/n)<=6)??200;
  let lo=Math.floor(min/gridStep)*gridStep,hi=Math.ceil(max/gridStep)*gridStep;
  if(hi===lo){lo-=gridStep;hi+=gridStep;}
  const ticks=Array.from({length:1+(hi-lo)/gridStep},(_,j)=>lo+gridStep*j);
  const title=chartNames[graph],unit=units[graph],reading=curve(t);
  const report=title+" "+read(reading)+" "+unit+" at "+read(t)+" s";
  const help=[
    "The gradient is velocity. A horizontal tangent marks an instant at rest.",
    "The gradient is acceleration. A sign change marks a reversal.",
    "Reflect the negative parts of the velocity graph. Its heights are speeds.",
    "The gradient is speed. This graph starts at zero and never falls.",
    "The signed area gives the change in velocity. A zero need not mean a stop."
  ][graph];
  return {...d,k,i,graph,view,t,curve,dots,unit,title,reading,report,help,lo,hi,ticks,count:journeys[model].length};
}

const setup=(id:AmMotionGraphsModel,title:string,guide:Activity["guide"]):Activity=>({
  title,guide,fields:[["Clock step",0,12,1],["Journey",1,journeys[id].length,1],["Graph",0,4,1],["View",0,2,1]],
  result:v=>motionGraph(id,v).report
});
export const amMotionGraphsLabs:Record<AmMotionGraphsModel,Activity>={
  amSketchDisplacement:setup("amSketchDisplacement","Sketch displacement against time",[
    "Choose Sketch and mark the starting position.","Draw rising and falling sections through the turning points.","Choose Compare to see the exact curve."
  ]),
  amSketchVelocity:setup("amSketchVelocity","Sketch the gradient of displacement",[
    "Find times of horizontal tangents on the displacement graph.","Choose Velocity and sketch its zeros and signs.","Compare the curve and check its gradient."
  ]),
  amSketchSpeed:setup("amSketchSpeed","Reflect a velocity graph",[
    "Inspect the velocity graph.","Sketch Speed by reflecting each negative part upwards.","Use Compare to check the corners and smooth contacts."
  ]),
  amSketchDistance:setup("amSketchDistance","Sketch a running distance",[
    "Start at zero distance.","Use the speed to predict steep and flat parts.","Compare your trace and check it never drops."
  ]),
  amSketchAcceleration:setup("amSketchAcceleration","Connect five motion graphs",[
    "Inspect the velocity gradient.","Sketch the corresponding acceleration graph.","Compare the curves at the same clock time."
  ])
};
export const isAmMotionGraphsModel=(key:string):key is AmMotionGraphsModel=>Object.hasOwn(amMotionGraphsLabs,key);
