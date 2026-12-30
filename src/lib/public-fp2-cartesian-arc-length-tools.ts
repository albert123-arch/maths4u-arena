import type {Activity} from "./public-activities";
import {arcTrial} from "./public-fp2-arc";
import {point} from "./public-fp2-tangents";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2CartesianArcLengthModel="fp2CartesianArcLengthLine"|"fp2CartesianArcLengthPower"|"fp2CartesianArcLengthChain"|"fp2CartesianArcLengthParabola"|"fp2CartesianArcLengthCircle";
export function cartesianArcTrial(model:FP2CartesianArcLengthModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {cosh,sinh,sqrt,asinh,asin}=Math;
  if(model==="fp2CartesianArcLengthLine"){
    return arcTrial(i,{title:"A straight path",formula:j?"y=-3x/4":"y=3x/4",a:-4,b:4,
      fn:x=>point(x,(j?-3:3)*x/4),length:10,bridge:"ds/dx=\\sqrt{1+9/16}=5/4",
      guide:"Subdivide the path from minus four to four, then reverse the slope. Does the measured length change?",
      hint:"Every chord has the same direction as the line. Each horizontal unit contributes five quarters to the distance."});
  }
  if(model==="fp2CartesianArcLengthPower"){
    return arcTrial(i,{title:"Choose the easier axis",formula:j?"x=2y^{3/2}/3":"y=2x^{3/2}/3",a:0,b:3,
      fn:t=>j?point(2*t**1.5/3,t):point(t,2*t**1.5/3),length:14/3,
      bridge:j?"ds/dy=\\sqrt{1+y}":"ds/dx=\\sqrt{1+x}",
      guide:"Use the independent coordinate from zero to three. Exchange the axes to see why the two lengths agree.",
      hint:"The curves are reflections in the diagonal. Integrate with respect to the coordinate whose power is easiest to differentiate."});
  }
  if(model==="fp2CartesianArcLengthChain"){
    const a=j?2:1;
    return arcTrial(i,{title:"A hyperbolic profile",formula:j?"y=2\\cosh(x/2)-2":"y=\\cosh x-1",
      a:-2,b:2,fn:x=>point(x,a*(cosh(x/a)-1)),length:2*a*sinh(2/a),
      bridge:j?"ds/dx=\\cosh(x/2)":"ds/dx=\\cosh x",
      guide:"Keep the horizontal interval from minus two to two. The flatter profile has the same endpoint separation but a smaller length.",
      hint:"The radical simplifies using the difference of hyperbolic squares. The positive hyperbolic cosine gives the speed factor."});
  }
  if(model==="fp2CartesianArcLengthParabola"){
    const a=j?2:1;
    return arcTrial(i,{title:"A quadratic profile",formula:j?"y=x^2/4":"y=x^2/2",
      a:-2,b:2,fn:x=>point(x,x*x/(2*a)),length:2*sqrt(1+4/(a*a))+a*asinh(2/a),
      bridge:j?"x=2\\sinh u":"x=\\sinh u",
      guide:"Fix the horizontal interval from minus two to two. Compare the shortfall for each shape when the partition doubles.",
      hint:"The square root of a sum of squares suggests a hyperbolic substitution. Doubling the half-interval integral uses symmetry."});
  }
  return arcTrial(i,{title:"A circular cross-check",formula:j?"y=-\\sqrt{16-x^2}":"y=\\sqrt{16-x^2}",
    a:-3,b:3,fn:x=>point(x,(j?-1:1)*sqrt(16-x*x)),length:8*asin(.75),
    bridge:"ds/dx=4/\\sqrt{16-x^2}",
    guide:"Reflect the arc between minus three and three. The chords have equal horizontal widths, which need not give equal arc lengths.",
    hint:"The integral gives the radius multiplied by the central angle. A reflection reverses the derivative sign without changing its square."});
}
function lab(key:FP2CartesianArcLengthModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>cartesianArcTrial(key,v).report};
}
export const fp2CartesianArcLengthLabs:Record<FP2CartesianArcLengthModel,Activity>={
  fp2CartesianArcLengthLine:lab("fp2CartesianArcLengthLine","Measure a straight segment",[["segments",1,8,1],["Reverse the slope",0,1,1],["View",0,2,1]],[
    "Start with one chord.","Refine the partition.","Compare with the exact arc length."
  ]),
  fp2CartesianArcLengthPower:lab("fp2CartesianArcLengthPower","Change the independent variable",[["segments",1,8,1],["Interchange the axes",0,1,1],["View",0,2,1]],[
    "Start with one chord.","Refine the partition.","Compare with the exact arc length."
  ]),
  fp2CartesianArcLengthChain:lab("fp2CartesianArcLengthChain","Measure a hanging curve",[["segments",1,8,1],["Stretch the curve",0,1,1],["View",0,2,1]],[
    "Start with one chord.","Refine the partition.","Compare with the exact arc length."
  ]),
  fp2CartesianArcLengthParabola:lab("fp2CartesianArcLengthParabola","Refine a parabolic arc",[["segments",1,8,1],["Halve the height",0,1,1],["View",0,2,1]],[
    "Start with one chord.","Refine the partition.","Compare with the exact arc length."
  ]),
  fp2CartesianArcLengthCircle:lab("fp2CartesianArcLengthCircle","Measure a circular arc",[["segments",1,8,1],["Reflect the arc",0,1,1],["View",0,2,1]],[
    "Start with one chord.","Refine the partition.","Compare with the exact arc length."
  ])
};
export const isFP2CartesianArcLengthModel=(key:string):key is FP2CartesianArcLengthModel=>Object.hasOwn(fp2CartesianArcLengthLabs,key);
