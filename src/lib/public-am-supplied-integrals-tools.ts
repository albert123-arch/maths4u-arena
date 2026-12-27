import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";
import {value} from "./public-fractions-tools";

export type AmSuppliedIntegralsModel="amGivenScale"|"amRadicalEnds"|"amProductRemainder"|"amProofCheck"|"amEvalGiven";
type Fn=(x:number)=>number;
const {cos,sin,exp,log,sqrt,abs,PI,tan}=Math;
export const givenRead=(x:number)=>decimal(Number(x.toFixed(5)));
const label=(s:string)=>s.replace("-","−");

type Multiple=[source:string,target:string,from:number,to:number,fn:Fn,body:Fn];
const multiples:Multiple[]=[
  ["(1+x^2)^3","x(1+x^2)^2",6,1,x=>(1+x*x)**3,x=>x*(1+x*x)**2],
  ["e^{x^2}","6xe^{x^2}",2,6,x=>exp(x*x),x=>x*exp(x*x)],
  ["\\cos(x^2)","4x\\sin(x^2)",-2,4,x=>cos(x*x),x=>x*sin(x*x)],
  ["\\ln(1+x^2)","x/(1+x^2)",2,1,x=>log(1+x*x),x=>x/(1+x*x)],
  ["\\sin(3x+1)","-2\\cos(3x+1)",3,-2,x=>sin(3*x+1),x=>cos(3*x+1)],
  ["(1-x^2)^4","4x(1-x^2)^3",-8,4,x=>(1-x*x)**4,x=>x*(1-x*x)**3]
];
const roots=[
  [9,1,1,0],[16,1,3,0],[25,-1,1,0],[9,-1,1,0],[1,1,1,-2],[25,-1,2,4]
];
// G' = target + extra. H is an antiderivative of the extra term.
type Product=[source:string,target:string,extra:string,rule:string,point:Fn,g:Fn,h:Fn,f:Fn];
const angle=(k:number)=>k*PI/8,quarter=(k:number)=>k/4;
const products:Product[]=[
  ["xe^x","xe^x","e^x","e^x",quarter,x=>x*exp(x),exp,x=>x*exp(x)],
  ["x\\sin x","x\\cos x","\\sin x","-\\cos x",angle,x=>x*sin(x),x=>-cos(x),x=>x*cos(x)],
  ["-x\\cos x","x\\sin x","-\\cos x","-\\sin x",angle,x=>-x*cos(x),x=>-sin(x),x=>x*sin(x)],
  ["x\\ln x","\\ln x","1","x",k=>exp(k/4),x=>x*log(x),x=>x,log],
  ["x^2e^x","x^2e^x","2xe^x","2(x-1)e^x",quarter,x=>x*x*exp(x),x=>2*(x-1)*exp(x),x=>x*x*exp(x)]
];
type Test=[target:string,guess:string,correct:string,trial:Fn,fn:Fn,actual:Fn,goal:Fn];
const checks:Test[]=[
  ["(1+x^2)^2","\\tfrac16(1+x^2)^3","x+\\tfrac23x^3+\\tfrac15x^5",x=>(1+x*x)**3/6,x=>x+2*x**3/3+x**5/5,x=>x*(1+x*x)**2,x=>(1+x*x)**2],
  ["2x\\cos(x^2)","\\tfrac12\\sin(x^2)","\\sin(x^2)",x=>sin(x*x)/2,x=>sin(x*x),x=>x*cos(x*x),x=>2*x*cos(x*x)],
  ["x/(1+x^2)","\\ln(1+x^2)","\\tfrac12\\ln(1+x^2)",x=>log(1+x*x),x=>log(1+x*x)/2,x=>2*x/(1+x*x),x=>x/(1+x*x)],
  ["xe^{-x^2}","\\tfrac12e^{-x^2}","-\\tfrac12e^{-x^2}",x=>exp(-x*x)/2,x=>-exp(-x*x)/2,x=>-x*exp(-x*x),x=>x*exp(-x*x)],
  ["2x\\cos(x^2)+1","\\sin(x^2)","\\sin(x^2)+x",x=>sin(x*x),x=>sin(x*x)+x,x=>2*x*cos(x*x),x=>2*x*cos(x*x)+1]
];

type Endpoint=[target:string,source:string,start:number,scale:"integer"|"angle"|"log",poles:number[],fn:Fn,rate:Fn];
const endpoints:Endpoint[]=[
  ["\\frac{2x}{x^2-1}","\\ln|x^2-1|",-2,"integer",[-1,1],x=>log(abs(x*x-1)),x=>2*x/(x*x-1)],
  ["\\frac{2x}{1+x^2}","\\ln(1+x^2)",0,"integer",[],x=>log(1+x*x),x=>2*x/(1+x*x)],
  ["2x\\cos(x^2)","\\sin(x^2)",4,"angle",[],x=>sin(x*x),x=>2*x*cos(x*x)],
  ["6x(1+x^2)^2","(1+x^2)^3",0,"integer",[],x=>(1+x*x)**3,x=>6*x*(1+x*x)**2],
  ["2xe^{x^2}","e^{x^2}",0,"log",[],x=>exp(x*x),x=>2*x*exp(x*x)],
  ["\\frac{1}{(x+1)^2}","-\\frac{1}{x+1}",0,"integer",[-1],x=>-1/(x+1),x=>1/(x+1)**2],
  ["2x\\sec^2(x^2)","\\tan(x^2)",0,"angle",[-4,4],x=>tan(x*x),x=>2*x/cos(x*x)**2],
  ["\\frac{4x}{(1+x^2)^2}","-\\frac2{1+x^2}",0,"integer",[],x=>-2/(1+x*x),x=>4*x/(1+x*x)**2]
];

