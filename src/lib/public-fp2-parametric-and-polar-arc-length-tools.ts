import type {Activity} from "./public-activities";
import {arcTrial} from "./public-fp2-arc";
import {point} from "./public-fp2-tangents";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2ParametricPolarArcLengthModel="fp2ParametricPolarArcLengthTime"|"fp2ParametricPolarArcLengthWheel"|"fp2ParametricPolarArcLengthCusps"|"fp2ParametricPolarArcLengthSpiral"|"fp2ParametricPolarArcLengthHeart";
export function parametricArcTrial(model:FP2ParametricPolarArcLengthModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {PI:pi,sin,cos,sqrt,exp,expm1}=Math;
  const polar=(r:number,t:number)=>point(r*cos(t),r*sin(t));
  if(model==="fp2ParametricPolarArcLengthTime"){
    return arcTrial(i,{title:"Same arc, different spacing",formula:j?"r=4,\\quad\\theta=\\pi t^2/2":"r=4,\\quad\\theta=\\pi t/2",
      a:0,b:1,fn:t=>polar(4,pi*(j?t*t:t)/2),length:2*pi,
      bridge:j?"v=4\\pi t,\\quad L=2\\pi":"v=2\\pi,\\quad L=2\\pi",
      guide:"Use four segments. Switch from a steady clock to a slow start. Which gaps between dots grow?",
      hint:"The same quarter circle takes one unit of time. Equal time steps need not cut off equal arcs."});
  }
  if(model==="fp2ParametricPolarArcLengthWheel"){
    return arcTrial(i,{title:"A rolling wheel",formula:"x=t-\\sin t-\\pi,\\quad y=1-\\cos t",
      a:0,b:j?2*pi:pi,fn:t=>point(t-sin(t)-pi,1-cos(t)),length:j?8:4,
      bridge:j?"L=\\int_0^{2\\pi}2\\sin(t/2)\\,dt":"L=\\int_0^\\pi2\\sin(t/2)\\,dt",
      guide:"The wheel rolls to the right. Follow one point from the ground to the top, then to its next contact with the ground.",
      hint:"The horizontal shift centres the arch. It disappears when you differentiate. At each ground contact both derivatives vanish."});
  }
  if(model==="fp2ParametricPolarArcLengthCusps"){
    return arcTrial(i,{title:"Branches of an astroid",formula:"x=4\\cos^3t,\\quad y=4\\sin^3t",
      a:0,b:j?2*pi:pi/2,fn:t=>point(4*cos(t)**3,4*sin(t)**3),length:j?24:6,
      bridge:"v=12\\lvert\\sin t\\cos t\\rvert",
      guide:"Trace one quadrant first. Try four segments around the complete curve, then double the number.",
      hint:"The signed product changes sign at the axes. The four reflected branches each contribute six units."});
  }
  if(model==="fp2ParametricPolarArcLengthSpiral"){
    const k=j ? 0.5 : -0.5;
    return arcTrial(i,{title:"A changing radius",formula:j?"r=2e^{\\theta/2}":"r=2e^{-\\theta/2}",
      a:0,b:pi/2,fn:t=>polar(2*exp(k*t),t),length:sqrt(5)*expm1(k*pi/2)/k,
      bridge:"ds/d\\theta=\\sqrt{5}\\,r/2",
      guide:"Compare inward and outward quarter turns from the same starting point. In which direction are the last chords longest?",
      hint:"Both curves turn through the same angle. Each angular step has a larger transverse component at a larger radius."});
  }
  return arcTrial(i,{title:"A cardioid through the pole",formula:"r=2(1+\\cos\\theta)",
    a:0,b:j?2*pi:pi,fn:t=>polar(2*(1+cos(t)),t),length:j?16:8,
    bridge:"ds/d\\theta=4\\lvert\\cos(\\theta/2)\\rvert",
    guide:"Trace from the rightmost point to the pole. Add the return path. Why does one chord now measure zero?",
    hint:"The endpoints coincide after one turn. The lower arc adds length even though the half-angle cosine becomes negative."});
}
function lab(key:FP2ParametricPolarArcLengthModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>parametricArcTrial(key,v).report};
}
export const fp2ParametricPolarArcLengthLabs:Record<FP2ParametricPolarArcLengthModel,Activity>={
  fp2ParametricPolarArcLengthTime:lab("fp2ParametricPolarArcLengthTime","Change the clock",[["segments",1,8,1],["Start slowly",0,1,1],["View",0,2,1]],[
    "Start with one chord.","Refine the partition.","Compare with the exact arc length."
  ]),
  fp2ParametricPolarArcLengthWheel:lab("fp2ParametricPolarArcLengthWheel","Follow the rim",[["segments",1,8,1],["Complete the arch",0,1,1],["View",0,2,1]],[
    "Start with one chord.","Refine the partition.","Compare with the exact arc length."
  ]),
  fp2ParametricPolarArcLengthCusps:lab("fp2ParametricPolarArcLengthCusps","Split at a cusp",[["segments",1,8,1],["Trace four quadrants",0,1,1],["View",0,2,1]],[
    "Start with one chord.","Refine the partition.","Compare with the exact arc length."
  ]),
  fp2ParametricPolarArcLengthSpiral:lab("fp2ParametricPolarArcLengthSpiral","Polar speed",[["segments",1,8,1],["Spiral outwards",0,1,1],["View",0,2,1]],[
    "Start with one chord.","Refine the partition.","Compare with the exact arc length."
  ]),
  fp2ParametricPolarArcLengthHeart:lab("fp2ParametricPolarArcLengthHeart","Length past the pole",[["segments",1,8,1],["Include the lower half",0,1,1],["View",0,2,1]],[
    "Start with one chord.","Refine the partition.","Compare with the exact arc length."
  ])
};
export const isFP2ParametricPolarArcLengthModel=(key:string):key is FP2ParametricPolarArcLengthModel=>Object.hasOwn(fp2ParametricPolarArcLengthLabs,key);
