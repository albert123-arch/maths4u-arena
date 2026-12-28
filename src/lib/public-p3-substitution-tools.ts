import type {Activity} from "./public-activities";
import {slopeRead as read} from "./public-p3-elementary-derivatives-tools";

export type P3SubstitutionModel="p3ScaleSub"|"p3LeftoverX"|"p3ReverseLimits"|"p3SineSub"|"p3RootSub";

export function substitutionTrial(model:P3SubstitutionModel,values:number[]){
  const [probe,i,j,view]=values,k=i+1,x=probe/8;
  const linear=model==="p3ScaleSub",shift=model==="p3LeftoverX",reverse=model==="p3ReverseLimits",wave=model==="p3SineSub";
  const u=(z:number)=>linear?1+k*z:shift?z+k:reverse?3-k*z:wave?i?Math.cos(z):Math.sin(z):Math.sqrt(1+k*z);
  const du=(z:number)=>linear?k:shift?1:reverse?-k:wave?i?-Math.sin(z):Math.cos(z):k/(2*u(z));
  const f=(z:number)=>linear?k*(1+k*z)**2:shift?z*(z+k):reverse?k/(3-k*z):wave?Math.sin(2*z):k*k*z/(2*Math.sqrt(1+k*z));
  const g=(w:number)=>linear?w*w:shift?w*(w-k):reverse?-1/w:wave?(i?-2:2)*w:w*w-1;
  const G=(w:number)=>linear?w**3/3:shift?w**3/3-k*w*w/2:reverse?-Math.log(w):wave?(i?-1:1)*w*w:w**3/3-w;
  const start=u(0),end=u(x),integral=G(end)-G(start),swapped=!!j,decreasing=reverse||(wave&&i===1);
  const a=swapped?start:0,b=swapped?end:x,curve=swapped?g:f;
  const lo=swapped?Math.min(start,u(1)):0,hi=swapped?Math.max(start,u(1)):1;
  const height=Math.max(...Array.from({length:101},(_,n)=>Math.abs(curve(lo+(hi-lo)*n/100))));
  const arg=k===1?"x":"2x",coef=k===1?"":"2";
  const substitution=linear?"1+"+arg:shift?"x+"+k:reverse?"3-"+arg:wave?i?"\\cos x":"\\sin x":"\\sqrt{1+"+arg+"}";
  const original=linear?coef+"(1+"+arg+")^2":shift?"x(x+"+k+")":reverse?"\\frac{"+k+"}{3-"+arg+"}":
    wave?"2\\sin x\\cos x":"\\frac{"+(i?"4":"")+"x}{2\\sqrt{1+"+arg+"}}";
  const transformed=linear?"u^2":shift?"(u-"+k+")u":reverse?"-\\frac1u":wave?i?"-2u":"2u":"u^2-1";
  const rate=linear?String(k):shift?"1":reverse?"-"+k:wave?i?"-\\sin x":"\\cos x":"\\frac{"+k+"}{2u}";
  const title=linear?"Track the scale factor":shift?"Replace the remaining x":reverse?"Follow the decreasing bounds":
    wave?"Two changes for the same area":"Cancel a square root";
  const hint=linear?"The factor outside the square is exactly the derivative of u. The interval also changes width.":
    shift?"Only the bracket becomes u. Subtract the shift to rewrite the remaining x.":
    reverse?"The transformed curve is negative, but the limits run from right to left. The two signs cancel.":
    wave?"Changing to cosine reverses the bounds and introduces a minus sign. Both substitutions give the same signed change.":
    "Square the substitution to recover x. The differential cancels the root, leaving a polynomial.";
  const axis=swapped?"u":"x",label=axis+" limits "+read(a)+" → "+read(b),caption="Integral = "+read(integral);
  const report=label+". "+caption+".";
  return {probe,i,j,view,k,x,u,du,f,g,G,a,b,start,end,curve,swapped,decreasing,lo,hi,height,integral,
    axis,substitution,original,transformed,rate,title,hint,label,caption,report};
}
function lab(model:P3SubstitutionModel,title:string,variant:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Upper eighths",0,8,1],[variant,0,1,1],["Use u",0,1,1],["View",0,2,1]],guide,
    result:v=>substitutionTrial(model,v).report};
}
export const p3SubstitutionLabs:Record<P3SubstitutionModel,Activity>={
  p3ScaleSub:lab("p3ScaleSub","Change the width of an interval","Double rate",[
    "Mark the two bounds in x.","Double the inner rate.","Switch to u and compare the width and height."
  ]),
  p3LeftoverX:lab("p3LeftoverX","Translate a product","Larger shift",[
    "Move the right endpoint.","Find the value of x in terms of u.","Switch variable and check where the new graph meets the axis."
  ]),
  p3ReverseLimits:lab("p3ReverseLimits","Reverse a pair of limits","Double rate",[
    "Estimate the sign in x.","Follow the arrow after changing variable.","Use the direction and the curve sign together."
  ]),
  p3SineSub:lab("p3SineSub","Choose sine or cosine","Cosine",[
    "Fix a positive upper bound in radians.","Compare the two sets of u limits.","Explain why the integral is identical."
  ]),
  p3RootSub:lab("p3RootSub","Unwrap the root","Double inner rate",[
    "Read the new lower bound.","Square the substitution and isolate x.","Check that the polynomial vanishes at the starting value."
  ])
};
export const isP3SubstitutionModel=(key:string):key is P3SubstitutionModel=>Object.hasOwn(p3SubstitutionLabs,key);
