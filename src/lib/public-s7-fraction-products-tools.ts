import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export function portions([a,b,c,d,k]:number[]){
  return {total:(a+b)*(c+d)*k,first:a*(c+d)*k,second:a*c*k};
}
export function joined([a,b,h,l,r]:number[]){
  return {cols:a+b,total:(a+b)*h,left:a*l,right:b*r,valid:l<=h&&r<=h};
}
export function productMark([a,b,c,d]:number[]){
  const valid=a<b&&c<d,p=a*c,q=b*d;
  return {valid,p,q,half:2*p===q?"equal to":2*p<q?"below":"above"};
}
export type FractionProductsModel="s7Portions"|"s7ProductMark"|"s7JoinAreas";
export const fractionProductsLabs:Record<FractionProductsModel,Activity>={
  s7Portions:{title:"Change the reference group",
    fields:[["Selected groups",1,10,1],["Other groups",1,10,1],["Parts taken next",1,10,1],["Parts left next",1,10,1],["Items per cell",1,12,1],["Show second share",0,1,1]],
    guide:["Count the vertical groups selected first. Multiply the number of cells by the items in each cell.","Take a fraction of just those groups. Vary the items per cell but keep both selections fixed.","How does the final count change? What fraction of the original group is selected each time?"],
    result:v=>{const {total,first,second}=portions(v);return "Start "+total+" · first "+first+" · next "+second+" · final share "+value(second,total);}},
  s7ProductMark:{title:"Bound the product",
    fields:[["A numerator",1,24,1],["A denominator",2,25,1],["B numerator",1,24,1],["B denominator",2,25,1],["Show product",0,1,1]],
    guide:["Use two positive proper fractions. Decide where the product lies compared with one half and both factors.","Reveal the product. Hold the first factor fixed while moving the other closer to one.","Why is the product smaller than both? What changes if the second factor equals one?"],
    result:v=>{const {valid,p,q,half}=productMark(v);return valid?value(p,q)+" · "+half+" one half":"Choose two positive proper fractions";}},
  s7JoinAreas:{title:"Join two shaded regions",
    fields:[["Columns on left",1,12,1],["Columns on right",1,12,1],["Total rows",2,12,1],["Rows shaded left",0,12,1],["Rows shaded right",0,12,1],["Show divider",0,1,1]],
    guide:["Read the widths of the left and right blocks as fractions of the full width. Give both blocks the same unit height.","Choose how many rows to shade in each block. Add the two areas. Make the heights equal and check again.","Why can these products be added without counting any area twice?"],
    result:v=>{const {valid,left,right,total}=joined(v);return valid?left+" + "+right+" of "+total+" cells · "+value(left+right,total):"Use no more than the total rows";}}
};
export const isFractionProductsModel=(m:string):m is FractionProductsModel=>Object.hasOwn(fractionProductsLabs,m);
