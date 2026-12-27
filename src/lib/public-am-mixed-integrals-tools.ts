import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";
import {value} from "./public-fractions-tools";

export type AmMixedIntegralsModel="amIntegralSplit"|"amMixedDomain"|"amIntegralRepair"|"amCombineConstants"|"amMixedCondition";
type Part=[rate:string,primitive:string,gradient:(x:number)=>number,base:(x:number)=>number];
type Pair=[Part,Part];
const {sin,cos,tan,exp,sqrt}=Math;
const log=(u:number)=>Math.log(Math.abs(u));
const sec2=(x:number)=>1/cos(x)**2;
const square:Part=["2x","x^2",x=>2*x,x=>x*x];
const twice:Part=["4x","2x^2",x=>4*x,x=>2*x*x];
const cube:Part=["3x^2","x^3",x=>3*x*x,x=>x**3];
const triple:Part=["3\\cos(3x)","\\sin(3x)",x=>3*cos(3*x),x=>sin(3*x)];
const shift:Part=["6(2x+1)^2","(2x+1)^3",x=>6*(2*x+1)**2,x=>(2*x+1)**3];
const wave:Part=["-2\\sin(2x)","\\cos(2x)",x=>-2*sin(2*x),x=>cos(2*x)];
const tangent:Part=["\\sec^2x","\\tan x",sec2,tan];
const scale:Part=["2e^{2x}","e^{2x}",x=>2*exp(2*x),x=>exp(2*x)];
const grow:Part=["4e^{2x}","2e^{2x}",x=>4*exp(2*x),x=>2*exp(2*x)];
const fast:Part=["3e^{3x}","e^{3x}",x=>3*exp(3*x),x=>exp(3*x)];
const doubleCos:Part=["4\\cos(2x)","2\\sin(2x)",x=>4*cos(2*x),x=>2*sin(2*x)];
const double:Part=["2\\cos(2x)","\\sin(2x)",x=>2*cos(2*x),x=>sin(2*x)];
const minus:Part=["-2x","-x^2",x=>-2*x,x=>-x*x];
const sums:Pair[]=[
  [["6x^2","2x^3",x=>6*x*x,x=>2*x**3],grow],
  [triple,["-8x^3","-2x^4",x=>-8*x**3,x=>-2*x**4]],
  [["6(2x-1)^2","(2x-1)^3",x=>6*(2*x-1)**2,x=>(2*x-1)**3],["5\\sin x","-5\\cos x",x=>5*sin(x),x=>-5*cos(x)]],
  [["-6e^{-2x}","3e^{-2x}",x=>-6*exp(-2*x),x=>3*exp(-2*x)],doubleCos],
  [twice,["-2\\sec^2x","-2\\tan x",x=>-2*sec2(x),x=>-2*tan(x)]]
];
// Marker p/q, followed by the allowed side of the marker.
const domains:[Pair,number,number,"gap"|"right"|"endpoint"][]=[
  [[square,["\\frac{3}{x-1}","3\\ln|x-1|",x=>3/(x-1),x=>3*log(x-1)]],1,1,"gap"],
  [[["2e^x","2e^x",x=>2*exp(x),x=>2*exp(x)],["-\\frac{4}{2x+1}","-2\\ln|2x+1|",x=>-4/(2*x+1),x=>-2*log(2*x+1)]],-1,2,"gap"],
  [[["\\frac{2}{(x+1)^2}","-\\frac{2}{x+1}",x=>2/(x+1)**2,x=>-2/(x+1)],
    ["\\frac{1}{x+1}","\\ln|x+1|",x=>1/(x+1),x=>log(x+1)]],-1,1,"gap"],
  [[["3\\sqrt{2x-1}","(2x-1)^{3/2}",x=>3*sqrt(Math.max(0,2*x-1)),x=>Math.max(0,2*x-1)**1.5],
    ["\\cos x","\\sin x",cos,sin]],1,2,"endpoint"],
  [[["\\frac{2}{\\sqrt{4x+1}}","\\sqrt{4x+1}",x=>2/sqrt(4*x+1),x=>sqrt(4*x+1)],
    ["\\frac{3}{4x+1}","\\frac34\\ln(4x+1)",x=>3/(4*x+1),x=>.75*log(4*x+1)]],-1,4,"right"],
  [[["\\frac6{3x-2}","2\\ln|3x-2|",x=>6/(3*x-2),x=>2*log(3*x-2)],
    ["\\frac3{(3x-2)^2}","-\\frac1{3x-2}",x=>3/(3*x-2)**2,x=>-1/(3*x-2)]],2,3,"gap"]
];
// Fixed term, unit adjustable term and required coefficient.
const repairs:[Part,Part,number][]=[
  [twice,triple,2],[fast,wave,-4],
  [["5x^4","x^5",x=>5*x**4,x=>x**5],shift,1],
  [scale,["-3e^{-3x}","e^{-3x}",x=>-3*exp(-3*x),x=>exp(-3*x)],2],
  [["-4\\sin(4x)","\\cos(4x)",x=>-4*sin(4*x),x=>cos(4*x)],tangent,2],
  [double,["-9(1-3x)^2","(1-3x)^3",x=>-9*(1-3*x)**2,x=>(1-3*x)**3],1]
];
const constants:Pair[]=[
  [square,["e^x","e^x",exp,exp]],[square,["-3\\sin(3x)","\\cos(3x)",x=>-3*sin(3*x),x=>cos(3*x)]],
  [grow,triple],[cube,minus],[doubleCos,["-2e^{-x}","2e^{-x}",x=>-2*exp(-x),x=>2*exp(-x)]],[tangent,scale]
];
const anchors:[Pair,number,number,string][]=[
  [[twice,fast],-1,1,"1"],
  [[square,["\\frac2{x+1}","2\\ln(x+1)",x=>2/(x+1),x=>2*log(x+1)]],1,1,"1"],
  [[cube,double],2,Math.PI/4,"\\pi/4"],
  [[shift,["-4e^{-2x}","2e^{-2x}",x=>-4*exp(-2*x),x=>2*exp(-2*x)]],4,1,"1"],
  [[wave,tangent],4,Math.PI/4,"\\pi/4"],
  [[["3\\sqrt{2x+1}","(2x+1)^{3/2}",x=>3*sqrt(2*x+1),x=>(2*x+1)**1.5],minus],0,1.5,"3/2"],
  [[scale,["\\frac3{3x+1}","\\ln(3x+1)",x=>3/(3*x+1),x=>log(3*x+1)]],5,1,"1"]
];

