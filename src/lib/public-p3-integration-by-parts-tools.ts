import type {Activity} from "./public-activities";
import {slopeRead as read} from "./public-p3-elementary-derivatives-tools";

export type P3PartsModel="p3ExpProduct"|"p3TrigProduct"|"p3PartsTwice"|"p3LogProduct"|"p3InverseProduct";

export function partsTrial(model:P3PartsModel,values:number[]){
  const [probe,i,j,view]=values,k=i?-1:1,m=1+i;
  const wave=model==="p3TrigProduct",quad=model==="p3PartsTwice",log=model==="p3LogProduct",inv=model==="p3InverseProduct";
  const a=log?1:0,b=a+probe/4;
  const u=(x:number)=>log?Math.log(x):inv?Math.atan(m*x):quad?x*x:x;
  const du=(x:number)=>log?1/x:inv?m/(1+m*m*x*x):quad?2*x:1;
  const dv=(x:number)=>log?x**i:inv?x:wave?i?Math.cos(2*x):Math.sin(2*x):Math.exp(k*x);
  const v=(x:number)=>j+(log?x**m/m:inv?x*x/2:wave?(i?Math.sin(2*x):-Math.cos(2*x))/2:k*Math.exp(k*x));
  const R=(x:number)=>j*u(x)+(log?x**m/(m*m):inv?(m*x-Math.atan(m*x))/(2*m*m):
    wave?(i?-Math.cos(2*x):-Math.sin(2*x))/4:quad?2*(x-k)*Math.exp(k*x):Math.exp(k*x));
  const product=u(b)*v(b)-u(a)*v(a),remainder=R(b)-R(a),integral=product-remainder;
  const e=i?"e^{-x}":"e^x",power=i?"\\tfrac12 x^2":"x",arg=i?"2x":"x";
  const left=log?"\\ln x":inv?"\\tan^{-1}("+arg+")":quad?"x^2":"x";
  const right=log?i?"x":"1":inv?"x":wave?i?"\\cos 2x":"\\sin 2x":e;
  const primitive=(log?power:inv?"\\tfrac12x^2":wave?i?"\\tfrac12\\sin 2x":"-\\tfrac12\\cos 2x":i?"-"+e:e)+(j?"+1":"");
  const title=log?"Supply a missing factor":inv?"Reduce inverse tangent":wave?"Track both signs":quad?"Remove one power at a time":"Subtract the remaining integral";
  const hint=log?"The derivative of the logarithm cancels one power of x. Start at 1 so both endpoints are in the domain.":
    inv?"Differentiating inverse tangent leaves a rational function. Divide to separate a constant and a fraction.":
    wave?"The integral of sine introduces a minus sign. Both sine and cosine need a factor of one half here.":
    quad?"The first subtraction still involves x times an exponential. Use parts a second time for the middle bar.":
    "Differentiating x leaves 1. Integrate the exponential once more to get the middle bar.";
  const caption="Integral = "+read(integral);
  const report="Bounds "+a+" → "+b+". Product change = "+read(product)+". Remainder = "+read(remainder)+". "+caption+".";
  return {probe,i,j,view,u,du,dv,v,a,b,product,remainder,integral,left,right,primitive,title,hint,caption,report};
}
function lab(model:P3PartsModel,title:string,variant:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Span in quarters",0,8,1],[variant,0,1,1],["Add 1 to v",0,1,1],["View",0,2,1]],guide,
    result:v=>partsTrial(model,v).report};
}
export const p3PartsLabs:Record<P3PartsModel,Activity>={
  p3ExpProduct:lab("p3ExpProduct","Balance the two contributions","Decay",[
    "Set an endpoint above zero.","Compare growth and decay.","Add 1 to v. Predict the change in each bar."
  ]),
  p3TrigProduct:lab("p3TrigProduct","Integrate a rotating factor","Cosine",[
    "Use radians throughout.","Move the upper bound through 1.5.","Switch to cosine and find a negative integral."
  ]),
  p3PartsTwice:lab("p3PartsTwice","Reduce a quadratic","Decay",[
    "Identify the power left after one use of parts.","Try a decaying exponential.","Predict the sign after both reductions."
  ]),
  p3LogProduct:lab("p3LogProduct","Integrate a logarithm","Factor x",[
    "Start at x = 1.","Include an extra factor of x.","Compare the two answers at the same endpoint."
  ]),
  p3InverseProduct:lab("p3InverseProduct","Simplify an inverse function","Double rate",[
    "Integrate the factor x.","Double the argument of inverse tangent.","Shift the primitive and check the difference."
  ])
};
export const isP3PartsModel=(key:string):key is P3PartsModel=>Object.hasOwn(p3PartsLabs,key);
