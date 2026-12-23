import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export const rowLength=([count,end,goal,x]:number[])=>{
  const total=count*x+end;
  return {total,unit:310/Math.max(goal,total),gap:goal-total,rule:count+"x"+(end?" + "+end:"")};
};
export function equalTriangle([base,leg,goal]:number[]){
  const height=Math.sqrt(Math.max(0,leg**2-(base/2)**2)),scale=Math.min(228/base,158/Math.max(1,height));
  return {half:base/2*scale,height:height*scale,valid:base<2*leg,perimeter:base+2*leg,required:(goal-base)/2};
}
export function nineEquations(goal:number){
  return [2,3,5].flatMap(a=>[1,4,7].map(b=>({
    a,b,whole:(goal-b)%a===0,answer:value(goal-b,a),rule:a+"x + "+b+" = "+goal
  })));
}
export type EquationStoriesModel="s7Blocks"|"s7Fence"|"s7EquationPairs";
export const equationStoriesLabs:Record<EquationStoriesModel,Activity>={
  s7Blocks:{title:"Fit the row to the ruler",
    fields:[["Equal blocks",1,8,1],["End piece (cm)",0,24,1],["Target (cm)",1,99,1],["Try x (cm)",1,30,1]],
    guide:["Each blue block has length x. The end piece has a known length. Predict the total before measuring.","Change the trial length by 1 cm. Compare the change in the total with the number of equal blocks. Try fitting a target exactly.","When could the target require a fraction of a centimetre, or even be too short for the end piece?"],
    result:v=>{
      const {total,gap}=rowLength(v);
      return total+" cm · "+(gap===0?"exact fit":Math.abs(gap)+" cm "+(gap>0?"short":"too long"));
    }},
  s7Fence:{title:"Two equal sides and a base",
    fields:[["Base (m)",1,24,1],["Try equal side (m)",1,24,1],["Target perimeter (m)",3,72,1]],
    guide:["Describe the perimeter as two copies of one length plus a base.","Adjust the two identical sides together. Find a fit. Now increase the base by 2 m and restore the same perimeter.","How must the equal sides change? What happens if the two short lengths together cannot reach beyond the base?"],
    result:v=>{
      const t=equalTriangle(v);
      return !t.valid?"Cannot form a triangle":t.perimeter+" m · "+(v[2]===t.perimeter?"matches target":"try another length");
    }},
  s7EquationPairs:{title:"Make nine equations",
    fields:[["Target",8,36,1],["Card pair",1,9,1],["Show solutions",0,1,1]],
    guide:["Pick a multiplier on the left and an addition along the top. Predict which pairs give whole numbers.","Select each pair in turn. Subtract the top number from the target. Test divisibility by the multiplier. Reveal the table to check.","How can two different equations give the same solution? Change the target and search for another example."],
    result:([goal,i])=>{
      const cells=nineEquations(goal);
      return "Pair "+i+" gives x = "+cells[i-1].answer+" · "+cells.filter(c=>c.whole).length+" whole-number solutions counting repeats";
    }}
};
export const isEquationStoriesModel=(m:string):m is EquationStoriesModel=>Object.hasOwn(equationStoriesLabs,m);
