import type {Activity} from "./public-activities";

export type P3RateFamiliesModel="p3ConstantFamily"|"p3ExpPrimitive"|"p3LogPrimitive"|"p3WaveRateFamily"|"p3EndpointRise";
export const familyText=(v:number)=>String(Number(v.toFixed(4)));

export function familyTrial(model:P3RateFamiliesModel,values:number[]){
  const [probe,c,j,view]=values,poly=model==="p3ConstantFamily",exp=model==="p3ExpPrimitive",
    log=model==="p3LogPrimitive",wave=model==="p3WaveRateFamily",rise=model==="p3EndpointRise";
  const factor=j?-2:2,shift=j?-4:4,a=j?1:-1;
  const radius=exp?1:wave?2:3,limit=poly||exp?12:log?9:wave?4:15;
  const x=(probe-4)*(exp?0.25:wave?Math.PI/8:.5);
  const base=(v:number)=>poly?(j?v**3:v**2):
    exp?2/factor*Math.exp(factor*v):log?3*Math.log(Math.abs(v+shift)):
    wave?(j?-Math.cos(2*v):Math.sin(2*v)):3*v-v*v;
  const rate=(v:number)=>poly?(j?3*v*v:2*v):exp?2*Math.exp(factor*v):log?3/(v+shift):
    wave?2*(j?Math.sin(2*v):Math.cos(2*v)):3-2*v;
  const f=(v:number)=>base(v)+c,y=f(x),m=rate(x),delta=y-f(a);
  const derivative=poly?(j?"3x^2":"2x"):exp?"2\\mathrm e^{"+factor+"x}":
    log?"\\frac{3}{x"+(j?"-":"+")+"4}":wave?(j?"2\\sin(2x)":"2\\cos(2x)"):"3-2x";
  const primitive=poly?(j?"x^3":"x^2"):exp?(j?"-":"")+"\\mathrm e^{"+factor+"x}":
    log?"3\\ln|x"+(j?"-":"+")+"4|":wave?(j?"-\\cos(2x)":"\\sin(2x)"):"3x-x^2";
  const title=poly?"Slide a solution curve":exp?"Reverse an exponential factor":log?"Stay on one log branch":
    wave?"Track a trigonometric gradient":"Compare two values";
  const hint=poly?"Keep x fixed and change C. Compare the height and the slope of the tangent.":
    exp?"Divide by the coefficient in the exponent, including its sign. The gradient is positive in both models.":
    log?"The denominator has a fixed sign in this window. The absolute value keeps the logarithm defined on either side of the excluded point.":
    wave?"Work in radians. Check the factor of two and the sign by differentiating.":
    "Use the difference between the moving point and the point at a. Test the effect of changing C on this difference.";
  const caption="x = "+familyText(x)+" · y = "+familyText(y);
  const report="C = "+c+". "+caption+". "+(rise?"a = "+a+". Change = "+familyText(delta)+".":"Gradient = "+familyText(m)+".");
  return {probe,c,j,view,poly,exp,log,wave,rise,a,x,y,m,delta,radius,limit,base,f,rate,derivative,primitive,title,hint,caption,report};
}
function lab(model:P3RateFamiliesModel,title:string,other:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Position",0,8,1],["Constant",-2,2,1],[other,0,1,1],["View",0,2,1]],guide,
    result:v=>familyTrial(model,v).report};
}
export const p3RateFamiliesLabs:Record<P3RateFamiliesModel,Activity>={
  p3ConstantFamily:lab("p3ConstantFamily","Move through a family","Cubic curve",[
    "Pick a value of x.","Raise the constant.","Compare the tangent before and after the shift."
  ]),
  p3ExpPrimitive:lab("p3ExpPrimitive","Reverse an exponential factor","Negative exponent factor",[
    "Set x to zero.","Compare the two curves at the same constant.","Use the gradient to check the minus sign."
  ]),
  p3LogPrimitive:lab("p3LogPrimitive","Explore logarithm branches","Use x minus 4",[
    "Check the sign of the denominator.","Compare slopes at zero.","Locate the excluded point outside the window."
  ]),
  p3WaveRateFamily:lab("p3WaveRateFamily","Check trigonometric signs","Sine rate",[
    "Start at x equal to zero.","Change the rate to a sine.","Move to a turning point and vary the constant."
  ]),
  p3EndpointRise:lab("p3EndpointRise","Measure a change in height","Start at 1",[
    "Choose the second point.","Calculate the signed change in height.","Change C and compare the difference."
  ])
};
export const isP3RateFamiliesModel=(key:string):key is P3RateFamiliesModel=>Object.hasOwn(p3RateFamiliesLabs,key);
