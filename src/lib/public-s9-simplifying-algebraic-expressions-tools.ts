import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export function parts9([a,p,q,b,u,v,divide]:number[]){
  if(divide&&!b)return {report:"Cannot divide by zero",terms:[]};
  const coefficient=divide?value(a*Math.sign(b),Math.abs(b)):String(a*b);
  const x=divide?p-u:p+u,y=divide?q-v:q+v;
  const terms=[[p,u,x],[q,v,y]];
  const report=coefficient==="0"?"Value 0 for non-zero inputs":"Coefficient "+coefficient+" · x index "+x+" · y index "+y;
  return {report,terms};
}
export function sideValues9([a,p,b,q,x]:number[]){
  const left=a*x**p,right=b*x**q;
  return {left,right,report:"A = "+left+" · B = "+right+" · gap "+Math.abs(left-right)};
}
export function monoShape9([k,x,y]:number[]){
  const [base,top,h]=[[3*x*x,3*x*x,2*x*y],[4*x*y,4*x*y,3*y*y],[6*x*x*y,0,5*x*y],[7*x*x,3*x*x,2*x*y]][k-1];
  const area=(base+top)*h/2;
  const name=["Rectangle","Parallelogram","Triangle","Trapezium"][k-1];
  const formula=["3x² by 2xy","base 4xy · height 3y²","base 6x²y · height 5xy","parallel sides 7x² and 3x² · height 2xy"][k-1];
  return {name,formula,base,top,h,area,report:"Area "+area+" cm²"};
}
export type Monomials9Model="s9IndexBoard"|"s9CompareSides"|"s9ShapeTerms";
export const monomials9Labs:Record<Monomials9Model,Activity>={
  s9IndexBoard:{
    title:"Keep the numbers and letters separate",
    fields:[["First coefficient",-36,36,1],["First x index",0,6,1],["First y index",0,6,1],["Second coefficient",-18,18,1],["Second x index",0,6,1],["Second y index",0,6,1],["Divide",0,1,1],["Show result",0,1,1]],
    guide:["Take x and y to be non-zero. Multiply or divide the coefficients in the first row.",
      "Read each letter separately. For multiplication add its indices. For division subtract the second index from the first.",
      "Try equal indices. What happens to that letter? A negative index gives a reciprocal."],
    result:v=>parts9(v).report
  },
  s9CompareSides:{
    title:"Compare lengths at the same x",
    fields:[["Coefficient A",1,20,1],["Index A",1,4,1],["Coefficient B",1,20,1],["Index B",1,4,1],["Value of x",1,10,1],["Reveal values",0,1,1]],
    guide:["Predict the larger length when x = 1, then increase x.",
      "Read the bars against each other. They share a scale that adjusts to the larger length.",
      "Find an x where the lengths match, if there is one. Use the algebra to justify when the order reverses."],
    result:v=>sideValues9(v).report
  },
  s9ShapeTerms:{
    title:"From side formulae to area",
    fields:[["Outline",1,4,1],["Length x",1,6,1],["Length y",1,6,1],["Show height",0,1,1],["Measure area",0,1,1]],
    guide:["Read the algebraic dimensions in centimetres. Choose the correct area formula.",
      "Find the perpendicular height. Test the area with the current x and y, then double just one variable.",
      "Explain the change by looking at the power of each variable in your expression."],
    result:v=>monoShape9(v).report
  }
};
export const isMonomials9Model=(m:string):m is Monomials9Model=>Object.hasOwn(monomials9Labs,m);
