import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {crossings,meet,polyText} from "./public-completing-tools";

export type LevelsModel="lvRead"|"lvEstimate";
export function horizontal([b,c,up,level]:number[]){
  const a=up?1:-1,h=-b/(2*a),at=(x:number)=>(a*x+b)*x+c,k=at(h),d=a*(level-k);
  return {a,h,k,d,at,formula:polyText([a,b,c]),roots:crossings(h,d)};
}
export function estimate(v:number[]){
  const {at}=horizontal(v),centre=Math.round(v[4]*20);
  return [-1,0,1].map(offset=>{
    const x=(centre+offset)/20;
    return {x,height:Number(at(x).toFixed(4)),gap:Number((at(x)-v[3]).toFixed(4))};
  });
}
const common:Limit[]=[["Coefficient of x",-8,8,1],["Constant",-12,12,1],["Opens upwards",0,1,1],["Level y",-28,28,0.25]];
const show:Limit=["Mark solutions",0,1,1];
const result=(v:number[])=>{const {h,d}=horizontal(v);return meet(h,d);};
export const levelsLabs:Record<LevelsModel,Activity>={
  lvRead:{
    title:"Sweep a horizontal line",fields:[...common,show],
    guide:["The solid graph shows the rule. The dashed line is the required height. Read the x-values where they meet.","Move the line through the turn. Predict the number of solutions first and mark them to check. Values use up to three decimal places.","Why does a horizontal line through the turn give only one distinct answer?"],
    result
  },
  lvEstimate:{
    title:"Test a graphical estimate",fields:[...common,["Estimate x",-12,12,0.1],show],
    guide:["Estimate one crossing to a tenth. The short vertical strip marks the half-step limits around your estimate.","Compare the signed differences at the edges of the strip. A change of sign places a crossing between them. Move by a tenth to test each neighbouring strip.","Why might a curve touch a line without a change of sign?"],
    result
  }
};
export const isLevelsModel=(model:string):model is LevelsModel=>Object.hasOwn(levelsLabs,model);
