import type {Activity} from "./public-activities";
import {integralStudy} from "./public-fp2-integral-plot";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2IntegratingInversesModel="fp2IntegratingInversesAngles"|"fp2IntegratingInversesRadicals"|"fp2IntegratingInversesRatios"|"fp2IntegratingInversesParts"|"fp2IntegratingInversesHalf";
export function mixedIntegralTrial(model:FP2IntegratingInversesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const {asin,acos,asinh,acosh,atan,atanh,sqrt,exp,sin,cos,tan}=Math;
  if(model==="fp2IntegratingInversesAngles"){
    return integralStudy({title:"Complementary angles",formula:j?"f(x)=\\cos^{-1}x":"f(x)=\\sin^{-1}x",
      guide:"Use steps of one fifth. Add the two areas at the same input. Compare with a rectangle of height half pi.",
      hint:"The two inverse angles are complementary. Their primitive formulas contain opposite radical terms which cancel.",
      bridge:j?"F=x\\cos^{-1}x-\\sqrt{1-x^2}":"F=x\\sin^{-1}x+\\sqrt{1-x^2}",
      a:0,b:i/5,hi:.8,f:j?acos:asin,F:x=>j?x*acos(x)-sqrt(1-x*x):x*asin(x)+sqrt(1-x*x)});
  }
  if(model==="fp2IntegratingInversesRadicals"){
    const h=j?acosh:asinh;
    return integralStudy({title:"Two positive radicals",formula:j?"f(x)=\\cosh^{-1}x":"f(x)=\\sinh^{-1}x",
      guide:"The interval starts at five quarters. Advance by quarters. Both inverses exist here. Compare the two corrections at each endpoint.",
      hint:"Differentiate the inverse in integration by parts. In both cases the remaining integral gives a radical with a positive derivative.",
      bridge:j?"F=x\\cosh^{-1}x-\\sqrt{x^2-1}":"F=x\\sinh^{-1}x-\\sqrt{x^2+1}",
      a:1.25,b:1.25+i/4,hi:2.5,f:h,F:x=>x*h(x)-sqrt(x*x+(j?-1:1))});
  }
  if(model==="fp2IntegratingInversesRatios"){
    const h=j?atanh:atan,k=j?-1:1;
    return integralStudy({title:"Logarithmic corrections",formula:j?"f(x)=\\tanh^{-1}x":"f(x)=\\tan^{-1}x",
      guide:"Change the input in fifths. Inspect the rapidly growing inverse hyperbolic tangent. Both integrals start at zero.",
      hint:"The logarithm changes sign in the primitive because differentiating one minus the square introduces a negative factor.",
      bridge:j?"F=x\\tanh^{-1}x+\\tfrac12\\ln(1-x^2)":"F=x\\tan^{-1}x-\\tfrac12\\ln(1+x^2)",
      a:0,b:i/5,hi:.8,f:h,F:x=>x*h(x)-k*Math.log1p(k*x*x)/2});
  }
  if(model==="fp2IntegratingInversesParts"){
    return integralStudy({title:"A returning integral",formula:j?"f(x)=e^x\\cos x":"f(x)=e^x\\sin x",
      guide:"Move b in quarter radians. After integrating twice by parts, add the two integral values and check against the endpoint product.",
      hint:"The sum of the two integrands is the derivative of the exponential times sine. For either primitive separately, keep the lower endpoint contribution.",
      bridge:j?"F=e^x(\\sin x+\\cos x)/2":"F=e^x(\\sin x-\\cos x)/2",
      a:0,b:i/4,hi:1.5,f:x=>exp(x)*(j?cos(x):sin(x)),F:x=>exp(x)*(sin(x)+(j?1:-1)*cos(x))/2});
  }
  const b=i*Math.PI/12;
  return integralStudy({title:"A half-angle change",formula:j?"u=\\tan(x/2),\\quad g(u)=2/(3+u^2)":"f(x)=1/(2+\\cos x)",
    guide:"Use steps of pi over twelve in x. Switch to the rational integrand. The interval changes but the integral stays fixed.",
    hint:"Substitute both the cosine formula and the differential. Their common factor cancels before the final inverse tangent integral.",
    bridge:"dx=2\\,du/(1+u^2)",variable:j?"u":"x",
    a:0,b:j?tan(b/2):b,hi:j?1:Math.PI/2,f:j?u=>2/(3+u*u):x=>1/(2+cos(x)),F:x=>2*atan((j?x:tan(x/2))/sqrt(3))/sqrt(3)});
}
function lab(key:FP2IntegratingInversesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>mixedIntegralTrial(key,v).report};
}
export const fp2IntegratingInversesLabs:Record<FP2IntegratingInversesModel,Activity>={
  fp2IntegratingInversesAngles:lab("fp2IntegratingInversesAngles","Integrate a principal angle",[["step",1,4,1],["Use inverse cosine",0,1,1],["View",0,2,1]],[
    "Choose the inverse.","Read the endpoint values.","Compare the area sum."
  ]),
  fp2IntegratingInversesRadicals:lab("fp2IntegratingInversesRadicals","Match a radical derivative",[["step",1,5,1],["Use inverse hyperbolic cosine",0,1,1],["View",0,2,1]],[
    "Compare two domains.","Look for a product derivative.","Account for the lower bound."
  ]),
  fp2IntegratingInversesRatios:lab("fp2IntegratingInversesRatios","Use a logarithmic correction",[["step",1,4,1],["Use inverse hyperbolic tangent",0,1,1],["View",0,2,1]],[
    "Select a common input.","Compare denominators.","Check the logarithmic signs."
  ]),
  fp2IntegratingInversesParts:lab("fp2IntegratingInversesParts","Recover the original integral",[["step",1,6,1],["Replace sine by cosine",0,1,1],["View",0,2,1]],[
    "Apply parts twice.","Compare the endpoint products.","Check the constant at zero."
  ]),
  fp2IntegratingInversesHalf:lab("fp2IntegratingInversesHalf","Transform a half angle",[["step",1,6,1],["Show the transformed integral",0,1,1],["View",0,2,1]],[
    "Change the angle.","Switch to a rational function.","Compare the areas."
  ])
};
export const isFP2IntegratingInversesModel=(key:string):key is FP2IntegratingInversesModel=>Object.hasOwn(fp2IntegratingInversesLabs,key);
