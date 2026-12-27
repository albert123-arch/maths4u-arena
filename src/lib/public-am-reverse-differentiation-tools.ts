import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal,expression,polynomial,type Coefficients} from "./public-am-derived-function-tools";

export type AmReverseDifferentiationModel="amUndoFactor"|"amCurveFamily"|"amFitCurve"|"amTwoHeights"|"amTwice";
const powers=[[2,10],[3,-6],[1,-4],[4,12],[2,1],[3,9],[4,-6]];
const bases:Coefficients[]=[
  [0,1,-3,0],[2,0,0,0],[0,3,2,0],[0,-1,4,0],[1,0,-3,0],[0,0,4,0],[0,0,0,0],[-1,2,1,0]
];
// Family number, given input and required height.
const points=[[1,2,5],[3,-1,-2],[4,1,0],[5,-2,2],[8,2,6],[6,-1,1],[2,-1,5],[7,2,-5]];
// Cubic and quadratic coefficients, gradient input and target, height input and target.
const pairs=[[1,0,1,1,0,4],[0,2,-1,-1,1,-1],[-1,2,2,-3,-1,6],[0,-1,0,4,2,1],[0,0,1,-2,-2,3]];
const tex=(coeff:Coefficients)=>expression(coeff).replaceAll("³","^3").replaceAll("²","^2").replaceAll("−","-");
function term(coefficient:number,n:number){
  if(!n||!coefficient)return String(coefficient);
  return (coefficient===1?"":coefficient===-1?"-":String(coefficient))+"x"+(n===1?"":"^"+n);
}

export function undoTrial([k,i,view]:number[]){
  const [power,target]=powers[i-1],a=k/2,actual=a*power,match=actual===target;
  const report="Coefficient "+decimal(a)+" · derivative coefficient "+decimal(actual)+
    " · target "+decimal(target)+(match?" · match":" · adjust the coefficient");
  return {k,i,view,a,power,target,actual,match,solution:target/power,limit:12,
    question:"F'(x)="+term(target,power-1),attempt:"F(x)="+(a?term(a,power)+"+C":"C"),
    derivative:"F'(x)="+term(actual,power-1),report,count:powers.length};
}