export function givenScale([k,i,view]:number[]){
  const [source,target,from,to,fn,body]=multiples[i-1];
  const factor=value(k,abs(from)),actual=k*Math.sign(from),match=actual===to;
  const slope=(x:number)=>actual*body(x),goal=(x:number)=>to*body(x);
  const report="A = "+label(factor)+" · trial multiplier "+decimal(actual)+" · need "+decimal(to)+(match?" · match":" · adjust A");
  return {source,target,from,to,fn,body,k,i,view,factor,actual,slope,goal,match,report,count:multiples.length};
}
export function radicalTrial([k,i,view]:number[]){
  const [c,s,w,a]=roots[i-1],power=(x:number)=>c+s*x*x;
  const valid=(x:number)=>power(x)>0;
  const fn=(x:number)=>valid(x)?w/s*sqrt(power(x)):null;
  const slope=(x:number)=>valid(x)?w*x/sqrt(power(x)):null;
  const u=c+(s<0?"-":"+")+"x^2",root="\\sqrt{"+u+"}",goal=(w===1?"":w)+"x";
  const left=fn(a)!,right=fn(k),result=right===null?null:right-left;
  const report=result===null?power(k)===0?"Zero denominator at end":"Outside the real domain":
    "End "+givenRead(right!)+" · start "+givenRead(left)+" · integral "+givenRead(result);
  return {c,s,w,a,k,i,view,power,fn,slope,u,root,goal,left,right,result,report,count:roots.length};
}
export function productTrial([k,i,view]:number[]){
  const [source,target,extra,rule,point,g,h,f]=products[i-1];
  const a=point(0),b=point(k),whole=g(b)-g(a),remove=h(b)-h(a),result=whole-remove;
  const limit=Math.max(.01,abs(whole),abs(remove),abs(result));
  const report="Product change "+givenRead(whole)+" · subtract "+givenRead(remove)+" · integral "+givenRead(result);
  return {k,i,view,a,b,source,target,extra,rule,g,h,f,whole,remove,result,limit,report,count:products.length};
}
export function proofTrial([k,i,fix,view]:number[]){
  const [target,guess,correct,trial,fn,actual,goal]=checks[i-1],x=k/4;
  const slope=fix?goal:actual,agree=abs(slope(x)-goal(x))<1e-9;
  const report="Trial "+givenRead(slope(x))+" · target "+givenRead(goal(x))+
    (fix?" · identity verified":agree?" · match here only":" · mismatch");
  return {k,i,fix,view,x,target,source:fix?correct:guess,fn:fix?fn:trial,slope,goal,agree,report,count:checks.length};
}

export function suppliedBounds([k,i,c,view]:number[]){
  const [target,source,t,scale,poles,fn,rate]=endpoints[i-1];
  const point=(n:number)=>scale==="integer"?n:Math.sign(n)*sqrt(scale==="log"?log(abs(n)+1):abs(n)*PI/8);
  const tex=(n:number)=>{
    if(!n||scale==="integer")return String(n);
    const coeff=abs(n)===1?"":String(abs(n));
    return (n<0?"-":"")+"\\sqrt{"+(scale==="log"?"\\ln "+(abs(n)+1):coeff+"\\pi/8")+"}";
  };
  const a=point(t),b=point(k),blocked=poles.includes(k);
  const across=poles.some(h=>Math.min(k,t)<h&&h<Math.max(k,t));
  const start=fn(a)+c,end=blocked?null:fn(b)+c;
  const result=across||end===null?null:end-start;
  const report=blocked?"Excluded endpoint":across?"Interior break · subtraction invalid":
    "End "+givenRead(end!)+" · start "+givenRead(start)+" · integral "+givenRead(result!);
  return {k,i,c,view,t,a,b,source,target,scale,poles,fn,rate,blocked,across,start,end,result,report,count:endpoints.length,
    from:tex(t),to:tex(k)};
}

const view:Limit=["View",0,2,1],tick:Limit=["End tick",-4,4,1];
export const amSuppliedIntegralsLabs:Record<AmSuppliedIntegralsModel,Activity>={
  amGivenScale:{
    title:"Scale a supplied function",fields:[["Multiplier ticks",-6,6,1],["Function",1,multiples.length,1],view],
    guide:["Differentiate the given G.","Compare the derivative of AG with the target.","Drag A to align both traces."],result:v=>givenScale(v).report
  },
  amRadicalEnds:{
    title:"Recover a root difference",fields:[["End input",-4,4,1],["Root",1,roots.length,1],view],
    guide:["Find the derivative of the supplied root.","Compare the endpoint heights with the signed scale.",
      "Test a zero denominator before subtracting."],result:v=>radicalTrial(v).report
  },
  amProductRemainder:{
    title:"Remove the extra term",fields:[tick,["Product",1,products.length,1],view],
    guide:["Differentiate the supplied product.","Find the extra term and an integral of it.","Subtract its signed change from the product change."],
    result:v=>productTrial(v).report
  },
  amProofCheck:{
    title:"Test the entire identity",fields:[["Quarter steps",-4,4,1],["Trial",1,checks.length,1],["Use repair",0,1,1],view],
    guide:["Look for an input where the values agree.","Try a second input.","Switch to the repair and verify by differentiation."],
    result:v=>proofTrial(v).report
  },
  amEvalGiven:{
    title:"Use a verified function at the bounds",fields:[tick,["Function",1,endpoints.length,1],["Constant",-2,2,1],view],
    guide:["Verify the function and check all excluded inputs.","Read the two exact bounds above the graph.",
      "Move the constant and compare the difference."],result:v=>suppliedBounds(v).report
  }
};
export const isAmSuppliedIntegralsModel=(key:string):key is AmSuppliedIntegralsModel=>Object.hasOwn(amSuppliedIntegralsLabs,key);
