import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal,expression,polynomial,type Coefficients} from "./public-am-derived-function-tools";
import {radLabel,radians12} from "./public-am-trig-derivatives-tools";

export type AmTangentNormalsModel="amTangentBuild"|"amNormalRotate"|"amVerticalNormals"|"amParallelHunt"|"amWaveContacts"|"amMixedContacts";
type Curve={tex:string;rule:string;value:(x:number)=>number;slope:(x:number)=>number};
const polyTex=(c:Coefficients)=>expression(c).replaceAll("²","^2").replaceAll("³","^3").replaceAll("−","-");
const families:Coefficients[]=[[0,1,-2,3],[0,-1,3,0],[1,0,-1,2],[0,1,0,1],[1,0,-3,0]];
const curves:Curve[]=families.map(c=>({
  ...polynomial(c),tex:polyTex(c),rule:polyTex([0,3*c[0],2*c[1],c[2]])
}));
const waves:Curve[]=[
  {tex:"\\sin x",rule:"\\cos x",value:Math.sin,slope:Math.cos},
  {tex:"\\cos x",rule:"-\\sin x",value:Math.cos,slope:x=>-Math.sin(x)},
  {tex:"\\sin(2x)",rule:"2\\cos(2x)",value:x=>Math.sin(2*x),slope:x=>2*Math.cos(2*x)}
];
const mixed:Curve[]=[
  {tex:"e^{2x}",rule:"2e^{2x}",value:x=>Math.exp(2*x),slope:x=>2*Math.exp(2*x)},
  {tex:"\\ln(x+3)",rule:"\\frac{1}{x+3}",value:x=>Math.log(x+3),slope:x=>1/(x+3)},
  {tex:"xe^x",rule:"(x+1)e^x",value:x=>x*Math.exp(x),slope:x=>(x+1)*Math.exp(x)},
  {tex:"\\frac{1}{x+3}",rule:"\\frac{-1}{(x+3)^2}",value:x=>1/(x+3),slope:x=>-1/(x+3)**2},
  {tex:"\\frac{x+1}{x+3}",rule:"\\frac{2}{(x+3)^2}",value:x=>(x+1)/(x+3),slope:x=>2/(x+3)**2}
];
const clean=(z:number)=>Math.abs(z)<1e-11?0:z;

export function contactTrial(model:AmTangentNormalsModel,v:number[]){
  const [k,i]=v,view=v.at(-1)!,zoom=v.at(-2)!,line=v.at(-3)!;
  const hunt=model==="amParallelHunt",wave=model==="amWaveContacts",mix=model==="amMixedContacts";
  const list=wave?waves:mix?mixed:curves,curve=list[i-1];
  const a=wave?radians12(k):k/2,b=clean(curve.value(a)),m=clean(curve.slope(a));
  const n=m===0?null:-1/m,c=clean(b-m*a),d=n===null?null:clean(b-n*a);
  const input=wave?radLabel(k):decimal(a);
  const target=hunt?v[2]:null,match=target!==null&&Math.abs(target-m)<1e-10;
  const title=hunt?"Target gradient "+decimal(v[2]):line===0?"Tangent at P":line===2?"Normal at P":"Tangent and normal at P";
  const guide=hunt?"The dotted guide through P has the target gradient. Match it with the solid tangent and check for other solutions.":
    wave?"Use radians. Stop at a peak and compare the two lines. Zoom in and check the right angle.":
    mix?"Find the height before the slope. Check the tangent and the normal against the same point.":
    model==="amVerticalNormals"?"Find a horizontal tangent. The normal through that point is vertical. Compare its equation with the input.":
    model==="amNormalRotate"?"Compare the directions on equal scales. The dashed normal makes a right angle with the solid tangent.":
    "Keep P on the curve and follow the solid tangent. Read both its gradient and its intercept.";
  const report="Tangent gradient "+decimal(m)+" · intercept "+decimal(c)+" · "+
    (n===null?"vertical normal x = "+input:"normal gradient "+decimal(n)+" · intercept "+decimal(d!))+
    (hunt?(match?" · target matched":" · different gradients"):"");
  const gap=mix&&[2,4,5].includes(i)?-3:null;
  const unit=Math.hypot(1,m),dx=1/unit,dy=-m/unit;
  return {k,i,view,line,zoom,hunt,wave,mix,target,match,title,guide,report,input,curve,a,b,m,n,c,d,dx,dy,gap,
    count:list.length,span:wave?6:4};
}

const probe:Limit=["Half steps",-4,4,1],family:Limit=["Curve",1,curves.length,1];
const style:Limit[]=[["Lines",0,2,1],["Zoom",0,1,1],["View",0,2,1]];
export const amTangentNormalsLabs:Record<AmTangentNormalsModel,Activity>={
  amTangentBuild:{
    title:"Build a tangent at P",fields:[probe,family,...style],
    guide:["Move P and read its coordinates.","Choose a gradient from the derivative. Use the point to find the intercept.",
      "Zoom in. Compare the curve with its tangent near P."],
    result:v=>contactTrial("amTangentBuild",v).report
  },
  amNormalRotate:{
    title:"Rotate the line by a right angle",fields:[probe,family,...style],
    guide:["Predict the sign of the normal gradient.","Compare the two lines and the right-angle mark.",
      "Check that both equations pass through P."],
    result:v=>contactTrial("amNormalRotate",v).report
  },
  amVerticalNormals:{
    title:"Find a vertical normal",fields:[probe,family,...style],
    guide:["Follow a moving point towards a flat tangent.","Read the x coordinate of the vertical normal.",
      "Move one step either side. Compare the signs of the normal gradients."],
    result:v=>contactTrial("amVerticalNormals",v).report
  },
  amParallelHunt:{
    title:"Hunt for a parallel tangent",fields:[probe,family,["Target gradient",-4,9,1],...style],
    guide:["Convert any given normal gradient into a target tangent gradient.",
      "Move P until the line directions agree.","Look for a second solution and verify both by differentiation."],
    result:v=>contactTrial("amParallelHunt",v).report
  },
  amWaveContacts:{
    title:"Place lines on a wave",fields:[["Twelfths of π",-6,6,1],["Curve",1,waves.length,1],...style],
    guide:["Check the exact angle in radians.","Move between a crossing and a crest.",
      "Double the angle inside sine and find the new vertical normals."],
    result:v=>contactTrial("amWaveContacts",v).report
  },
  amMixedContacts:{
    title:"Switch between curve families",fields:[probe,["Curve",1,mixed.length,1],...style],
    guide:["Choose the appropriate derivative rule.","Use the same P for both line equations.",
      "Locate the horizontal tangent on the product of x and the exponential."],
    result:v=>contactTrial("amMixedContacts",v).report
  }
};
export const isAmTangentNormalsModel=(key:string):key is AmTangentNormalsModel=>Object.hasOwn(amTangentNormalsLabs,key);