export const mixedRead=(v:number)=>decimal(Number(v.toFixed(5)));
const plus=(a:string,b:string)=>a+(b.startsWith("-")?"":"+")+b;
const times=(k:number,t:string)=>!k?"":(k===1?"":k===-1?"-":String(k))+t;

function join([first,second]:Pair){
  const target=plus(first[0],second[0]),primitive=plus(first[1],second[1]);
  const base=(x:number)=>first[3](x)+second[3](x);
  const slope=(x:number)=>first[2](x)+second[2](x);
  return {first,second,target,primitive,base,slope};
}

export function splitIntegral([k,i,j,view]:number[]){
  const d=join(sums[i-1]),x=k/4,u=d.first[2](x),v=d.second[2](x);
  const left=j===2?0:u,right=j===1?0:v,total=left+right;
  const report="First "+mixedRead(left)+" · second "+mixedRead(right)+" · gradient "+mixedRead(total);
  return {...d,k,i,j,view,x,left,right,total,limit:Math.max(1,Math.abs(u),Math.abs(v),Math.abs(u+v)),report,count:sums.length};
}
export function mixedDomain([k,i,c,view]:number[]){
  const [pair,p,q,side]=domains[i-1],d=join(pair);
  const mid=p/q,at=(t:number)=>mid+t/4,label=(t:number)=>value(4*p+t*q,4*q).replace("-","−");
  const x=at(k),gap=side!=="endpoint";
  const valid=(t:number)=>side==="gap"?Math.abs(t-mid)>1e-10:side==="right"?t>mid+1e-10:t>=mid-1e-10;
  const fn=(t:number)=>valid(t)?d.base(t)+c:null,slope=(t:number)=>valid(t)?d.slope(t):null;
  const bound=(f:typeof fn)=>Math.max(1,Math.ceil(Math.max(...Array.from({length:9},(_,j)=>Math.abs(f(at(j-4))??0)))));
  const ticks:[number,string][]=[-4,0,4].map(t=>[at(t),label(t)]);
  const height=fn(x),gradient=slope(x);
  const note=height===null?k?"Outside the real domain":"Zero denominator":!k?"Boundary · use the interior for derivatives":"";
  const report=note||"F = "+mixedRead(height!)+" · gradient "+mixedRead(gradient!)+" · C = "+decimal(c);
  return {...d,k,i,c,view,x,input:label(k),mid,gap,fn,slope,height,gradient,note,report,count:domains.length,
    top:bound(fn),bottom:bound(slope),frame:{left:at(-4),right:at(4),ticks,x,gaps:gap?[mid]:[]}};
}
export function repairIntegral([k,i,view]:number[]){
  const [first,unit,w]=repairs[i-1];
  const scaled=unit[0].replace(/^(-?\d+)?/,s=>times(w*(s?Number(s):1),""));
  const target=plus(first[0],scaled);
  const attempt=first[1]+(k>0?"+":"")+times(k,unit[1])+"+C";
  const fn=(x:number)=>first[3](x)+k*unit[3](x);
  const slope=(x:number)=>first[2](x)+k*unit[2](x);
  const goal=(x:number)=>first[2](x)+w*unit[2](x);
  const limit=Math.max(1,...Array.from({length:121},(_,j)=>{
    const x=j/60-1;
    return Math.max(Math.abs(slope(x)),Math.abs(goal(x)));
  }));
  const report="K = "+decimal(k)+(k===w?" · all gradients match":Math.abs(slope(0)-goal(0))<1e-9?
    " · agreement only at some inputs":" · gradients differ at zero");
  return {k,i,view,w,first,unit,target,attempt,fn,slope,goal,limit,report,count:repairs.length};
}

