import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal,expression,polynomial,type Coefficients} from "./public-am-derived-function-tools";
import {radLabel,radians12} from "./public-am-trig-derivatives-tools";

export type AmStationaryPointsModel="amVertexProbe"|"amSeveralZeros"|"amRestrictedStops"|"amStationaryWaves"|"amStationaryMix";
type Curve={
  tex:string;rule:string;value:(x:number)=>number;slope:(x:number)=>number;
  roots:number[];gaps?:number[];allow?:(x:number)=>boolean;domain?:string;hole?:[number,number];
};
const pi=Math.PI;
const clean=(x:number)=>Math.abs(x)<1e-10?0:x;
const curves:Curve[]=[
  {tex:"x^3-3x+1",rule:"3(x-1)(x+1)",value:x=>x**3-3*x+1,slope:x=>3*x*x-3,roots:[-1,1]},
  {tex:"2x^3-3x^2-12x+5",rule:"6(x+1)(x-2)",value:x=>2*x**3-3*x*x-12*x+5,slope:x=>6*x*x-6*x-12,roots:[-1,2]},
  {tex:"x^3-3x^2+4",rule:"3x(x-2)",value:x=>x**3-3*x*x+4,slope:x=>3*x*x-6*x,roots:[0,2]},
  {tex:"x^4-8x^2+2",rule:"4x(x-2)(x+2)",value:x=>x**4-8*x*x+2,slope:x=>4*x**3-16*x,roots:[-2,0,2]},
  {tex:"x^3+3x",rule:"3(x^2+1)",value:x=>x**3+3*x,slope:x=>3*x*x+3,roots:[]}
];
const reciprocal:Curve={
  tex:"x+\\frac4x",rule:"1-\\frac4{x^2}",value:x=>x+4/x,slope:x=>1-4/(x*x),
  gaps:[0],allow:x=>x!==0,domain:"x\\ne0",roots:[-2,2]
};
const fractions:Curve[]=[
  reciprocal,
  {...reciprocal,allow:x=>x>0,domain:"x>0",roots:[2]},
  {tex:"\\frac{(x-1)^3}{x-1}",rule:"2(x-1)",value:x=>(x-1)**2,slope:x=>2*(x-1),
    roots:[],allow:x=>x!==1,domain:"x\\ne1",gaps:[1],hole:[1,0]},
  {tex:"\\frac{x}{1+x^2}",rule:"\\frac{1-x^2}{(1+x^2)^2}",value:x=>x/(1+x*x),
    slope:x=>(1-x*x)/(1+x*x)**2,roots:[-1,1]},
  {tex:"x^2+\\frac{16}x",rule:"2x-\\frac{16}{x^2}",value:x=>x*x+16/x,slope:x=>2*x-16/(x*x),
    roots:[2],allow:x=>x>0,domain:"x>0",gaps:[0]}
];
const interval={domain:"0<x<2\\pi",allow:(x:number)=>x>0&&x<2*pi,gaps:[0,2*pi]};
const waves:Curve[]=[
  {...interval,tex:"\\sin x",rule:"\\cos x",value:Math.sin,slope:Math.cos,roots:[pi/2,3*pi/2]},
  {...interval,tex:"\\cos(2x)",rule:"-2\\sin(2x)",value:x=>Math.cos(2*x),slope:x=>-2*Math.sin(2*x),roots:[pi/2,pi,3*pi/2]},
  {...interval,tex:"\\sin x+\\cos x",rule:"\\cos x-\\sin x",value:x=>Math.sin(x)+Math.cos(x),
    slope:x=>Math.cos(x)-Math.sin(x),roots:[pi/4,5*pi/4]},
  {...interval,tex:"2\\sin x-x",rule:"2\\cos x-1",value:x=>2*Math.sin(x)-x,
    slope:x=>2*Math.cos(x)-1,roots:[pi/3,5*pi/3]},
  {...interval,tex:"\\sin^2x",rule:"2\\sin x\\cos x",value:x=>Math.sin(x)**2,
    slope:x=>2*Math.sin(x)*Math.cos(x),roots:[pi/2,pi,3*pi/2]}
];
const mixed:Curve[]=[
  {tex:"(x-2)e^x",rule:"(x-1)e^x",value:x=>(x-2)*Math.exp(x),slope:x=>(x-1)*Math.exp(x),roots:[1]},
  {tex:"xe^{-2x}",rule:"(1-2x)e^{-2x}",value:x=>x*Math.exp(-2*x),slope:x=>(1-2*x)*Math.exp(-2*x),
    roots:[.5],allow:x=>x>0,domain:"x>0",gaps:[0]},
  {tex:"x-\\ln x",rule:"1-\\frac1x",value:x=>x-Math.log(x),slope:x=>1-1/x,
    roots:[1],allow:x=>x>0,domain:"x>0",gaps:[0]},
  {tex:"\\ln(4-x^2)",rule:"\\frac{-2x}{4-x^2}",value:x=>Math.log(4-x*x),slope:x=>-2*x/(4-x*x),
    roots:[0],allow:x=>Math.abs(x)<2,domain:"-2<x<2",gaps:[-2,2]},
  {tex:"e^x-x",rule:"e^x-1",value:x=>Math.exp(x)-x,slope:x=>Math.exp(x)-1,roots:[0]}
];
const asTex=(c:Coefficients)=>expression(c).replaceAll("²","^2").replaceAll("−","-");
function quadratic(b:number,c:number):Curve{
  const spec:Coefficients=[0,1,b,c];
  return {...polynomial(spec),tex:asTex(spec),rule:asTex([0,0,2,b]),roots:[-b/2]};
}
export function stationaryTrial(model:AmStationaryPointsModel,v:number[]){
  const [k,i,j]=v,view=v.at(-1)!;
  const vertex=model==="amVertexProbe",wave=model==="amStationaryWaves",restricted=model==="amRestrictedStops";
  const list=wave?waves:restricted?fractions:model==="amSeveralZeros"?curves:mixed;
  const curve=vertex?quadratic(i,j):list[i-1];
  const lo=wave?0:-5,hi=wave?24:5;
  const at=(s:number)=>wave?radians12(s):s/2;
  const label=(s:number)=>wave?radLabel(s):decimal(at(s));
  const x=at(k),left=at(lo),right=at(hi),gaps=curve.gaps??[];
  const allowed=(t:number)=>curve.allow?.(t)??true;
  const fn=(t:number)=>allowed(t)?clean(curve.value(t)):null;
  const slope=(t:number)=>allowed(t)?clean(curve.slope(t)):null;
  const y=fn(x),m=slope(x);
  const indices=curve.roots.map(t=>Math.round(wave?t*12/pi:2*t));
  const next=indices.find(s=>s>k)??indices[0];
  const ticks:[number,string][]=(wave?[0,6,12,18,24]:[-4,-2,0,2,4]).map(s=>[at(s),label(s)]);
  let top=0,lower=0;
  for(let a=lo;a<=hi;a++){
    top=Math.max(top,Math.abs(fn(at(a))??0));lower=Math.max(lower,Math.abs(slope(at(a))??0));
  }
  const ceiling=(n:number)=>n<.2 ? .2 : Math.max(1,Math.ceil(n-1e-10));
  const guide=vertex?"Move the input until the lower dot reaches zero. Change only the constant. Which coordinate moves?":
    restricted?"Check the original domain. A dashed vertical guide marks an excluded input, even if the expression simplifies.":
    wave?"Use radians. Find all zero gradients strictly between the dashed endpoints. Check the heights in the upper panel.":
    model==="amSeveralZeros"?"Find every crossing of the lower graph with its horizontal axis. Read the height directly above each crossing.":
    "Test the factors of the derivative. Check which can vanish and whether each candidate is allowed.";
  const report=m===null||y===null?"Excluded input · no stationary point":
    "Height "+decimal(y)+" · gradient "+decimal(m)+(m===0?" · stationary":" · not stationary");
  const summary=indices.length?"Stationary inputs · "+indices.map(label).join(", "):"No stationary inputs";
  return {view,k,vertex,curve,lo,hi,x,y,m,guide,indices,next,summary,report,count:list.length,
    frame:{left,right,x,gaps,ticks},fn,slope,top:ceiling(top),lower:ceiling(lower),input:label(k)};
}
const pos:Limit=["Half steps",-5,5,1],view:Limit=["View",0,2,1];
export const amStationaryPointsLabs:Record<AmStationaryPointsModel,Activity>={
  amVertexProbe:{
    title:"Move a horizontal tangent",fields:[pos,["Linear coefficient",-4,4,1],["Constant",-4,4,1],view],
    guide:["Find the zero of the lower line.","Read the height in the upper panel.",
      "Change the linear coefficient, then the constant. Compare their effects."],
    result:v=>stationaryTrial("amVertexProbe",v).report
  },
  amSeveralZeros:{
    title:"Track every zero",fields:[pos,["Curve",1,curves.length,1],view],
    guide:["Predict how many horizontal tangents the curve has.","Match each one with a zero gradient.",
      "Choose the last curve and explain why the gradient never reaches zero."],
    result:v=>stationaryTrial("amSeveralZeros",v).report
  },
  amRestrictedStops:{
    title:"Reject missing inputs",fields:[pos,["Curve",1,fractions.length,1],view],
    guide:["Find both stationary points of the first curve.","Switch to positive inputs only. Which point remains?",
      "Try the cancelled fraction and examine the open circle."],
    result:v=>stationaryTrial("amRestrictedStops",v).report
  },
  amStationaryWaves:{
    title:"Search one open interval",fields:[["Twelfths of π",0,24,1],["Curve",1,waves.length,1],view],
    guide:["Mark the two excluded endpoints.","Find all interior zeros of the derivative.",
      "Change the wave. Compare equal heights at different stationary inputs."],
    result:v=>stationaryTrial("amStationaryWaves",v).report
  },
  amStationaryMix:{
    title:"Separate impossible factors",fields:[pos,["Curve",1,mixed.length,1],view],
    guide:["Find the product with an exponential factor.","Test the input that makes its other factor zero.",
      "Switch to a logarithm and check both its argument and its gradient."],
    result:v=>stationaryTrial("amStationaryMix",v).report
  }
};
export const isAmStationaryPointsModel=(key:string):key is AmStationaryPointsModel=>Object.hasOwn(amStationaryPointsLabs,key);
