import type {Activity} from "./public-activities";
import {ratio} from "./public-fp2-hyperbolic";
import {display,sketch,type Point} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2HyperbolicEquationsModel="fp2EqPositive"|"fp2EqBalance"|"fp2EqEven"|"fp2EqBound"|"fp2EqReciprocal";
const unique=(xs:number[])=>[...new Set(xs)].sort((a,b)=>a-b);
const roots=(a:number)=>a<1?[]:a===1?[0]:[-Math.acosh(a),Math.acosh(a)];
function levels(i:number,count:(k:number)=>number,reason:(k:number)=>string){
  return valuesTable("Count distinct real inputs",["Setting","Reason","Count"],[i-1,i,i+1].map(k=>[String(k),reason(k),String(count(k))]));
}
export function equationsTrial(model:FP2HyperbolicEquationsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2EqPositive"){
    const poly=(x:number)=>(x-2)*(x-i);
    const admissible=(k:number)=>unique([2,k]).filter(x=>x>0);
    const points:Point[]=unique([2,i]).filter(u=>j||u>0).map(x=>[x,0]);
    return {title:"The horizontal axis is exp(t)",formula:"(x-2)(x-k)=0,\\quad x=e^t",
      guide:"One root is fixed at two. Move k. The restricted view removes all non-positive values of x. Show the whole polynomial to see what the algebra alone would keep.",
      hint:"A zero root would require an exponential to vanish. A negative root is also impossible. A repeated positive root gives just one logarithm.",
      bridge:"x>0,\\qquad t=\\ln x",
      panel:sketch(x=>j||x>0?poly(x):null,{points,holes:j?[]:[[0,poly(0)]],yStep:2}),
      caption:"k = "+i+" gives "+points.length+" marked",
      report:"Allowed x: "+admissible(i).join(", ")+". Solutions: "+admissible(i).length+".",
      table:levels(i,k=>admissible(k).length,k=>k<=0?"Reject k":k===2?"Repeated":"Both")};
  }
  if(model==="fp2EqBalance"){
    const a=j?4:2,fn=(x:number)=>Math.exp(x)+a*Math.exp(-x);
    const D=(k:number)=>k*k-4*a,d=D(i);
    const xs=d<0?[]:unique([(i-Math.sqrt(d))/2,(i+Math.sqrt(d))/2]);
    return {title:"Can the level be reached?",formula:j?"5\\cosh x-3\\sinh x=k":"3\\cosh x-\\sinh x=k",
      guide:"The solid curve is the left side. The horizontal line has height k. Increase the reciprocal weight and look for a tangent level. Compare the count with the discriminant.",
      hint:"Write the left side as z plus a constant divided by z, with z = exp(x). Both the sum and product of the roots are positive at the displayed levels.",
      bridge:"z^2-kz+"+a+"=0",
      panel:sketch(fn,{xStep:.5,yStep:2,knots:[Math.log(a)/2],compare:()=>i,points:xs.map(z=>[Math.log(z),i])}),
      caption:"Discriminant "+d,report:"Discriminant "+d+". Solutions: "+xs.length+".",
      table:levels(i,k=>D(k)<0?0:D(k)===0?1:2,k=>"D = "+D(k))};
  }
  if(model==="fp2EqEven"){
    const a=j?1:2;
    const list=(k:number)=>unique([...roots(a),...roots(k/2)]);
    return {title:"How many x for one root?",formula:"(\\cosh x-"+a+")(\\cosh x-k/2)=0",
      guide:"The horizontal axis now shows the original x. Move k in the second factor. A level above one contributes two inputs, but coincident factors give no extra inputs.",
      hint:"Do not count algebraic multiplicities as new solutions. The lowest possible cosh is one, attained at zero only.",
      bridge:"u=\\cosh x\\ge1",
      panel:sketch(x=>(Math.cosh(x)-a)*(Math.cosh(x)-i/2),{xStep:.5,yStep:.5,points:list(i).map(x=>[x,0])}),
      caption:"Second root "+ratio(i,2),report:"Fixed root "+a+". Solutions: "+list(i).length+".",
      table:levels(i,k=>list(k).length,k=>k/2===a?"Repeated":k<2?"Below one":k===2?"At one":"Two more")};
  }
  if(model==="fp2EqBound"){
    const a=j?0:.5,allowed=(k:number)=>unique([a,k/2]).filter(v=>Math.abs(v)<1);
    const poly=(x:number)=>(x-a)*(x-i/2);
    return {title:"Work on an open interval",formula:"(x-"+(j?"0":"\\tfrac12")+")(x-k/2)=0",
      guide:"Here x stands for tanh t. The open endpoints are forbidden even when the quadratic has a zero there. Keep only roots strictly inside the interval.",
      hint:"Tanh takes every value between minus one and one exactly once. Each distinct allowed root therefore gives one real argument.",
      bridge:"-1<x=\\tanh t<1",
      panel:sketch(x=>Math.abs(x)<1?poly(x):null,{xStep:.25,holes:[[-1,poly(-1)],[1,poly(1)]],points:allowed(i).map(v=>[v,0])}),
      caption:"Candidate "+ratio(i,2),report:"Allowed: "+allowed(i).join(", ")+". Solutions: "+allowed(i).length+".",
      table:levels(i,k=>allowed(k).length,k=>Math.abs(k)>=2?"Excluded":k/2===a?"Repeated":"Both")};
  }
  const list=(k:number)=>k===0?[]:j?[Math.asinh(2/k)]:roots(2/k);
  const fn=(x:number)=>j?x===0?null:1/Math.sinh(x):1/Math.cosh(x);
  return {title:"Before taking reciprocals",formula:j?"\\operatorname{cosech}x=k/2":"\\operatorname{sech}x=k/2",
    guide:"The dotted level is half the slider setting. Compare the positive arch of sech with the two separate branches of cosech. Check whether level zero can ever be reached.",
    hint:"Exclude a zero right side before taking reciprocals. For any other level, test the range of cosh or sinh. Cosech also excludes input zero.",
    bridge:j?"\\sinh x=2/k,\\quad k\\ne0":"\\cosh x=2/k,\\quad k\\ne0",
    panel:sketch(fn,{xStep:.5,yStep:.5,compare:()=>i/2,poles:j?[0]:[],points:list(i).map(x=>[x,i/2])}),
    caption:"Height "+display(i/2),report:(j?"cosech":"sech")+" at level "+ratio(i,2)+". Solutions: "+list(i).length+".",
    table:levels(i,k=>list(k).length,k=>!k?"Zero":j?"Non-zero":k===2?"Peak":k>0&&k<2?"Two sides":"Outside")};
}
function lab(key:FP2HyperbolicEquationsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>equationsTrial(key,v).report};
}
export const fp2HyperbolicEquationsLabs:Record<FP2HyperbolicEquationsModel,Activity>={
  fp2EqPositive:lab("fp2EqPositive","Filter exponential roots",[["root",-2,3,1],["Show the whole polynomial",0,1,1],["View",0,2,1]],[
    "Move one root.","Check the excluded boundary.","Compare polynomial and exponential roots."
  ]),
  fp2EqBalance:lab("fp2EqBalance","A linear combination",[["height",2,6,1],["Increase the reciprocal weight",0,1,1],["View",0,2,1]],[
    "Choose a height.","Use the discriminant.","Check that both roots are positive."
  ]),
  fp2EqEven:lab("fp2EqEven","A quadratic in cosh",[["numerator",-2,4,1],["Set the other root to one",0,1,1],["View",0,2,1]],[
    "Move the second factor.","Reject levels below one.","Count distinct inputs."
  ]),
  fp2EqBound:lab("fp2EqBound","The open tanh interval",[["numerator",-3,3,1],["Keep zero as the fixed root",0,1,1],["View",0,2,1]],[
    "Inspect both endpoints.","Move a root outside the range.","Check a repeated root."
  ]),
  fp2EqReciprocal:lab("fp2EqReciprocal","A reciprocal restriction",[["numerator",-2,3,1],["Replace sech by cosech",0,1,1],["View",0,2,1]],[
    "Read a proposed reciprocal value.","Count both signs where permitted.","Check zero separately."
  ])
};
export const isFP2HyperbolicEquationsModel=(key:string):key is FP2HyperbolicEquationsModel=>Object.hasOwn(fp2HyperbolicEquationsLabs,key);
