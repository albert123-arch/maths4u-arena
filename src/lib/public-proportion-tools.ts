import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type ProportionModel="propSample"|"propPrice"|"propMix"|"propProduct"|"propLine";
export const propRound=(n:number)=>Number(n.toFixed(4));
export function sampleRates([rate,fee,a,b]:number[]){
  const y=(x:number)=>rate*x+fee;
  return {y,first:y(a),second:y(b),unit1:y(a)/a,unit2:y(b)/b,direct:fee===0};
}
export function packs([a,b,c,d]:number[]){
  return {first:b/a,second:d/c,best:b*c===d*a?"Equal value":b*c<d*a?"A costs less per item":"B costs less per item"};
}
export function recipe([portions,wanted,first,second]:number[]){
  return {factor:wanted/portions,amounts:[first*wanted/portions,second*wanted/portions]};
}
export function fixedWork([a,b,c]:number[]){
  const total=a*b;
  return {total,other:total/c};
}
const count=(label:string):Limit=>[label,1,60,1],cost=(label:string):Limit=>[label,1,3000,1],
  scale:Limit=["Output per input",0.25,12,0.25];
export const proportionLabs:Record<ProportionModel,Activity>={
  propSample:{
    title:"Test a fixed charge",fields:[scale,["Fixed charge",0,30,1],count("First input"),count("Second input")],
    guide:["The display adds a fixed amount to a charge per item. Check whether the output for zero items is zero.",
      "Pick different non-zero inputs and compare the cost per item. Remove the fixed charge to test a direct proportion.",
      "Why does a constant increase per extra item alone fail to establish direct proportion?"],
    result:v=>{const s=sampleRates(v);return "Per item "+propRound(s.unit1)+" and "+propRound(s.unit2)+" · "+(s.direct?"direct":"fixed charge");}
  },
  propPrice:{
    title:"Compare unit prices",fields:[count("Items A"),cost("Cents A"),count("Items B"),cost("Cents B")],
    guide:["Prices are entered in cents for whole packs of identical items. A shorter coloured bar indicates a lower cost per item.",
      "Compare the two quotients before rounding. Change one total price to find a tie. For a fixed order, also check how many whole packs are needed.",
      "Could the pack with the lower unit price cost more for the number of items you need?"],
    result:v=>{const r=packs(v);return propRound(r.first)+" and "+propRound(r.second)+" cents · "+r.best;}
  },
  propMix:{
    title:"Resize a recipe",fields:[count("Original servings"),count("Target servings"),cost("First mass (g)"),cost("Second mass (g)")],
    guide:["Both masses describe one original batch. Keep the amount of each ingredient per serving unchanged.",
      "Scale to one serving, then to the requested number. Compare the ratio of the two masses before and after.",
      "If the target is smaller than the original, where should the scale factor lie?"],
    result:v=>{const {factor,amounts}=recipe(v);return "Factor "+propRound(factor)+" · "+amounts.map(n=>propRound(n)+" g").join(" and ");}
  },
  propLine:{
    title:"Read a conversion line",fields:[scale,["Input",0,40,0.5],["Read from output",0,1,1],["Trace the reading",0,1,1]],
    guide:["The straight line through the origin represents a fixed output per input unit. The vertical scale adjusts when the rate changes.",
      "Tap a point, move the input slider or read backwards from the output axis. Trace the two perpendicular guides.",
      "What happens to the output when the input doubles?"],
    result:([k,x])=>x+" in · "+k*x+" out · rate "+k
  },
  propProduct:{
    title:"Keep the job fixed",fields:[count("First team"),["First duration",1,180,1],count("New team"),["Reveal duration",0,1,1]],
    guide:["The same job needs a fixed amount of work. Every worker has the same steady rate and the job can be shared without delays.",
      "Compare rectangles with equal area. Change the second width. The height is the time required. The same model works for a fixed distance or supply.",
      "What real restriction could stop a team twice as large from finishing in half the time?"],
    result:v=>{const r=fixedWork(v);return "Product "+r.total+" · new duration "+propRound(r.other);}
  }
};
export const isProportionModel=(m:string):m is ProportionModel=>Object.hasOwn(proportionLabs,m);
