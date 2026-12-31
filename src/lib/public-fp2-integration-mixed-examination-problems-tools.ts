import type {Activity} from "./public-activities";
import {display} from "./public-fp1-rational";
import {integralStudy} from "./public-fp2-integral-plot";
import {reduction} from "./public-fp2-reductions";
import {arcTrial} from "./public-fp2-arc";
import {rectangleStudy} from "./public-fp2-rectangles";
import type {surfaceTrial} from "./public-fp2-surfaces-of-revolution-tools";
export type FP2MixedIntegrationModel="fp2MixedIntegrationRoot"|"fp2MixedIntegrationPower"|"fp2MixedIntegrationChain"|"fp2MixedIntegrationShell"|"fp2MixedIntegrationLimit";

const end=2*Math.log(3);
const height=(x:number)=>2*Math.cosh(x/2);
export function mixedTrial(model:FP2MixedIntegrationModel,values:number[]){
  const [i,j]=values;
  if(model==="fp2MixedIntegrationRoot"){
    const upper=Math.asinh(i/3);
    return integralStudy({title:"Change the variable",formula:j?"x=3\\sinh u,\\quad g(u)=1":"f(x)=1/\\sqrt{9+x^2}",
      variable:j?"u":"x",a:0,b:j?upper:i,f:j?()=>1:x=>1/Math.hypot(3,x),F:j?u=>u:x=>Math.asinh(x/3),
      bridge:"\\int_0^b\\frac{dx}{\\sqrt{9+x^2}}=\\sinh^{-1}(b/3)",
      guide:"Choose the original upper limit in x. Transform the area into a rectangle in u.",
      hint:"The derivative cancels the radical. The new upper limit equals the area. Compare the numbers because the axes rescale."});
  }
  if(model==="fp2MixedIntegrationPower"){
    return reduction(i,j,{title:"Two consecutive powers",formula:n=>"I_{"+n+"}=\\int_0^1\\frac{x^{"+n+"}}{1+x}\\,dx",
      a:0,b:1,f:(x,n)=>x**n/(1+x),base:[Math.LN2],term:n=>1/n,factor:()=>-1,
      bridge:"I_n=1/n-I_{n-1}",
      guide:"Add the two shaded integrands algebraically. What disappears?",
      hint:"The numerator contains the factor one plus x. The integral of the remaining power is the reciprocal of the target index."});
  }
  if(model==="fp2MixedIntegrationChain"){
    return arcTrial(i,{title:"A suspended chain",formula:"y=2\\cosh(x/2)",a:j?-end:0,b:end,
      fn:x=>[x,height(x)],length:j?16/3:8/3,bridge:"ds=\\cosh(x/2)\\,dx",
      guide:"The right endpoint is twice the natural log of three. Extend the arc from its low point to include the reflected half.",
      hint:"The gradient is hyperbolic sine. Use the hyperbolic identity and take the positive root."});
  }
  if(model==="fp2MixedIntegrationShell"){
    const full=!!values[2],exact=full?"π(8 ln 3 + 160/9)":"π(4 ln 3 + 80/9)";
    const area=(full?4:2)*Math.PI*(end+Math.sinh(end));
    const point=(s:number):[number,number]=>{
      const x=full?end*(2*s-1):s*end;
      return [x,height(x)];
    };
    const [h,r]=point(j/8);
    return {title:"A flared shell",axis:"x",formula:"y=2\\cosh(x/2)",measure:"dS=4\\pi\\cosh^2(x/2)\\,dx",
      guide:"Start at the narrowest ring and follow the wall to twice the natural log of three. Add its reflection.",
      hint:"Each band has the same slant element as the chain. Its circumference increases as you move away from the centre.",
      point,h,r,rate:2*Math.PI*r,area,exact,report:"Curved area "+exact+" ≈ "+display(area)+" square units."
    } satisfies ReturnType<typeof surfaceTrial>;
  }
  return rectangleStudy(i,!!j,{title:"A limit from two bounds",formula:"f(x)=1/(2+x)^2,\\ 0\\le x\\le2",
    a:0,b:2,f:x=>1/(2+x)**2,area:.25,bridge:"U-L=3/(8n)",
    guide:"Follow the endpoint sums towards their common limit. Test the predicted gap after doubling the strip count.",
    hint:"The interval has width two. Multiply every height by two divided by n before simplifying the sum."});
}
function lab(key:FP2MixedIntegrationModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>mixedTrial(key,v).report};
}
export const fp2MixedIntegrationLabs:Record<FP2MixedIntegrationModel,Activity>={
  fp2MixedIntegrationRoot:lab("fp2MixedIntegrationRoot","Transform an area",[["endpoint",1,8,1],["Use the new variable",0,1,1],["View",0,2,1]],[
    "Set the upper x limit.","Change the variable.","Compare the two areas."
  ]),
  fp2MixedIntegrationPower:lab("fp2MixedIntegrationPower","A linked pair",[["index",1,10,1],["Show the preceding power",0,1,1],["View",0,2,1]],[
    "Set the target power.","Plot its predecessor.","Rebuild the integral from the base."
  ]),
  fp2MixedIntegrationChain:lab("fp2MixedIntegrationChain","Length of a hanging chain",[["segments",1,10,1],["Include the left arc",0,1,1],["View",0,2,1]],[
    "Set the number of chords.","Reflect the arc.","Compare with the exact length."
  ]),
  fp2MixedIntegrationShell:lab("fp2MixedIntegrationShell","Sweep the hanging chain",[["camera",0,12,1],["band",1,7,1],["Include the left wall",0,1,1],["View",0,2,1]],[
    "Change the viewpoint.","Move the band.","Compare a full shell with one half."
  ]),
  fp2MixedIntegrationLimit:lab("fp2MixedIntegrationLimit","A sum with shifted samples",[["strips",1,12,1],["Sample right endpoints",0,1,1],["View",0,2,1]],[
    "Partition the interval.","Switch endpoint.","Match the bound to the limiting integral."
  ])
};
export const isFP2MixedIntegrationModel=(key:string):key is FP2MixedIntegrationModel=>Object.hasOwn(fp2MixedIntegrationLabs,key);
