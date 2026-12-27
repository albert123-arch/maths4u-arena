import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {piMultiple} from "./public-am-radians-tools";
import {decimal} from "./public-am-derived-function-tools";

export type AmTrigDerivativesModel="amSineChord"|"amCosineGradient"|"amTangentGaps"|"amWaveChain"|"amMixedWaves";
type Chain=[fn:"sin"|"cos"|"tan",scale:number,rate:number,shift:number,label:string,argument:string];
export const trigChains:Chain[]=[
  ["sin",1,2,0,"sin 2x","2x"],
  ["cos",3,2,0,"3 cos 2x","2x"],
  ["cos",1,-1,6,"cos(π/2 − x)","\\frac{\\pi}{2}-x"],
  ["sin",1,3,6,"sin(3x + π/2)","3x+\\frac{\\pi}{2}"],
  ["tan",1,2,0,"tan 2x","2x"],
  ["sin",2,-3,12,"2 sin(π − 3x)","\\pi-3x"],
  ["cos",1,-2,12,"cos(π − 2x)","\\pi-2x"],
  ["tan",1,-1,3,"tan(π/4 − x)","\\frac{\\pi}{4}-x"],
  ["cos",-2,3,0,"−2 cos 3x","3x"]
];
const gaps=[.5,.25,.1,.05,.01];
const scale=(a:number)=>a===1?"":a===-1?"-":String(a);
export const radians12=(k:number)=>k*Math.PI/12;
export const radLabel=(k:number)=>(k<0?"−":"")+piMultiple(Math.abs(k),12).label;
const tiny=(n:number)=>Math.abs(n)<1e-11?0:n;

export function waveRatesAt(fn:Chain[0],a:number,b:number,phase:number,x:number){
  const u=x*b+phase,c=tiny(Math.cos(u)),s=tiny(Math.sin(u));
  if(fn==="tan")return c===0?{y:null,m:null}:{y:a*s/c,m:a*b/(c*c)};
  return fn==="sin"?{y:a*s,m:a*b*c}:{y:a*c,m:-a*b*s};
}

export function trigRateTrial(model:AmTrigDerivativesModel,v:number[]){
  const [k,i,j]=v,x=radians12(k),view=v[v.length-1];
  const sine=model==="amSineChord",mix=model==="amMixedWaves",chain=model==="amWaveChain";
  const wave:Chain=chain?trigChains[i-1]:model==="amTangentGaps"?["tan",1,1,0,"tan x","x"]:
    model==="amCosineGradient"?["cos",i,1,0,i?scale(i)+" cos x":"0","x"]:["sin",1,1,0,"sin x","x"];
  const [fn,a,b,s,label,arg]=wave;
  const point=(t:number)=>mix?
    {y:tiny(i*Math.sin(t)+j*Math.cos(t)),m:tiny(i*Math.cos(t)-j*Math.sin(t))}:
    waveRatesAt(fn,a,b,radians12(s),t);
  const {y,m}=point(x),h=sine?(j?-1:1)*gaps[i]:0;
  const estimate=sine?(Math.sin(x+h)-Math.sin(x))/h:0;
  const title="y = "+(mix?i+" sin x "+(j<0?"− ":"+ ")+Math.abs(j)+" cos x":label);
  const outer=fn==="sin"?"\\cos":fn==="cos"?"\\sin":"\\sec^2";
  const tex=mix?i+"\\cos x"+(j<0?"+":"-")+Math.abs(j)+"\\sin x":
    a===0?"0":scale((fn==="cos"?-1:1)*a*b)+outer+"\\left("+arg+"\\right)";
  const height=Math.max(1,mix?Math.abs(i)+Math.abs(j):Math.abs(a));
  const top=fn==="tan"?4:height,lower=fn==="tan"?15*Math.abs(b):height*Math.abs(b);
  const asymptotes:number[]=[];
  if(fn==="tan")for(let t=-12;t<=12;t++)if((b*t+s-6)%12===0)asymptotes.push(radians12(t));
  const angle=radLabel(k);
  const report=m===null||y===null?"Undefined at x = "+angle+" · no tangent":
    (sine?"Chord "+decimal(estimate)+" · ":"")+"Height "+decimal(y)+" · gradient "+decimal(m)+" at x = "+angle;
  const guide=sine?"Compare the chord gradient with the tangent gradient at one fixed input. Shrink the signed step in radians.":
    mix?"Change one coefficient at a time. Predict the sign of each contribution in the lower panel.":
    chain?"Find the rate of the inner angle. The lower scale includes this factor. All angles are in radians.":
    fn==="tan"?"The vertical guides mark excluded inputs. Compare the positive gradients on each side of a gap.":
      "Follow the tangent as cosine falls. The lower dot records the gradient at the same input.";
  return {point,x,y,m,h,estimate,view,k,angle,title,top,lower,tex,report,guide,sine,chain,mix,asymptotes};
}
const position:Limit=["Twelfths of π",-12,12,1],view:Limit=["View",0,2,1];
export const amTrigDerivativesLabs:Record<AmTrigDerivativesModel,Activity>={
  amSineChord:{
    title:"Shrink a radian step",fields:[position,["Closeness",0,4,1],["Step left",0,1,1],view],
    guide:["At zero compare the rise in sine with a small step in radians.",
      "Shrink the step and then approach from the left.","Try a peak. Compare the chord readings with the tangent."],
    result:v=>trigRateTrial("amSineChord",v).report
  },
  amCosineGradient:{
    title:"Read a falling cosine",fields:[position,["Multiplier",-4,4,1],view],
    guide:["Mark the input at which cosine crosses the axis downwards.",
      "Reveal the lower graph and check the minus sign.","Reverse the multiplier. Compare each pair of slopes."],
    result:v=>trigRateTrial("amCosineGradient",v).report
  },
  amTangentGaps:{
    title:"Test the missing inputs",fields:[position,view],
    guide:["Move along one branch and check its sign and slope.",
      "Move onto a vertical guide. Check both readings.","Compare the slopes at opposite inputs."],
    result:v=>trigRateTrial("amTangentGaps",v).report
  },
  amWaveChain:{
    title:"Change the inner angle",fields:[position,["Curve",1,trigChains.length,1],view],
    guide:["Choose a curve. Identify the multiplier of x inside the function.",
      "Predict the gradient at zero before checking.","Try a negative inner rate, then test the gaps in a tangent curve."],
    result:v=>trigRateTrial("amWaveChain",v).report
  },
  amMixedWaves:{
    title:"Add sine and cosine slopes",fields:[position,["Sine multiplier",-5,5,1],["Cosine multiplier",-5,5,1],view],
    guide:["Work out which term controls the gradient at zero.",
      "Move a quarter turn and test both coefficients.","Choose equal coefficients. Locate a point where the two contributions cancel."],
    result:v=>trigRateTrial("amMixedWaves",v).report
  }
};
export const isAmTrigDerivativesModel=(key:string):key is AmTrigDerivativesModel=>Object.hasOwn(amTrigDerivativesLabs,key);
