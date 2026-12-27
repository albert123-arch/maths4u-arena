import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {rationalPower} from "./public-am-power-derivatives-tools";
import {value} from "./public-fractions-tools";
import {decimal} from "./public-am-derived-function-tools";

export type AmIntegratingPowersModel="amRaiseIndex"|"amSplitIntegral"|"amNegativeIntegral"|"amRadicalIntegral"|"amSimplifyIntegral";
type Term=[coefficient:number,numerator:number,denominator?:number];
type Example={terms:Term[];original?:string;excludeZero?:boolean};
const sums:Example[]=[
  {terms:[[8,3],[-6,1],[5,0]]},{terms:[[3,2],[2,1],[-4,0]]},
  {terms:[[-9,2],[5,1],[-7,0]]},{terms:[[6,5],[-4,3],[1,1]]},
  {terms:[[5,4],[-2,1],[3,0]]},{terms:[[4,3],[6,2],[-8,1]]}
];
const negative:Example[]=[
  {terms:[[6,-2]]},{terms:[[-8,-3]]},{terms:[[5,-4]]},{terms:[[-3,-5]]},
  {terms:[[4,-2],[6,-3]]},{terms:[[2,1],[-6,-2]]}
];
const roots:Example[]=[
  {terms:[[1,1,2]]},{terms:[[3,-1,2]]},{terms:[[5,3,2]]},{terms:[[4,-3,2]]},
  {terms:[[8,1,3]]},{terms:[[-2,-2,3]]},{terms:[[3,1,2],[-1,-1,2]]}
];
const rewrite:Example[]=[
  {original:"\\frac{6x^4-4x^2}{x^2}",terms:[[6,2],[-4,0]],excludeZero:true},
  {original:"x(3x-2)",terms:[[3,2],[-2,1]]},
  {original:"\\frac{x^2+3}{x^2}",terms:[[1,0],[3,-2]]},
  {original:"(x+2)^2",terms:[[1,2],[4,1],[4,0]]},
  {original:"\\frac{4x^2-2}{\\sqrt{x}}",terms:[[4,3,2],[-2,-1,2]]},
  {original:"\\frac{9x^3-6}{x^3}",terms:[[9,0],[-6,-3]]}
];
const tex=(s:string)=>s.replace(/^(-?)(\d+)\/(\d+)$/,"$1\\frac{$2}{$3}");
function monomial(a:string,n:string){
  if(n==="0"||a==="0")return tex(a);
  const multiplier=a==="1"?"":a==="-1"?"-":tex(a);
  return multiplier+"x"+(n==="1"?"":"^{"+tex(n)+"}");
}
export function integralTerm([a,p,q=1]:Term){
  const input=monomial(String(a),value(p,q)),index=value(p+q,q);
  const factor=p+q===0?null:value(a*q*Math.sign(p+q),Math.abs(p+q));
  const result=factor===null?null:monomial(factor,index);
  return {input,index,factor,result};
}
const join=(terms:string[])=>terms.join("+").replaceAll("+-","-");
export function indexTrial([k,a,view]:number[]){
  const d=integralTerm([a,k]),log=k===-1&&a!==0;
  const factor=a===0?"0":d.factor;
  const report=log?"New exponent 0 · division by zero · use a logarithm":
    a===0?"Zero integrand · any constant":"New exponent "+decimal(k+1)+" · coefficient "+factor!.replace("-","−");
  const rule=log?(a===1?"":a===-1?"-":String(a))+"\\ln|x|":d.result;
  const formula=a===0?"C":rule+"+C";
  return {k,a,view,log,factor,report,formula,target:d.input};
}
const show=(v:number)=>decimal(Number(v.toFixed(5)));
export function sumTrial(model:Exclude<AmIntegratingPowersModel,"amRaiseIndex">,[k,i,c,view]:number[]){
  const split=model==="amSplitIntegral",radical=model==="amRadicalIntegral",simple=model==="amSimplifyIntegral";
  const list=split?sums:radical?roots:simple?rewrite:negative;
  const {terms,original,excludeZero}=list[i-1];
  const pieces=terms.map(integralTerm),input=join(pieces.map(t=>t.input)),primitive=join(pieces.map(t=>t.result!));
  const positive=terms.some(([, ,q=1])=>q%2===0);
  const gap=Boolean(excludeZero)||terms.some(([,p])=>p<0);
  const allowed=(x:number)=>(!positive||x>=0)&&(!gap||x!==0);
  const part=([a,p,q=1]:Term,x:number)=>a*q/(p+q)*rationalPower(x,p+q,q)!;
  const fn=(x:number)=>allowed(x)?terms.reduce((s,t)=>s+part(t,x),c):null;
  const slope=(x:number)=>allowed(x)?terms.reduce((s,[a,p,q=1])=>s+a*rationalPower(x,p,q)!,0):null;
  const x=radical?k:k/2,finish=fn(x),gradient=slope(x);
  const hole=excludeZero?{
    height:terms.reduce((s,t)=>s+part(t,0),c),
    gradient:terms.reduce((s,[a,p])=>s+(p===0?a:0),0)
  }:null;
  const parts=allowed(x)?terms.map(t=>part(t,x)):[];
  const note=positive&&x<0?"Outside the real domain":gap&&x===0?"Input 0 is excluded":
    positive&&x===0?"Endpoint · use the rule for positive inputs":"";
  const report=finish===null?note:"F = "+show(finish)+" · integrand "+show(gradient!)+" · C = "+decimal(c)+(note?" · "+note:"");
  const guide=split?"Compare the contributions to F from each term, then raise C. Check which bar changes.":
    radical?"Test a negative input and zero. Compare the domains of even and odd roots.":
    simple?"Simplify first. Try zero and keep the domain of the original expression.":
    "Move across zero. The dashed line separates two intervals. The constant can be chosen independently on each side.";
  const bound=radical?4:2;
  const at=(n:number)=>n*bound/4;
  const scale=(f:typeof fn)=>Math.max(1,Math.ceil(Math.max(...Array.from({length:9},(_,j)=>Math.abs(f(at(j-4))??0)))));
  const ticks:[number,string][]=[-bound,-bound/2,0,bound/2,bound].map(n=>[n,decimal(n)]);
  return {k,i,c,view,split,simple,hole,parts,pieces,positive,gap,allowed,fn,slope,x,finish,gradient,input,primitive,target:original??input,
    guide,report,note,top:scale(fn),bottom:scale(slope),count:list.length,
    frame:{left:-bound,right:bound,x,ticks,gaps:gap?[0]:[]}};
}

