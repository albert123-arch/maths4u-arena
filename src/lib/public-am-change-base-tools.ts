import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";
import type {Limit} from "./public-number-tools";

export type AmChangeBaseModel="amBaseRatio"|"amBasePowers"|"amLogChain"|"amSharedEquation";
export const scales=[Math.E,10,2,0.5];
export const scaleNames=["ln","lg","Base 2","Base ½"];
const logs=["\\ln","\\lg","\\log_2","\\log_{1/2}"];
export const show=(n:number)=>String(Number(n.toFixed(6))).replace("-","−");
const expTex=(b:number,n:number)=>n<0?"\\frac{1}{"+b**(-n)+"}":String(b**n);
const numberTex=(n:number)=>n===0.5?"\\frac12":n===0.25?"\\frac14":String(n);
const whole:Limit=["Shared base",2,5,1];

export function ratioData([a,x,i,places]:number[]){
  const c=scales[i],top=Math.log(x)/Math.log(c),bottom=Math.log(a)/Math.log(c);
  const earlyTop=Number(top.toFixed(places)),earlyBottom=Number(bottom.toFixed(places));
  const exact=a===1?null:top/bottom,early=earlyBottom===0?null:earlyTop/earlyBottom;
  const original="\\log_{"+numberTex(a)+"}"+numberTex(x);
  const tex=original+(exact===null?"":"=\\frac{"+logs[i]+" "+numberTex(x)+"}{"+logs[i]+" "+numberTex(a)+"}");
  const report=exact===null?"Base 1 is invalid. The denominator is zero.":
    scaleNames[i]+". Full inputs give "+show(exact)+". "+(early===null?"Rounding first gives a zero denominator.":"Rounding first gives "+show(early)+".");
  return {a,x,i,places,c,top,bottom,earlyTop,earlyBottom,exact,early,tex,report};
}

export function sharedPowers([b,first,second,swap]:number[]){
  const p=swap?second:first,q=swap?first:second;
  const tex="\\log_{"+expTex(b,p)+"}"+expTex(b,q);
  const ratio=p===0?null:value(q*Math.sign(p),Math.abs(p)).replace("-","−");
  const report=ratio===null?"Base 1 is invalid. The vertical direction has no finite slope.":
    "Rise "+show(q)+", run "+show(p)+". Exact logarithm "+ratio+".";
  return {b,p,q,ratio,tex,report};
}

export function chainData([a,b,c,reverse]:number[]){
  const first=a===1?null:Math.log(b)/Math.log(a);
  const middle=reverse?c:b,end=reverse?b:c;
  const second=middle===1?null:Math.log(end)/Math.log(middle);
  const product=first===null||second===null?null:first*second;
  const direct=a===1?null:Math.log(c)/Math.log(a);
  const tex="\\log_{"+numberTex(a)+"}"+numberTex(b)+"\\times\\log_{"+numberTex(middle)+"}"+numberTex(end);
  const report=product===null?"A factor has base 1. Check both logarithms before cancelling.":
    "Product ≈ "+show(product)+". Direct logarithm ≈ "+show(direct!)+". "+
    (reverse?"The second factor is reversed. Test another triple.":"The middle base cancels.");
  return {a,b,c,reverse,first,second,product,direct,tex,report};
}

export function sharedEquation([b,p,sub,target,w]:number[]){
  const sign=sub?-1:1;
  const coefficient=p===0?null:(p+sign)/p;
  const exponent=coefficient?target/coefficient:null;
  const all=coefficient===0&&target===0;
  const lhs=coefficient===null?null:coefficient*w;
  const solved=p!==0&&w*(p+sign)===target*p;
  const x=b**w,solution=exponent===null?null:b**exponent;
  const tex="\\log_{"+b+"}x"+(sub?"-":"+")+"\\log_{"+expTex(b,p)+"}x="+target;
  const report=coefficient===null?"Base 1 is invalid. Choose a non-zero power.":
    all?"All positive x work. The left side is always zero.":
    coefficient===0?"No solution. The left side is always zero.":
    "One solution. w ≈ "+show(exponent!)+", x ≈ "+show(solution!)+". "+(solved?"Trial matches.":"Trial misses.");
  return {b,p,sub,target,w,coefficient,exponent,all,lhs,solved,x,solution,tex,report};
}

export const amChangeBaseLabs:Record<AmChangeBaseModel,Activity>={
  amBaseRatio:{
    title:"Change the calculator base",
    fields:[["Original base a",0.25,10,0.25],["Argument x",0.25,100,0.25],["Calculator choice",0,3,1],["Early rounding places",1,4,1]],
    guide:["Predict which logarithm belongs on top of the fraction. Will changing both calculator keys change the answer?",
      "Switch between ln, lg and another base. Compare the quotient from full values with the one obtained by rounding the two inputs first.",
      "What happens to both signs when you use a base below 1? Why can early rounding be risky?"],
    result:v=>ratioData(v).report
  },
  amBasePowers:{
    title:"Read the ratio as a slope",
    fields:[whole,["First exponent",-4,4,1],["Second exponent",-4,4,1],["Swap powers",0,1,1]],
    guide:["The base and argument are powers of the same number. Which exponent is the horizontal run?",
      "Move the point (p, q). Swap the two powers, then try making one exponent negative or zero.",
      "Why does a vertical line signal an invalid logarithm? When is the swapped value a reciprocal?"],
    result:v=>sharedPowers(v).report
  },
  amLogChain:{
    title:"Connect two changes of base",
    fields:[["Base a",0.5,32,0.5],["Middle b",0.5,32,0.5],["End c",0.5,32,0.5],["Reverse second factor",0,1,1]],
    guide:["Compare the two-factor route with the direct route. Check which symbol appears as both an argument and the next base.",
      "Return to the first base, reverse the second factor or try a middle value of 1. Inspect both factors before multiplying.",
      "Which common logarithm cancels when you write both factors using ln? When would this cancellation involve division by zero?"],
    result:v=>chainData(v).report
  },
  amSharedEquation:{
    title:"Turn two logarithms into one variable",
    fields:[whole,["Second base power p",-3,3,1],["Subtract",0,1,1],["Target",-4,4,0.25],["Trial exponent w",-8,8,0.25]],
    guide:["Let w be the logarithm of x to the first base. Predict how the second term depends on w.",
      "Move the trial exponent to match the target height. Switch addition to subtraction. Try a reciprocal base.",
      "When do the lines cross once, coincide or stay parallel? Why must the final x always be positive?"],
    result:v=>sharedEquation(v).report
  }
};
export const isAmChangeBaseModel=(key:string):key is AmChangeBaseModel=>Object.hasOwn(amChangeBaseLabs,key);
