import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type KinematicModel="kgTravel"|"kgPlot"|"kgSlope"|"kgHeight"|"kgSpeed"|"kgLink"|"kgStages";
export const journeys=[
  {name:"Harbour launch",times:[0,10,15,30,40,50],positions:[0,4,4,10,10,0]},
  {name:"Canal cycle",times:[0,12,20,30,40,60],positions:[0,3,3,8,6,0]},
  {name:"Regional train",times:[0,15,20,40,50,60],positions:[0,18,18,48,48,60]},
  {name:"Park shuttle",times:[0,8,14,22,28,40],positions:[0,2,5,5,2,0]},
  {name:"Drone flight",times:[0,10,20,35,45,60],positions:[0,60,60,120,90,0]}
];
export const approxMotion=(n:number)=>Number(n.toFixed(4));
export function travel(id:number){
  const {name,times,positions}=journeys[id-1],distances=[0];
  const legs=positions.slice(1).map((end,i)=>{
    const start=positions[i],duration=times[i+1]-times[i],delta=end-start;
    distances.push(distances[i]+Math.abs(delta));
    return {start,end,delta,duration,gradient:delta/duration,speed:Math.abs(delta)/duration*(id===5?1:60)};
  });
  const total=times[5],distance=distances[5];
  function read(time:number){
    const t=Math.min(total,Math.max(0,time)),i=times.findIndex((v,j)=>j>0&&v>=t)-1;
    const change=(t-times[i])*legs[i].gradient;
    return {t,position:positions[i]+change,distance:distances[i]+Math.abs(change)};
  }
  return {name,times,positions,distances,legs,total,distance,read};
}
export function ramp([u,v,time,minutes]:number[]){
  const duration=time*(minutes?60:1),a=(v-u)/duration,distance=(v+u)*duration/2;
  const at=(t:number)=>({speed:u+a*t,distance:u*t+a*t*t/2});
  return {duration,a,distance,at};
}
export function stages([top,up,steady,down]:number[]){
  const times=[0,up,up+steady,up+steady+down],speeds=[0,top,top,0],
    areas=[up*top/2,steady*top,down*top/2],distance=areas.reduce((s,t)=>s+t,0);
  return {times,speeds,areas,distance,average:distance/times[3],rise:top/up,fall:-top/down};
}
const route:Limit=["Journey",1,4,1],t:Limit=["Elapsed minutes",0,60,1],odo:Limit=["Distance travelled",0,1,1],
  rampFields:Limit[]=[["Start speed (m/s)",0,40,1],["End speed (m/s)",0,40,1],["Duration",1,120,1],["Use minutes",0,1,1]];
export const kinematicLabs:Record<KinematicModel,Activity>={
  kgTravel:{
    title:"Distance from base or distance travelled?",fields:[route,t,odo],
    guide:["Each trip follows a single straight route on one side of the base. Read the vertical label. A return reduces distance from base but adds to the distance travelled.",
      "Tap or drag the guide along the graph, or use the minutes slider. After the last point the reading stays at the finish. Switch to the total travelled.",
      "Which graph can slope down? What information would the total distance alone hide?"],
    result:([id,time])=>{const p=travel(id).read(time);return p.t+" min · from base "+approxMotion(p.position)+" km · travelled "+approxMotion(p.distance)+" km";}
  },
  kgPlot:{
    title:"Draw a journey from its table",fields:[route,["Point number",1,5,1],["Trial distance (km)",0,60,1],["Mark target",0,1,1]],
    guide:["Choose the point at the end of a stage. Its time stays fixed. The other points show the rest of the journey.",
      "Use the table to place the missing height. Tap or drag the point vertically or use the trial slider. Overlay the target to check.",
      "How can two points at different times have the same height?"],
    result:([id,i,h])=>{const r=travel(id);return r.times[i]+" min · "+h+" km · "+(r.positions[i]===h?"match":"check the height");}
  },
  kgSlope:{
    title:"Measure a straight stage",fields:[route,["Stage number",1,5,1],["Show rise and run",0,1,1]],
    guide:["The graph shows distance from base in kilometres against time in minutes. Use the endpoints of the selected stage.",
      "Compare the signed rise with the time interval. Speed is the magnitude of the gradient in km/min, multiplied by 60 for km/h.",
      "Which stages show equal speeds but opposite directions?"],
    result:([id,i])=>{const r=travel(id).legs[i-1];return "Gradient "+approxMotion(r.gradient)+" km/min · speed "+approxMotion(r.speed)+" km/h";}
  },
  kgHeight:{
    title:"Follow a vertical flight",fields:[["Elapsed seconds",0,60,1],["Total vertical distance",0,1,1]],
    guide:["The drone moves vertically above a fixed point. A level height graph means no vertical movement.",
      "Read a height as the drone descends. Compare it with the total vertical distance since take-off.",
      "When the drone reaches the ground, which reading returns to zero?"],
    result:([time])=>{const p=travel(5).read(time);return "Height "+p.position+" m · travelled "+p.distance+" m";}
  },
  kgSpeed:{
    title:"Area of a speed trapezium",fields:[...rampFields,["Split the area",0,1,1]],
    guide:["The speed varies linearly. Read acceleration from the gradient and distance from the area under the graph.",
      "Split the area into a rectangle at the lower speed and a triangle above it. If the horizontal unit is minutes, convert the duration to seconds first.",
      "If you swap starting and finishing speeds, what happens to the distance and to the acceleration?"],
    result:v=>{const r=ramp(v);return "Acceleration "+approxMotion(r.a)+" m/s² · distance "+r.distance+" m";}
  },
  kgLink:{
    title:"Link speed and distance graphs",fields:[...rampFields,["Progress (%)",0,100,1]],
    guide:["The upper graph shows speed in m/s. The shaded area up to the marker is the distance on the lower graph at the same time.",
      "Move through the journey with the progress slider. Look at the gradient of the lower curve when the speed is small, constant or increasing.",
      "Why does the distance still increase as a moving object slows down?"],
    result:v=>{const r=ramp(v),time=r.duration*v[4]/100,p=r.at(time);return approxMotion(time)+" s · "+approxMotion(p.speed)+" m/s · "+approxMotion(p.distance)+" m";}
  },
  kgStages:{
    title:"Accelerate, cruise and brake",fields:[["Top speed (m/s)",1,40,1],["Accelerate (s)",1,40,1],["Cruise (s)",1,120,1],["Brake (s)",1,40,1],["Show areas",0,1,1]],
    guide:["The speed rises uniformly from rest, stays constant and drops uniformly to zero. A stage distance equals its area on this graph.",
      "Change the cruise time without changing the slopes. Then keep the top speed but double the braking time.",
      "How do you find average speed using only the three areas and the total time?"],
    result:v=>{const r=stages(v);return r.distance+" m · "+r.times[3]+" s · average "+approxMotion(r.average)+" m/s";}
  }
};
export const isKinematicModel=(m:string):m is KinematicModel=>Object.hasOwn(kinematicLabs,m);
