import type {Curve} from "./public-fp1-rational";

export type Hyperbolic="sinh"|"cosh"|"tanh"|"sech"|"cosech"|"coth";
export const hyper:Record<Hyperbolic,Curve>={
  sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,
  sech:x=>1/Math.cosh(x),
  cosech:x=>x===0?null:1/Math.sinh(x),
  coth:x=>x===0?null:1/Math.tanh(x)
};
export const operator=(f:Hyperbolic)=>"\\operatorname{"+f+"}";
export function ratio(top:number,bottom:number){
  if(!bottom)return "Excluded";
  if(!Number.isSafeInteger(top)||!Number.isSafeInteger(bottom))throw new RangeError("Use integer terms");
  let a=Math.abs(top),b=Math.abs(bottom);
  while(b)[a,b]=[b,a%b];
  const n=top*Math.sign(bottom)/a,d=Math.abs(bottom)/a;
  return d===1?String(n):n+"/"+d;
}
// The slider walks along ... 1/3, 1/2, 1, 2, 3 ... without approximating a logarithm.
export function logStep(i:number){
  const p=1+Math.max(0,i),q=1+Math.max(0,-i);
  const sum=p*p+q*q,diff=p*p-q*q,twice=2*p*q;
  const exact:Record<Hyperbolic,string>={
    sinh:ratio(diff,twice),cosh:ratio(sum,twice),tanh:ratio(diff,sum),
    sech:ratio(twice,sum),cosech:ratio(twice,diff),coth:ratio(sum,diff)
  };
  return {p,q,z:ratio(p,q),x:Math.log(p/q),exact};
}

export type InversePair={
  kind:"inversePair";fn:Curve;input:number;output:number|null;bounds:number[];
};
export function inversePair(fn:Curve,input:number,bounds:number[]=[]):InversePair{
  return {kind:"inversePair",fn,input,output:fn(input),bounds};
}
export function inverseValue(f:Hyperbolic,x:number):number|null{
  switch(f){
    case "sinh":return Math.asinh(x);
    case "cosh":return x>=1?Math.acosh(x):null;
    case "tanh":return Math.abs(x)<1?Math.atanh(x):null;
    case "sech":return x>0&&x<=1?Math.acosh(1/x):null;
    case "cosech":return x!==0?Math.asinh(1/x):null;
    case "coth":return Math.abs(x)>1?Math.atanh(1/x):null;
  }
}
