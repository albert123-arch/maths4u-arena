import type {Activity} from "./public-activities";
import {combine,unitTerm} from "./public-simplifying-tools";

export function productCells9([a,b,c,d,x]:number[]){
  const cells=[a*c,b*c,a*d,b*d],coeff=[a*c,b*c+a*d,b*d];
  const formula="("+combine([a,b],["x",""])+")("+combine([c,d],["x",""])+")";
  const answer=combine(coeff,["x²","x",""]),total=(a*x+b)*(c*x+d);
  return {cells,coeff,formula,answer,total,labels:cells.map((n,i)=>unitTerm(n,["x²","x","x",""][i])),report:answer+" · at x = "+x+" the value is "+total};
}
const shapes=["Rectangle","Parallelogram","Triangle","Trapezium","Corner removed"];
export function splitShape9([kind,a,b,x]:number[]){
  const w=x+a,h=x+b,cut=kind===5?(x+2)*(x+1):0;
  const shape=shapes[kind-1],area=w*h-cut;
  const description=kind===4?"Parallel sides "+(w-2)+" and "+(w+2):"Base "+(kind===3?2*w:w);
  const formula=kind===5?combine([a+b-3,a*b-2],["x",""]):combine([1,a+b,a*b],["x²","x",""]);
  return {w,h,cut,shape,area,formula,description,report:formula+" · area "+area+" cm²"};
}
export type ExpandAreas9Model="s9ProductCells"|"s9SplitShape";
export const expandAreas9Labs:Record<ExpandAreas9Model,Activity>={
  s9ProductCells:{
    title:"Four products, three terms",
    fields:[["First x coefficient",1,8,1],["First constant",-15,15,1],["Second x coefficient",1,8,1],["Second constant",-15,15,1],["Test x",1,12,1],["Products shown",0,4,1],["Collect like terms",0,1,1]],
    guide:["For positive constants read the diagram as a rectangle split into four areas. Change x and compare the proportions.",
      "For negative terms use a signed multiplication grid. Each row term multiplies every column term.",
      "Collect the two x terms. Exchange the brackets on paper and explain why the answer agrees."],
    result:v=>productCells9(v).report
  },
  s9SplitShape:{
    title:"Base, perpendicular height and missing corner",
    fields:[["Outline",1,5,1],["Width added to x",3,10,1],["Height added to x",3,10,1],["Length x",1,12,1],["Show construction",0,1,1],["Reveal area",0,1,1]],
    guide:["Set a length for x and choose an outline. All lengths are in centimetres. Predict the area using the appropriate formula.",
      "Show the construction. Compare the base and the perpendicular height. For the last shape subtract the rectangle at the top right.",
      "Test the expression for another x. Explain why a numerical check is useful and why it cannot alone prove an identity."],
    result:v=>splitShape9(v).report
  }
};
export const isExpandAreas9Model=(m:string):m is ExpandAreas9Model=>Object.hasOwn(expandAreas9Labs,m);