const view:Limit=["View",0,2,1];
function fields(examples:Example[],label="Half steps"):Limit[]{
  return [[label,-4,4,1],["Expression",1,examples.length,1],["Constant",-5,5,1],view];
}
export const amIntegratingPowersLabs:Record<AmIntegratingPowersModel,Activity>={
  amRaiseIndex:{
    title:"Move the exponent by one",fields:[["Exponent",-4,6,1],["Coefficient",-10,10,1],view],
    guide:["Choose a non-zero coefficient.","Increase the exponent by one, then divide by that new exponent.",
      "Set the original exponent to −1 and explain why the usual division fails."],
    result:v=>indexTrial(v).report
  },
  amSplitIntegral:{
    title:"Combine the separate contributions",fields:fields(sums),
    guide:["Change the input for all terms at once.","Add their signed contributions, including C.",
      "Raise the constant by one. Compare the new value with the old."],
    result:v=>sumTrial("amSplitIntegral",v).report
  },
  amNegativeIntegral:{
    title:"Test a negative exponent",fields:fields(negative),
    guide:["Compare positive and negative inputs.","Inspect the slope at the marked position.",
      "Test zero and explain the break in the graph."],
    result:v=>sumTrial("amNegativeIntegral",v).report
  },
  amRadicalIntegral:{
    title:"Investigate a fractional exponent",fields:fields(roots,"Input"),
    guide:["Rewrite each radical as a power.","Compare the integrated curve and the given gradient.",
      "Change from a square root to a cube root. Check which inputs become available."],
    result:v=>sumTrial("amRadicalIntegral",v).report
  },
  amSimplifyIntegral:{
    title:"Keep the original restrictions",fields:fields(rewrite),
    guide:["Expand or divide before integrating.","Use Explain to check the separate powers.",
      "Test the original domain after cancellation. Check the gradient on an allowed interval."],
    result:v=>sumTrial("amSimplifyIntegral",v).report
  }
};
export const isAmIntegratingPowersModel=(key:string):key is AmIntegratingPowersModel=>Object.hasOwn(amIntegratingPowersLabs,key);
