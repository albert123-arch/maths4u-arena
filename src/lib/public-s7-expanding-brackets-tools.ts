import type {Activity} from "./public-activities";
import {combine,unitTerm} from "./public-simplifying-tools";

export type ExpandingBracketsModel="s7Boxes"|"s7Audit"|"s7Angles";
export function boxTerms([k,a,b]:number[]){
  return {left:unitTerm(k*a,"x"),right:unitTerm(k*b,""),total:combine([k*a,k*b],["x",""])};
}
export function compareExpansion([k,a,b,c,d,x]:number[]){
  const original=k*(a*x+b),proposed=c*x+d;
  return {original,proposed,match:original===proposed,equivalent:k*a===c&&k*b===d};
}
export function twinAngles([x,extra]:number[]){
  const base=x+extra,top=180-2*base,tangent=Math.tan(base*Math.PI/180);
  const half=Math.min(122,180/tangent);
  return {base,top,half,height:half*tangent};
}
export const expandingBracketsLabs:Record<ExpandingBracketsModel,Activity>={
  s7Boxes:{title:"Multiply across both columns",fields:[["Outside factor",-10,10,1],["Coefficient of x",-12,12,1],["Constant",-12,12,1],["Show products",0,2,1]],
    guide:["Predict the sign and size of the product in each column.","Uncover the first product. Explain which number must multiply the second term. Reveal both, then change the sign of the outside factor.","What happens if there is no written coefficient before x? Why are two products still needed?"],
    result:v=>"Expanded · "+boxTerms(v).total},
  s7Audit:{title:"Check a proposed expansion",fields:[["Outside factor",-9,9,1],["Inside x",-9,9,1],["Inside number",-12,12,1],["Proposed x",-81,81,1],["Proposed number",-108,108,1],["Trial x",-9,9,1]],
    guide:["Read the bracket and the proposed expansion. Predict whether they agree for every input.","Try x equal to zero and then one. Change the proposed constant or coefficient until both tests pass.","Why does one disagreement settle the question? Explain both products to justify the correct expansion."],
    result:v=>{
      const r=compareExpansion(v);
      return r.equivalent?"Both products match · equivalent":r.match?"Same here · different rules":"Different here · check both products";
    }},
  s7Angles:{title:"Two equal base angles",fields:[["Value of x",20,65,1],["Extra degrees",1,12,1],["Reveal top",0,1,1]],
    guide:["Each base angle is x plus the extra degrees. Predict the sum of the two equal angles.","Increase x by 1 and observe the top angle. Keep the total at 180°. Check the change by expanding the bracket.","Why does the top angle decrease by 2° for every extra degree added to both base angles?"],
    result:v=>{
      const {base,top}=twinAngles(v);
      return "Base pair "+2*base+"° · top "+top+"°";
    }}
};
export const isExpandingBracketsModel=(m:string):m is ExpandingBracketsModel=>Object.hasOwn(expandingBracketsLabs,m);