export function recoverTrial(model:Exclude<AmReverseDifferentiationModel,"amUndoFactor">,v:number[]){
  const [k,i,j]=v,view=v[v.length-1];
  const fit=model==="amFitCurve",twice=model==="amTwice",delta=model==="amTwoHeights";
  const [family,u,height]=fit?points[i-1]:[i,0,0];
  const [p,q,t,rate,r,z]=twice?pairs[i-1]:[0,0,0,0,0,0];
  const base:Coefficients=twice?[p,q,0,0]:bases[family-1];
  const constant=fit?k:j,linear=twice?k:base[2];
  const coeff:Coefficients=[base[0],base[1],linear,constant];
  const {value,slope}=polynomial(coeff);
  const first:Coefficients=[0,3*base[0],2*base[1],linear],second:Coefficients=[0,0,6*p,2*q];
  const x=twice?r:fit?u:k/2,start=-1,finish=value(x),gradient=slope(twice?t:x);
  const want=twice?z:height,requiredSlope=twice?rate-polynomial(base).slope(t):linear;
  const requiredConstant=want-polynomial([base[0],base[1],requiredSlope,0]).value(x);
  const matched=finish===want&&(!twice||gradient===rate);
  const change=finish-value(start);
  const question=twice?"F''(x)="+tex(second):"F'(x)="+tex(first);
  const condition=twice?"F'("+t+")="+rate+",\\quad F("+r+")="+z:fit?"F("+u+")="+height:"";
  const attempt="F(x)="+tex(coeff);
  const report=twice?"Gradient "+decimal(gradient)+" · height "+decimal(finish)+(matched?" · both conditions met":" · adjust the constants"):
    fit?"Height "+decimal(finish)+" · target "+decimal(want)+(matched?" · point reached":" · shift by "+decimal(want-finish)):
    delta?"Start "+decimal(value(start))+" · end "+decimal(finish)+" · change "+decimal(change):
    "Height "+decimal(finish)+" · gradient "+decimal(gradient)+" · constant "+decimal(constant);
  const caption=twice?"A = "+decimal(linear)+" · B = "+decimal(constant):fit?"C = "+decimal(constant):
    delta?"From −1 to "+decimal(x):"x = "+decimal(x)+" · C = "+decimal(constant);
  const guide=twice?"Set the gradient with A first, then change B to reach the height. The rings show the two targets.":
    fit?"Slide the curve up or down until it passes through the ring. Watch the gradient graph.":
    delta?"Move the end point past the fixed input −1. Change the constant and compare the signed difference.":
    "Raise the constant while the input stays still. Compare the tangent and the lower graph.";
  const peak=(fn:(x:number)=>number)=>Math.ceil(Math.max(...Array.from({length:41},(_,i)=>Math.abs(fn((i-20)/10)))));
  const fixed=polynomial(base),top=peak(fixed.value)+(twice?16:fit?10:6);
  const bottom=Math.max(2,peak(fixed.slope)+(twice?5:0));
  const ticks:[number,string][]=[-2,-1,0,1,2].map(n=>[n,decimal(n)]);
  return {k,i,view,fit,twice,delta,x,t,rate,want,value,slope,linear,constant,requiredSlope,requiredConstant,matched,
    finish,gradient,start,change,question,condition,attempt,first:"F'(x)="+tex(first),report,caption,guide,
    top,bottom,frame:{left:-2,right:2,ticks},hi:twice?5:fit?10:4,count:twice?pairs.length:fit?points.length:bases.length};
}
const probe:Limit=["Half steps",-4,4,1],curve:Limit=["Family",1,bases.length,1],lift:Limit=["Constant",-6,6,1],view:Limit=["View",0,2,1];
export const amReverseDifferentiationLabs:Record<AmReverseDifferentiationModel,Activity>={
  amUndoFactor:{
    title:"Undo the derivative multiplier",fields:[["Half units",-12,12,1],["Target",1,powers.length,1],view],
    guide:["Read the desired gradient function.","Adjust the coefficient in the proposed family.",
      "Match the derivative coefficient to the target. Explain why C disappears."],
    result:v=>undoTrial(v).report
  },
  amCurveFamily:{
    title:"Lift a whole curve",fields:[probe,curve,lift,view],
    guide:["Move the input to choose a tangent.","Change the constant without moving the input.",
      "Read both heights and explain why the gradient graph stays fixed."],
    result:v=>recoverTrial("amCurveFamily",v).report
  },
  amFitCurve:{
    title:"Fit one known point",fields:[["Constant",-10,10,1],["Condition",1,points.length,1],view],
    guide:["Identify the required point.","Calculate the height with zero constant.",
      "Slide the curve until the ring and the point coincide. Check by substitution."],
    result:v=>recoverTrial("amFitCurve",v).report
  },
  amTwoHeights:{
    title:"Compare two heights",fields:[probe,curve,lift,view],
    guide:["Keep the start at −1 and move the end.","Subtract the starting value from the final value.",
      "Raise the curve and repeat. What changes and what stays the same?"],
    result:v=>recoverTrial("amTwoHeights",v).report
  },
  amTwice:{
    title:"Recover two constants",fields:[["Constant A",-5,5,1],["Conditions",1,pairs.length,1],["Constant B",-6,6,1],view],
    guide:["Integrate the second derivative once.","Set A using the given gradient in the lower panel.",
      "Integrate again and use B to reach the required point above."],
    result:v=>recoverTrial("amTwice",v).report
  }
};
export const isAmReverseDifferentiationModel=(key:string):key is AmReverseDifferentiationModel=>Object.hasOwn(amReverseDifferentiationLabs,key);
