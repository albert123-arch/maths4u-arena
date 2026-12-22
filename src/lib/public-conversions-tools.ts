import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type ConversionsModel="cvTrace"|"cvExchange"|"cvHeat"|"cvBuild"|"cvTank";
export const scales=[
  {x:"miles",y:"km",dx:5,dy:8},
  {x:"hours",y:"minutes",dx:0.5,dy:30},
  {x:"kg",y:"grams",dx:0.1,dy:100}
];
const snap=(n:number)=>Number(n.toFixed(3));
export function trace([i,k]:number[]){
  const line=scales[i-1];
  return {...line,a:snap(k*line.dx/2),b:snap(k*line.dy/2)};
}
export function offers([a]:number[]){
  return {a,blue:a*1.25,gold:a*1.5};
}
export function thermometer([tick]:number[]){
  const c=5*tick;
  return {c,f:32+9*tick};
}
export function plotting([sx,sy,x,y]:number[]){
  const fits=10*sx>=20&&10*sy>=30;
  return {fits,visible:x<=10*sx&&y<=10*sy,correct:2*y===3*x,limit:Math.min(20,10*sx,20*sy/3)};
}
export function tank([d]:number[]){
  const valid=d>=2&&d<=10;
  return {valid,litres:valid?3*(d-2):null};
}
const flip=(name:string):Limit=>[name,0,1,1];
export const conversionsLabs:Record<ConversionsModel,Activity>={
  cvTrace:{
    title:"Follow the two scales",
    fields:[["Scale pair",1,3,1],["Half divisions",0,20,1],flip("Start on y"),flip("Show path")],
    guide:["Each grid has ten intervals on each axis. Five miles is taken as eight kilometres in this model.","Read the given value. Trace to the line and turn through a right angle. Reverse the journey from the other axis.","Does the same diagonal on two grids mean the same numerical rate?"],
    result:v=>{const p=trace(v);return p.a+" "+p.x+" ↔ "+p.b+" "+p.y;}
  },
  cvExchange:{
    title:"Two exchange counters",
    fields:[["Currency A",0,40,1],flip("Counter T"),flip("Compare")],
    guide:["Both counters have a fixed rate without fees. One grid step represents 4 A horizontally and 6 B vertically.","Compare the outputs for the same amount of A. Reverse the reading for a fixed target in B.","At what input is there no difference between the offers?"],
    result:v=>{const {a,blue,gold}=offers(v);return a+" A · S pays "+blue+" B · T pays "+gold+" B · difference "+(gold-blue)+" B";}
  },
  cvHeat:{
    title:"Move between temperature scales",
    fields:[["Steps of 5 °C",-4,16,1],flip("Start in °F"),flip("Show path")],
    guide:["The axes begin at −20 °C and −4 °F. The bold vertical and horizontal guides mark zero on the respective scales.","Slide through freezing point. Compare the change in °F over equal steps in °C.","Why would doubling the Celsius temperature fail to double its Fahrenheit reading?"],
    result:v=>{const {c,f}=thermometer(v);return c+" °C ↔ "+f+" °F";}
  },
  cvBuild:{
    title:"Choose a grid and place a point",
    fields:[["x step",1,5,1],["y step",1,6,1],["Length (m)",0,20,1],["Mass (kg)",0,30,1],flip("Show line")],
    guide:["A uniform cable has mass 6 kg per 4 m. Plot from 0 to 20 m on ten intervals in each direction.","Set each scale. Place a point using the length and mass controls. Draw your line with Pen, then check it against the model.","How can a point be correct but still fall outside your grid?"],
    result:v=>{const t=plotting(v);return (t.fits?"All data fit":"Grid too small")+" · "+(t.correct?"On the conversion line":"Off the conversion line")+(t.visible?"":" · point outside grid");}
  },
  cvTank:{
    title:"Respect a calibration range",
    fields:[["Gauge (cm)",0,12,1],flip("Extend rule")],
    guide:["A tank gauge reads 2 cm when empty and 10 cm at capacity. The calibration is linear.","Slide beyond either endpoint. Compare the solid segment with the dashed extension of the rule.","Which readings would require a different tank or a new calibration?"],
    result:v=>{const t=tank(v);return t.valid?v[0]+" cm ↔ "+t.litres+" L":"Outside the calibrated range";}
  }
};
export const isConversionsModel=(m:string):m is ConversionsModel=>Object.hasOwn(conversionsLabs,m);
