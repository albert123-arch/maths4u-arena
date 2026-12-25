import type {Activity} from "./public-activities";
export const units9=[1000,500,100,50,10,5,1,.5,.1,.01,.001];
export const offsets9=[-51,-50,-49,0,49,50,51];
export const trim9=(x:number)=>Number(x.toFixed(6));
export function gauge9([n,unit,trial]:number[]){
  const u=units9[unit-1],offset=offsets9[trial-1],at=(k:number)=>trim9((100*n+k)*u/100);
  return {u,record:at(0),lower:at(-50),upper:at(50),observed:at(offset),accepted:offset>=-50&&offset<50,marks:offsets9.map(at)};
}
export function fieldLimits9([a,b,i,j]:number[]){
  const x=a+i/100,y=b+j/100;
  return {x,y,area:trim9(x*y),low:(a-.5)*(b-.5),high:(a+.5)*(b+.5),valid:i<50&&j<50};
}
export type Limits9Model="s9BatchGauge"|"s9FieldLimits";
export const limits9Labs:Record<Limits9Model,Activity>={
  s9BatchGauge:{
    title:"Quality control · test a batch",
    fields:[["Number of rounding units",1,9999,1],["Precision setting",1,units9.length,1],["Sample A to G",1,7,1],["Reveal decisions",0,1,1]],
    guide:["Each sample is measured exactly. The reading must match the specified record after rounding. Halfway values round up.",
      "Select one sample from the close-up table. Try the values just before and just after both boundaries.",
      "Predict which samples pass. Change precision and investigate why the same pattern of accepted letters survives."],
    result:v=>{const p=gauge9(v);return p.lower+" ≤ x < "+p.upper+" · "+p.observed+(p.accepted?" passes":" fails")}
  },
  s9FieldLimits:{
    title:"Move the boundary of a field",
    fields:[["Recorded length (m)",2,100,1],["Recorded width (m)",2,100,1],["Length offset (cm)",-50,50,1],["Width offset (cm)",-50,50,1],["Reveal limits",0,1,1]],
    guide:["Both sides are recorded to the nearest metre. Start at the dashed outline. Move one edge by a few centimetres.",
      "Move each edge to the lower boundary. Are those lengths allowed? Try the upper boundary as a limit.",
      "The sliders use centimetre steps for experiments. The actual lengths are continuous. Could there be a largest allowed area?"],
    result:v=>{const p=fieldLimits9(v);return p.low+" ≤ area < "+p.high+" m² · "+(p.valid?"valid lengths":"excluded lengths")}
  }
};
export const isLimits9Model=(m:string):m is Limits9Model=>Object.hasOwn(limits9Labs,m);
