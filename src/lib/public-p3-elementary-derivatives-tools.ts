import type {Activity} from "./public-activities";

export type P3ElementaryDerivativesModel="p3ExpGradient"|"p3LogGradient"|"p3WaveGradient"|"p3TanGradient"|"p3ChainGradient";
export const slopeRead=(v:number|null)=>v===null?"outside domain":String(Number(v.toFixed(4)));
const coeff=(a:number)=>a===1?"":a===-1?"-":String(a);
const rates=[1,2,-1,-2];
const offset=(a:number)=>a===0?"":a>0?"+"+a:String(a);

export function elementaryDerivativesTrial(model:P3ElementaryDerivativesModel,values:number[]){
  const exp=model==="p3ExpGradient",log=model==="p3LogGradient",wave=model==="p3WaveGradient",
    tan=model==="p3TanGradient",chain=model==="p3ChainGradient";
  const [probe,i,j,view]=values,k=chain?1:rates[i],a=coeff(k),b=log?j:0;
  const inverse=tan&&j===1,cosine=wave&&j===1;
  const angle=wave||tan,x=angle?probe*Math.PI/12:probe/4,h=2**(-1-j);
  const inner=(v:number)=>chain?v*v+1:k*v+b;
  const outer=(u:number)=>exp?Math.exp(u):log?u>0?Math.log(u):null:
    wave?cosine?Math.cos(u):Math.sin(u):tan?inverse?Math.atan(u):Math.abs(Math.cos(u))<1e-9?null:Math.tan(u):
    j===0?Math.log(u):j===1?Math.sin(u):Math.atan(u);
  const rate=(u:number)=>exp?Math.exp(u):log?u>0?1/u:null:
    wave?cosine?-Math.sin(u):Math.cos(u):tan?inverse?1/(1+u*u):Math.abs(Math.cos(u))<1e-9?null:1/Math.cos(u)**2:
    j===0?1/u:j===1?Math.cos(u):1/(1+u*u);
  const value=(v:number)=>outer(inner(v)),inside=(v:number)=>chain?2*v:k;
  const gradient=(v:number)=>{
    const r=rate(inner(v));
    return r===null?null:inside(v)*r;
  };
  const u=inner(x),y=value(x),m=gradient(x),du=inside(x),dy=rate(u);
  const secant=exp?(value(x+h)!-y!)/h:0;
  const argument=chain?"x^2+1":a+"x"+offset(b);
  const expr=exp?"e^{"+argument+"}":log?"\\ln("+argument+")":wave?cosine?"\\cos("+argument+")":"\\sin("+argument+")":
    tan?(inverse?"\\arctan":"\\tan")+"("+argument+")":["\\ln","\\sin","\\arctan"][j]+"("+argument+")";
  const derivative=exp?a+expr:log?"\\frac{"+k+"}{"+argument+"}":wave?
    (cosine?coeff(-k)+"\\sin":a+"\\cos")+"("+argument+")":tan?
    inverse?"\\frac{"+k+"}{1+("+argument+")^2}":a+"\\sec^2("+argument+")":
    ["\\frac{2x}{x^2+1}","2x\\cos(x^2+1)","\\frac{2x}{1+(x^2+1)^2}"][j];
  const title=exp?"From chord to tangent":log?"Keep the log argument positive":
    wave?"Follow a wave and its slope":tan?"Check the input angle":"Multiply two local rates";
  const expression="y="+expr,formula="\\frac{dy}{dx}="+derivative;
  const caption="x = "+slopeRead(x)+(angle?" rad":"")+" · y = "+slopeRead(y);
  const label=m===null?"No tangent here":"Gradient = "+slopeRead(m);
  const report=label+". "+(exp?"Chord slope "+slopeRead(secant)+".":log?"Argument "+slopeRead(u)+".":
    "Inner rate "+slopeRead(du)+". Outer rate "+slopeRead(dy)+".");
  const hint=exp?"Reduce the horizontal step. Compare the chord slope with the tangent slope. Change the exponent to see the inner factor.":
    log?"Track the boundary where the argument vanishes. A negative argument is still excluded even if the derivative formula alone gives a number.":
    wave?"A horizontal tangent on the solid wave corresponds to zero on its derivative graph. Use radians.":
    tan?inverse?"The inverse tangent has a finite derivative for every real input.":
    "Tangent and its derivative require a non-zero cosine. A vertical asymptote has no tangent point.":
    "The outer rate is measured at the current inner value. Multiply it by the rate of change of the inner function.";
  return {exp,log,wave,tan,chain,probe,i,j,view,k,b,inverse,x,h,value,gradient,u,y,m,du,dy,secant,
    expression,formula,title,caption,label,report,hint};
}
function lab(model:P3ElementaryDerivativesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>elementaryDerivativesTrial(model,v).report};
}
const rate:Activity["fields"][number]=["Inner rate index",0,3,1];
const angle:Activity["fields"][number]=["Steps of π/12",-6,6,1];
export const p3ElementaryDerivativesLabs:Record<P3ElementaryDerivativesModel,Activity>={
  p3ExpGradient:lab("p3ExpGradient","Approach the tangent",[["Quarter steps",-4,4,1],rate,["Halvings",0,3,1]],[
    "Compare the chord with the tangent.","Halve the step while fixing x.","Reverse the sign of the inner rate."
  ]),
  p3LogGradient:lab("p3LogGradient","Check a logarithmic slope",[["Quarter steps",-8,8,1],rate,["Offset",-1,1,1]],[
    "Find the boundary.","Read a tangent on the allowed side.","Reverse the inner rate and compare the domains."
  ]),
  p3WaveGradient:lab("p3WaveGradient","Compare a wave and its derivative",[angle,rate,["Cosine",0,1,1]],[
    "Locate a horizontal tangent.","Check the derivative there.","Change the frequency and compare the largest slopes."
  ]),
  p3TanGradient:lab("p3TanGradient","Separate tangent from its inverse",[angle,rate,["Inverse tangent",0,1,1]],[
    "Check a pole in tangent.","Switch to inverse tangent at the same input.","Compare the slopes at zero."
  ]),
  p3ChainGradient:lab("p3ChainGradient","Track the inner and outer rates",[["Quarter steps",-8,8,1],["Rate display",0,1,1],["Outer function",0,2,1]],[
    "Compare opposite inputs.","Read the inner rate at zero.","Switch outer functions and compare the resulting gradients."
  ])
};
export const isP3ElementaryDerivativesModel=(key:string):key is P3ElementaryDerivativesModel=>Object.hasOwn(p3ElementaryDerivativesLabs,key);
