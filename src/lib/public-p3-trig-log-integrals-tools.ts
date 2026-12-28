import type {Activity} from "./public-activities";
import {slopeRead as read} from "./public-p3-elementary-derivatives-tools";

export type P3TrigLogIntegralsModel="p3SquareWave"|"p3DoubleProduct"|"p3LogMatch"|"p3TanIntegral"|"p3LogBranch";

export function trigLogIntegralsTrial(model:P3TrigLogIntegralsModel,values:number[]){
  const [probe,i,j,view]=values,x=probe/8,primitive=!!j;
  const square=model==="p3SquareWave",product=model==="p3DoubleProduct",log=model==="p3LogMatch",tangent=model==="p3TanIntegral";
  const k=i?2:1,sign=i?1:-1,shift=i?-2:2;
  const f=(z:number)=>square?(i?Math.cos(z):Math.sin(z))**2:product?Math.sin(k*z)*Math.cos(k*z):
    log?2*z/(z*z+k):tangent?Math.tan(z/k):2*z/(z*z+shift);
  const F=(z:number)=>square?z/2+sign*Math.sin(2*z)/4:product?-(Math.cos(2*k*z))/(4*k):
    log?Math.log(z*z+k):tangent?-k*Math.log(Math.cos(z/k)):Math.log(Math.abs(z*z+shift));
  const expression=square?i?"\\cos^2 x":"\\sin^2 x":product?i?"\\sin(2x)\\cos(2x)":"\\sin x\\cos x":
    log?"\\frac{2x}{x^2+"+k+"}":tangent?i?"\\tan(x/2)":"\\tan x":"\\frac{2x}{x^2"+(i?"-":"+")+"2}";
  const rewrite=square?"\\tfrac12"+(i?"+":"-")+"\\tfrac12\\cos(2x)":product?"\\tfrac12\\sin("+2*k+"x)":
    log?"D=x^2+"+k+",\\quad D'=2x":tangent?i?"D=\\cos(x/2),\\quad D'=-\\tfrac12\\sin(x/2)":
    "D=\\cos x,\\quad D'=-\\sin x":"D=x^2"+(i?"-":"+")+"2,\\quad D'=2x";
  const formula=square?"\\tfrac x2"+(i?"+":"-")+"\\tfrac14\\sin(2x)":product?"-\\frac{\\cos("+2*k+"x)}{"+4*k+"}":
    log?"\\ln(x^2+"+k+")":tangent?i?"-2\\ln|\\cos(x/2)|":"-\\ln|\\cos x|":"\\ln|x^2"+(i?"-":"+")+"2|";
  const title=square?"Reduce a squared wave":product?"Double the angle of a product":log?"Match a denominator rate":
    tangent?"Use the cosine denominator":"Keep a continuous branch";
  const hint=square?"Changing sine to cosine reverses the oscillating part. The constant part stays at one half.":
    product?"Doubling an angle gives a single sine. Divide by the new angle rate when integrating.":
    log?"Compare each numerator with the derivative of the whole denominator. Both denominators stay positive.":
    tangent?"Cosine stays positive on this interval. Its derivative supplies a minus sign and the angle rate.":
    "The whole interval lies between −1 and 1. Subtracting two instead of adding two keeps the denominator negative throughout.";
  const area=F(x)-F(0),rate=f(x),extent=square||product?1:log?primitive?1.2:1:tangent?primitive?1:2:primitive?1.2:2;
  const label="x = "+read(x)+" · f(x) = "+read(rate),caption="Integral from 0 to x = "+read(area);
  const report=(primitive?"Primitive":"Integrand")+". "+label+". "+caption+".";
  return {probe,i,j,view,x,f,F,area,rate,primitive,extent,expression,rewrite,formula,title,hint,label,caption,report};
}
function lab(model:P3TrigLogIntegralsModel,title:string,variant:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Eighth steps",-8,8,1],[variant,0,1,1],["Show primitive",0,1,1],["View",0,2,1]],guide,
    result:v=>trigLogIntegralsTrial(model,v).report};
}
export const p3TrigLogIntegralsLabs:Record<P3TrigLogIntegralsModel,Activity>={
  p3SquareWave:lab("p3SquareWave","Compare squared waves","Cosine square",[
    "Predict the height of each square at zero.","Keep the bound fixed and switch the wave.","Check that the two signed integrals sum to x."
  ]),
  p3DoubleProduct:lab("p3DoubleProduct","Double a product angle","Faster wave",[
    "Inspect the product at zero.","Double both angle rates.","Locate the change of sign inside the positive half of the window."
  ]),
  p3LogMatch:lab("p3LogMatch","Match the derivative of a quadratic","Add two",[
    "Evaluate the numerator at zero.","Keep the numerator and increase the denominator.","Compare the two changes in logarithmic height."
  ]),
  p3TanIntegral:lab("p3TanIntegral","Compare tangent scales","Half angle",[
    "Move the bound to one radian.","Change the angle rate.","Reverse the sign of the bound and explain the sign of the integral."
  ]),
  p3LogBranch:lab("p3LogBranch","Explore the middle branch","Subtract two",[
    "Find the sign of the denominator.","Change its constant term.","Explain the negative integral at the right endpoint."
  ])
};
export const isP3TrigLogIntegralsModel=(key:string):key is P3TrigLogIntegralsModel=>Object.hasOwn(p3TrigLogIntegralsLabs,key);
