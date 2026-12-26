import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";
import type {Limit} from "./public-number-tools";

export type AmLogLawModel="amIndexWalk"|"amLogCases"|"amCollectLogs"|"amCheckLogs";
const base:Limit=["Base",2,10,1],natural:Limit=["Use base e",0,1,1],difference:Limit=["Subtract logs",0,1,1];
const half=(n:number)=>Number.isInteger(n)?String(n):"\\frac{"+2*n+"}{2}";
const plus=(n:number)=>n===0?"":n<0?String(n):"+"+n;
const factor=(x:string,n:number)=>x+(n===1?"":"^{"+half(n)+"}");
const logName=(b:number,e:number)=>e?"\\ln":b===10?"\\lg":"\\log_{"+b+"}";
export const rounded=(n:number)=>String(Number(n.toFixed(5))).replace("-","−");

export function indexWalk([b,p,q,mode]:number[]){
  const result=mode===0?p+q:mode===1?p-q:p*q;
  const first=factor(String(b),p),second=factor(String(b),q);
  const expression=mode===0?first+"\\times "+second:mode===1?"\\frac{"+first+"}{"+second+"}":
    "\\left("+first+"\\right)^{"+half(q)+"}";
  const tex=expression+"="+factor(String(b),result);
  const report=(mode===0?"Add":mode===1?"Subtract":"Multiply")+" the exponents. Resulting exponent "+rounded(result)+".";
  return {b,p,q,mode,result,tex,report};
}

export function lawCases([b,e,u,v,sub]:number[]){
  const base=e?Math.E:b,log=(x:number)=>Math.log(x)/Math.log(base);
  const actual=log(u)+(sub?-1:1)*log(v);
  const joined=sub?u/v:u*v,shortcut=sub?u-v:u+v;
  const combined=log(joined),guess=shortcut>0?log(shortcut):null;
  const name=logName(b,e),sign=sub?"-":"+";
  const tex=name+" "+u+sign+name+" "+v;
  const correct=name+(sub?"\\left(\\frac{"+u+"}{"+v+"}\\right)":"("+u+"\\times "+v+")");
  const wrong=name+"("+u+sign+v+")";
  const report="Separate logs and the "+(sub?"quotient":"product")+" agree at "+rounded(actual)+
    " to at most 5 decimal places. "+(guess===null?"The proposed shortcut takes the log of a non-positive number.":
    joined===shortcut?"The shortcut also agrees for this pair. Try a different pair.":"The shortcut gives "+rounded(guess)+".");
  return {base,actual,combined,guess,joined,shortcut,tex,correct,wrong,report};
}

export function collectLogs([b,e,c,p,q]:number[]){
  const name=logName(b,e),base=e?"e":String(b);
  const parts=[c?String(c):""];
  for(const [weight,symbol] of [[p,"x"],[q,"y"]] as const){
    if(weight===0)continue;
    const sign=weight<0?"-":parts.join("")?"+":"";
    parts.push(sign+(Math.abs(weight)===1?"":half(Math.abs(weight)))+name+" "+symbol);
  }
  const terms=[{x:base,n:c},{x:"x",n:p},{x:"y",n:q}];
  const termsFor=(sign:number)=>terms.filter(t=>t.n*sign>0).map(t=>factor(t.x,Math.abs(t.n))).join("\\,")||"1";
  const top=termsFor(1),bottom=termsFor(-1);
  const argument=bottom==="1"?top:"\\frac{"+top+"}{"+bottom+"}";
  const tex=parts.join("")||"0",single=name+"\\left("+argument+"\\right)";
  const report="Powers of "+base+", x and y respectively are "+[c,p,q].map(rounded).join(", ")+". Negative powers give denominator factors.";
  return {terms,tex,single,top,bottom,report};
}

export function equationCheck([b,s,t,sub,n,x]:number[]){
  const u=x+s,v=x+t,valid=u>0&&v>0;
  const target=b**n;
  const combined=sub?(v===0?null:u/v):u*v;
  // The inputs are half-integers. Compare exact integer products even for negative exponents.
  const numerator=sub?2*u:4*u*v,denominator=sub?2*v:4;
  const matches=denominator!==0&&numerator*b**Math.max(0,-n)===denominator*b**Math.max(0,n);
  const targetText=value(b**Math.max(0,n),b**Math.max(0,-n));
  const name=logName(b,0),tex=name+"(x"+plus(s)+")"+(sub?"-":"+")+name+"(x"+plus(t)+")="+n;
  const answer=valid&&matches;
  const report="At x = "+rounded(x)+", the arguments are "+rounded(u)+" and "+rounded(v)+". "+
    (answer?"Both positive. The equation holds.":valid?"Both positive. The equation does not hold.":
    matches?"The combined test matches, but both original arguments are negative. Reject this input.":"At least one argument is not positive. Reject this input.");
  return {u,v,valid,combined,target,targetText,matches,answer,tex,report,h:Math.max(-s,-t),x,sub};
}

export const amLogLawLabs:Record<AmLogLawModel,Activity>={
  amIndexWalk:{
    title:"Build a law from powers",
    fields:[base,["First exponent p",-3,3,1],["Second number q",-3,3,0.5],["Operation",0,2,1]],
    guide:["Predict the exponent of the result for a product, quotient or power of a power.",
      "Compare p with the final exponent. Change the sign of q, then try a half step.",
      "Why does a product add exponents but raising a power to another power multiply them?"],
    result:v=>indexWalk(v).report
  },
  amLogCases:{
    title:"Look for a counterexample",
    fields:[base,natural,["First argument u",0.5,100,0.5],["Second argument v",0.5,100,0.5],difference],
    guide:["Do the logs combine by putting a plus or minus sign inside one log?",
      "Compare the three rows at several positive pairs. Try u = v = 2 and change just one argument.",
      "Why can one mismatch disprove a rule while one agreement cannot prove it?"],
    result:v=>lawCases(v).report
  },
  amCollectLogs:{
    title:"Build a single logarithm",
    fields:[base,natural,["Constant",-3,3,1],["Coefficient of log x",-3,3,0.5],["Coefficient of log y",-3,3,0.5]],
    guide:["Which factors will be above the fraction bar? Assume x and y are positive.",
      "Reverse the sign of a coefficient. Try zero and a half. Switch from a numerical base to e.",
      "Which power represents the constant? Why must a negative coefficient move its factor to the denominator?"],
    result:v=>collectLogs(v).report
  },
  amCheckLogs:{
    title:"Test the original equation",
    fields:[base,["First shift",-6,6,1],["Second shift",-6,6,1],difference,["Target exponent",-2,4,1],["Trial x",-9,12,0.5]],
    guide:["Predict where both logarithms are defined before combining them.",
      "Try a candidate below the boundary and another above it. Compare the combined argument with the target.",
      "Can an algebraic root match the target yet fail the original equation? Explain using the two arguments."],
    result:v=>equationCheck(v).report
  }
};
export const isAmLogLawModel=(key:string):key is AmLogLawModel=>Object.hasOwn(amLogLawLabs,key);