export function constantTrial([a,b,i,view]:number[]){
  const d=join(constants[i-1]),c=a+b,fn=(x:number)=>d.base(x)+c;
  const height=fn(0),limit=Math.max(1,...Array.from({length:121},(_,t)=>Math.abs(d.base(t/60-1))))+8;
  const report="A + B = "+decimal(c)+" · F(0) = "+mixedRead(height)+" · gradient at 0 = "+mixedRead(d.slope(0));
  return {...d,a,b,i,view,c,fn,height,limit,report,count:constants.length};
}
export function mixedAnchor([k,i,view]:number[]){
  const [pair,y,end,label]=anchors[i-1],d=join(pair);
  const fn=(x:number)=>d.base(x)+k,need=y-d.base(0),height=fn(0),result=fn(end);
  const limit=Math.max(1,...Array.from({length:121},(_,t)=>Math.abs(d.base(t*end/120))))+5;
  const report="F(0) = "+mixedRead(height)+" · target "+decimal(y)+(height===y?" · point reached":" · adjust C")+" · new height "+mixedRead(result);
  return {...d,k,i,view,y,end,label,fn,need,height,result,limit,report,count:anchors.length};
}

const view:Limit=["View",0,2,1],offset:Limit=["Offset ticks",-4,4,1];
export const amMixedIntegralsLabs:Record<AmMixedIntegralsModel,Activity>={
  amIntegralSplit:{
    title:"Add the gradient contributions",fields:[offset,["Expression",1,sums.length,1],["Terms",0,2,1],view],
    guide:["Choose an input and switch the terms on separately.","Estimate the signed total.",
      "Show both terms. Check the total and identify the rule for each part."],result:v=>splitIntegral(v).report
  },
  amMixedDomain:{
    title:"Check the shared interval",fields:[offset,["Expression",1,domains.length,1],["Constant",-2,2,1],view],
    guide:["Test the marked input.","Move to each side and compare the two readings.",
      "Use the common domain of the terms."],result:v=>mixedDomain(v).report
  },
  amIntegralRepair:{
    title:"Repair one coefficient",fields:[["Multiplier",-5,5,1],["Target",1,repairs.length,1],view],
    guide:["Inspect the complete trial derivative.","Move K until both traces coincide.",
      "Check the match algebraically, even when the curves already agree at zero."],result:v=>repairIntegral(v).report
  },
  amCombineConstants:{
    title:"Move a constant between terms",fields:[["First constant",-4,4,1],["Second constant",-4,4,1],["Expression",1,constants.length,1],view],
    guide:["Move A and B separately.","Increase A by one while decreasing B by one.",
      "Compare the height and slope of the sum before and after."],result:v=>constantTrial(v).report
  },
  amMixedCondition:{
    title:"Fit a mixed curve",fields:[["Constant",-5,5,1],["Condition",1,anchors.length,1],view],
    guide:["Find the two contributions at zero.","Adjust C until the curve passes through the ring.",
      "Use exact values to verify the height at the other end."],result:v=>mixedAnchor(v).report
  }
};
export const isAmMixedIntegralsModel=(key:string):key is AmMixedIntegralsModel=>Object.hasOwn(amMixedIntegralsLabs,key);
