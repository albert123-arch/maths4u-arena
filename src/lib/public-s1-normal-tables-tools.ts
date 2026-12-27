import type {Activity} from "./public-activities";
import {normalCdf} from "./s1-normal-model";

export type S1NormalTablesModel="s1CdfCell"|"s1ReflectArea"|"s1ScaleArea"|"s1BandArea"|"s1TailPair";
const scales=[[48,5],[82,10],[120,4],[30,2],[65,8]];

export function tableEntry(z:number){
  return Math.round(normalCdf(z)*10000)/10000;
}
const four=(v:number)=>v.toFixed(4);

export function tableTrial(model:S1NormalTablesModel,values:number[]){
  const [a,b,c]=values,view=values.at(-1)!;
  const cell=model==="s1CdfCell",mirror=model==="s1ReflectArea",raw=model==="s1ScaleArea";
  const outside=model==="s1TailPair",band=model==="s1BandArea"||outside;
  const [mean,sd]=raw?scales[b-1]:[0,1];
  const right=mirror?(c===1||c===2):raw&&c===1;
  const magnitude=(10*a+b)/100;
  const z=cell||mirror?magnitude*(mirror&&(c===0||c===2)?-1:1):a/10;
  const x=Number((mean+z*sd).toFixed(2));
  const lo=Math.min(z,b/10),hi=Math.max(z,b/10);
  const boundaries=band?[lo,hi]:[z];
  const spans=band?(outside?[[-Infinity,lo],[hi,Infinity]]:[[lo,hi]]):right?[[z,Infinity]]:[[-Infinity,z]];
  const left=tableEntry(z),lower=tableEntry(lo),upper=tableEntry(hi);
  const area=band?(outside?lower+(1-upper):upper-lower):right?1-left:left;
  const event=band?(outside?"Z < "+lo+" or Z > "+hi:lo+" < Z < "+hi):(raw?"X":"Z")+(right?" > ":" < ")+(raw?x:z);
  const working=band?(outside?four(lower)+" + (1 − "+four(upper)+")":four(upper)+" − "+four(lower)):
    (right?"1 − ":"")+four(left);
  const report="P("+event+") ≈ "+four(area)+".";
  const hint={
    s1CdfCell:"The row gives units and tenths. Add the column heading to reach z. Each entry counts area from the far left.",
    s1ReflectArea:"Reflect the entire shaded region across zero. The inequality reverses and the area stays the same.",
    s1ScaleArea:"Find the signed distance from the mean, then divide by the standard deviation. The shading has the same probability on either scale.",
    s1BandArea:"Take the cumulative area at the larger boundary and subtract the area at the smaller one.",
    s1TailPair:"Add the separate tails. Doubling just one tail works only when both boundaries are equally far from zero."
  }[model];
  return {a,b,c,view,mean,sd,cell,mirror,raw,band,outside,right,z,x,boundaries,spans,area,working,event,report,hint};
}

function lab(model:S1NormalTablesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>tableTrial(model,v).report};
}
const address:Activity["fields"]=[["Row in tenths",0,24,1],["Column in hundredths",0,9,1]];
export const s1NormalTablesLabs:Record<S1NormalTablesModel,Activity>={
  s1CdfCell:lab("s1CdfCell","Find a table cell",address,[
    "Choose a row by dragging along the rail.","Change only the hundredths digit and inspect the nearby entries.","Explain why the figures increase more slowly out in the tail."
  ]),
  s1ReflectArea:lab("s1ReflectArea","Reflect a tail",[...address,["Region",0,3,1]],[
    "Decide whether the shaded area is above or below one half.","Reflect the shading, then switch sides at the same boundary.","Explain which action leaves the probability unchanged."
  ]),
  s1ScaleArea:lab("s1ScaleArea","Read two scales",[["z in tenths",-24,24,1],["Distribution",1,5,1],["Right tail",0,1,1]],[
    "Place the cut one standard deviation above the mean.","Change distribution while keeping the same z.","Explain why the measurement changes but the shaded area does not."
  ]),
  s1BandArea:lab("s1BandArea","Move two boundaries",[["First z in tenths",-20,20,1],["Second z in tenths",-20,20,1]],[
    "Predict the area as the boundaries approach.","Move one past the other and compare the two cumulative entries.","Explain why the area reaches zero but never becomes negative."
  ]),
  s1TailPair:lab("s1TailPair","Compare two tails",[["Left z in tenths",-24,0,1],["Right z in tenths",0,24,1]],[
    "Begin with equal tail areas.","Change just one limit.","Explain what happens to the total when both limits move away from zero."
  ])
};
export const isS1NormalTablesModel=(key:string):key is S1NormalTablesModel=>Object.hasOwn(s1NormalTablesLabs,key);
