import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";
import {radians12,radLabel} from "./public-am-trig-derivatives-tools";

export type AmDerivativeTestsModel="amGradientTest"|"amBendTest"|"amFlatTest"|"amMixedTest"|"amWaveTest";
type Fn=(x:number)=>number;
type Curve={tex:string;first:string;second:string;f:Fn;g:Fn;h:Fn;centres:number[];positive?:boolean};
const signs:Curve[]=[
  {tex:"x^3-3x+2",first:"3(x-1)(x+1)",second:"6x",
    f:x=>x**3-3*x+2,g:x=>3*x*x-3,h:x=>6*x,centres:[-1,1]},
  {tex:"3x^2-x^3",first:"3x(2-x)",second:"6-6x",
    f:x=>3*x*x-x**3,g:x=>6*x-3*x*x,h:x=>6-6*x,centres:[0,2]},
  {tex:"2x^3+3x^2-12x",first:"6(x+2)(x-1)",second:"12x+6",
    f:x=>2*x**3+3*x*x-12*x,g:x=>6*x*x+6*x-12,h:x=>12*x+6,centres:[-2,1]}
];
const bends:Curve[]=[
  {tex:"2x^2-8x+3",first:"4x-8",second:"4",f:x=>2*x*x-8*x+3,g:x=>4*x-8,h:()=>4,centres:[2]},
  {tex:"5-3(x+1)^2",first:"-6(x+1)",second:"-6",f:x=>5-3*(x+1)**2,g:x=>-6*(x+1),h:()=>-6,centres:[-1]},
  {tex:"x^4-8x^2+2",first:"4x(x-2)(x+2)",second:"12x^2-16",
    f:x=>x**4-8*x*x+2,g:x=>4*x**3-16*x,h:x=>12*x*x-16,centres:[-2,0,2]}
];
const flat:Curve[]=[
  {tex:"(x-2)^4+1",first:"4(x-2)^3",second:"12(x-2)^2",
    f:x=>(x-2)**4+1,g:x=>4*(x-2)**3,h:x=>12*(x-2)**2,centres:[2]},
  {tex:"3-(x+1)^4",first:"-4(x+1)^3",second:"-12(x+1)^2",
    f:x=>3-(x+1)**4,g:x=>-4*(x+1)**3,h:x=>-12*(x+1)**2,centres:[-1]},
  {tex:"2x^6-4",first:"12x^5",second:"60x^4",f:x=>2*x**6-4,g:x=>12*x**5,h:x=>60*x**4,centres:[0]},
  {tex:"7-x^6",first:"-6x^5",second:"-30x^4",f:x=>7-x**6,g:x=>-6*x**5,h:x=>-30*x**4,centres:[0]}
];
const mixed:Curve[]=[
  {tex:"(x+1)e^x",first:"(x+2)e^x",second:"(x+3)e^x",
    f:x=>(x+1)*Math.exp(x),g:x=>(x+2)*Math.exp(x),h:x=>(x+3)*Math.exp(x),centres:[-2]},
  {tex:"(x+2)e^{-x}",first:"-(x+1)e^{-x}",second:"xe^{-x}",
    f:x=>(x+2)*Math.exp(-x),g:x=>-(x+1)*Math.exp(-x),h:x=>x*Math.exp(-x),centres:[-1]},
  {tex:"x-2\\ln x",first:"1-\\frac2x",second:"\\frac2{x^2}",
    f:x=>x-2*Math.log(x),g:x=>1-2/x,h:x=>2/(x*x),centres:[2],positive:true},
  {tex:"\\ln x-x",first:"\\frac1x-1",second:"-\\frac1{x^2}",
    f:x=>Math.log(x)-x,g:x=>1/x-1,h:x=>-1/(x*x),centres:[1],positive:true},
  {tex:"x+\\frac9x",first:"1-\\frac9{x^2}",second:"\\frac{18}{x^3}",
    f:x=>x+9/x,g:x=>1-9/(x*x),h:x=>18/x**3,centres:[3],positive:true}
];
// Wave centres are integer multiples of π/12.
const waves:Curve[]=[
  {tex:"1+2\\sin x",first:"2\\cos x",second:"-2\\sin x",
    f:x=>1+2*Math.sin(x),g:x=>2*Math.cos(x),h:x=>-2*Math.sin(x),centres:[6,18]},
  {tex:"3\\cos x",first:"-3\\sin x",second:"-3\\cos x",
    f:x=>3*Math.cos(x),g:x=>-3*Math.sin(x),h:x=>-3*Math.cos(x),centres:[12]},
  {tex:"\\sin(2x)",first:"2\\cos(2x)",second:"-4\\sin(2x)",
    f:x=>Math.sin(2*x),g:x=>2*Math.cos(2*x),h:x=>-4*Math.sin(2*x),centres:[3,9,15,21]}
];
const pack=(curves:Curve[])=>curves.flatMap(curve=>curve.centres.map(centre=>({curve,centre})));
const cases={amGradientTest:pack(signs),amBendTest:pack(bends),amFlatTest:pack(flat),amMixedTest:pack(mixed),amWaveTest:pack(waves)};
const clean=(z:number)=>Math.abs(z)<1e-10?0:z;
function scale(fn:Fn,left:number,right:number){
  let peak=0;
  for(let i=0;i<=288;i++)peak=Math.max(peak,Math.abs(fn(left+(right-left)*i/288)));
  return peak<.1 ? .1 : peak<.2 ? .2 : peak<.5 ? .5 : Math.ceil(peak-1e-9);
}
export function testTrial(model:AmDerivativeTestsModel,[k,index,panel,view]:number[]){
  const options=cases[model],{curve,centre}=options[index-1],wave=model==="amWaveTest";
  const hi=wave?3:4,unit=model==="amMixedTest"?1/8:1/4;
  const at=(tick:number)=>wave?radians12(centre+tick):centre+tick*unit;
  const label=(tick:number)=>wave?radLabel(centre+tick):decimal(at(tick));
  const c=at(0),x=at(k),left=at(-hi),right=at(hi);
  const ticks:[number,string][]=[-hi,0,hi].map(t=>[at(t),label(t)]);
  const height=clean(curve.f(c)),second=clean(curve.h(c));
  const relative=(t:number)=>clean(curve.f(t)-height);
  const lower=panel===1?curve.g:curve.h;
  const before=curve.g((c+left)/2)>0,after=curve.g((c+right)/2)>0;
  const nature=before&&!after?"maximum":!before&&after?"minimum":"no turn";
  const change=(before?"+":"−")+" to "+(after?"+":"−");
  const verdict=second>0?"minimum":second<0?"maximum":"inconclusive";
  const probe="Probe x = "+label(k)+" · f′ = "+decimal(clean(curve.g(x)))+" · f″ = "+decimal(clean(curve.h(x)));
  const report="At c = "+label(0)+" · f(c) = "+decimal(height)+" · f′ changes "+change+
    " · local "+nature+" · f″(c) = "+decimal(second)+" · second test "+verdict;
  const guide=model==="amGradientTest"?"Move from left to right. Watch the gradient change sign as the top graph turns.":
    model==="amBendTest"?"Check the gradient at the centre first. Then read the second derivative at the same input.":
    model==="amFlatTest"?"Both derivatives vanish at the centre. Switch to the gradient and inspect its sign on each side.":
    wave?"Use radians. Move between neighbouring turns and compare the signs of the second derivative.":
    "Separate factors that stay positive from factors that can change sign. Check the permitted inputs.";
  return {curve,k,index,panel,view,wave,hi,c,height,x,relative,lower,before,after,nature,verdict,second,report,probe,guide,
    centre:label(0),input:label(k),slope:clean(curve.g(x)),count:options.length,
    frame:{x,left,right,ticks},top:scale(relative,left,right),limit:scale(lower,left,right)};
}
const fields=(m:AmDerivativeTestsModel):Limit[]=>{
  const n=m==="amWaveTest"?3:4;
  return [["Offset ticks",-n,n,1],["Point",1,cases[m].length,1],["Derivative order",1,2,1],["View",0,2,1]];
};
export const amDerivativeTestsLabs:Record<AmDerivativeTestsModel,Activity>={
  amGradientTest:{
    title:"Read a gradient sign table",fields:fields("amGradientTest"),
    guide:["Move the probe through the centre.","Read negative or positive gradient on each side.",
      "Check the labelled sign table. Compare the next stationary point."],
    result:v=>testTrial("amGradientTest",v).report
  },
  amBendTest:{
    title:"Check the second derivative",fields:fields("amBendTest"),
    guide:["Verify the zero gradient at the centre.","Display the second derivative at the same input.",
      "Compare the three stationary points on the quartic."],
    result:v=>testTrial("amBendTest",v).report
  },
  amFlatTest:{
    title:"Resolve an inconclusive test",fields:fields("amFlatTest"),
    guide:["Read both derivatives at the centre.","Use the first derivative on either side.",
      "Compare a flat maximum with a flat minimum."],
    result:v=>testTrial("amFlatTest",v).report
  },
  amMixedTest:{
    title:"Control the sign of each factor",fields:fields("amMixedTest"),
    guide:["Check the domain before testing signs.","Look for a positive exponential or denominator.",
      "Predict the turn from the remaining factor, then test with the second derivative."],
    result:v=>testTrial("amMixedTest",v).report
  },
  amWaveTest:{
    title:"Classify an exact angle",fields:fields("amWaveTest"),
    guide:["Read the angle in radians.","Compare the signs of the gradient on either side.",
      "Check the second derivative at each successive turn on the same wave."],
    result:v=>testTrial("amWaveTest",v).report
  }
};
export const isAmDerivativeTestsModel=(key:string):key is AmDerivativeTestsModel=>Object.hasOwn(amDerivativeTestsLabs,key);
