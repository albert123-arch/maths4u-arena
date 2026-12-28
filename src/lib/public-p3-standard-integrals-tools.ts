import type {Activity} from "./public-activities";
import {slopeRead as read} from "./public-p3-elementary-derivatives-tools";

export type P3StandardIntegralsModel="p3ExpArea"|"p3LinearLog"|"p3WavePrimitive"|"p3SecArea"|"p3ArcArea";

export function standardIntegralsTrial(model:P3StandardIntegralsModel,values:number[]){
  const [probe,i,j,view]=values,x=probe/8;
  const exponential=model==="p3ExpArea",log=model==="p3LinearLog",wave=model==="p3WavePrimitive",
    sec=model==="p3SecArea",arc=model==="p3ArcArea";
  const k=exponential?i?-2:2:log?i?-2:2:wave?2:sec?i?0.5:1:i?2:1;
  const f=(z:number)=>exponential?Math.exp(k*z):log?1/(z+k):wave?i?Math.cos(k*z):Math.sin(k*z):
    sec?1/Math.cos(k*z)**2:1/(z*z+k*k);
  const F=(z:number)=>exponential?Math.exp(k*z)/k:log?Math.log(Math.abs(z+k)):wave?i?Math.sin(k*z)/k:-Math.cos(k*z)/k:
    sec?Math.tan(k*z)/k:Math.atan(z/k)/k;
  const expression=exponential?"e^{"+k+"x}":log?"\\frac{1}{x"+(i?"-":"+")+"2}":wave?i?"\\cos(2x)":"\\sin(2x)":
    sec?i?"\\sec^2(x/2)":"\\sec^2 x":"\\frac{1}{x^2+"+k*k+"}";
  const formula=exponential?"e^{"+k+"x}/("+k+")":log?"\\ln|x"+(i?"-":"+")+"2|":wave?i?"\\sin(2x)/2":"-\\cos(2x)/2":
    sec?i?"2\\tan(x/2)":"\\tan x":i?"\\frac12\\tan^{-1}(x/2)":"\\tan^{-1}x";
  const title=exponential?"Reverse an exponential rate":log?"Stay on one side of the pole":wave?"Compare sine and cosine":
    sec?"Recover a tangent function":"Scale an inverse tangent";
  const hint=exponential?"Undo the signed coefficient of x. Changing its sign reverses the exponential trend.":
    log?"The absolute value keeps the logarithm real on each branch. The gradient on the negative branch stays negative.":
    wave?"The derivative of cosine contributes a minus sign. Both waves also contribute a factor of two.":
    sec?"Use radians. Differentiate the tangent with its inner rate to test the multiplier.":
    "Take the positive square root of the constant term. Use it in the argument and outside the inverse tangent.";
  const area=F(x)-F(0),rate=f(x),primitive=!!j;
  const label="x = "+read(x)+" · f(x) = "+read(rate),caption="Integral from 0 to x = "+read(area);
  const report=(primitive?"Primitive":"Integrand")+". "+label+". "+caption+".";
  const extent=exponential?primitive?4:8:log?primitive?1.2:1:wave?1:sec?primitive?2:4:1;
  return {probe,i,j,view,x,k,f,F,area,rate,primitive,extent,expression,formula,title,hint,label,caption,report,arc};
}
function lab(model:P3StandardIntegralsModel,title:string,variant:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Eighth steps",-8,8,1],[variant,0,1,1],["Show primitive",0,1,1],["View",0,2,1]],guide,
    result:v=>standardIntegralsTrial(model,v).report};
}
export const p3StandardIntegralsLabs:Record<P3StandardIntegralsModel,Activity>={
  p3ExpArea:lab("p3ExpArea","Undo exponential scaling","Decay",[
    "Move the upper bound to the right.","Change growth to decay.","Compare the accumulated integral with the rise in a primitive."
  ]),
  p3LinearLog:lab("p3LinearLog","Compare logarithm branches","Negative branch",[
    "Inspect the positive branch.","Change the sign of the denominator on the whole interval.","Reverse the bounds and explain the sign."
  ]),
  p3WavePrimitive:lab("p3WavePrimitive","Differentiate a wave backwards","Cosine",[
    "Compare the heights at opposite inputs.","Switch from sine to cosine.","Which integral from zero keeps the same value at opposite inputs?"
  ]),
  p3SecArea:lab("p3SecArea","Accumulate a squared secant","Half angle",[
    "Read the integral at one radian.","Halve the angle.","Test the new multiplier by comparing tangent slopes at zero."
  ]),
  p3ArcArea:lab("p3ArcArea","Scale an inverse tangent","Larger square",[
    "Check the height at zero.","Replace one by four in the denominator.","Read the slope of the new primitive at zero."
  ])
};
export const isP3StandardIntegralsModel=(key:string):key is P3StandardIntegralsModel=>Object.hasOwn(p3StandardIntegralsLabs,key);
