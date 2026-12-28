import type {Activity} from "./public-activities";

export type P3InitialConditionsModel="p3ICAnchor"|"p3ICMultiplier"|"p3ICBranch"|"p3ICInterval"|"p3ICVerify";
export const initialText=(v:number)=>String(Number(v.toFixed(4)));

export function initialTrial(model:P3InitialConditionsModel,values:number[]){
  const [probe,i,j,view]=values,anchor=model==="p3ICAnchor",multiplier=model==="p3ICMultiplier",
    branch=model==="p3ICBranch",interval=model==="p3ICInterval",verify=model==="p3ICVerify";
  const fit=anchor||multiplier,c=probe-4,x=c/2,sign=j?-1:1,pole=i?-1:1;
  const x0=anchor?(j?-1:1):multiplier?(j?0:2*Math.log(2)):interval?2*pole*j:0;
  const y0=anchor?(i?0:3):multiplier?(i?-2:2)*(j?1:2):branch?(i?1:5):interval?pole*sign:sign;
  const solution=(v:number)=>anchor?v*v+v+c:multiplier?c*Math.exp(v/2):
    branch?3+sign*Math.sqrt(4+v*v):verify?(i?2:1)*v*v+y0:1/(pole-v);
  const goal=anchor?y0-x0*x0-x0:multiplier?y0/Math.exp(x0/2):0;
  const matched=Math.abs(solution(x0)-y0)<1e-8;
  const defined=!interval||x!==pole,inside=defined&&(!interval||(x-pole)*(x0-pole)>0);
  const y=defined?solution(x):null,required=2*x,actual=(i?2:1)*required;
  const formula=anchor?"y=x^2+x+C":multiplier?"y=A\\mathrm e^{x/2}":
    branch?"y=3"+(j?"-":"+")+"\\sqrt{4+x^2}":interval?"y=\\frac1{"+pole+"-x}":
    "y="+(i?"2":"")+"x^2"+(j?"-":"+")+"1";
  const ode=anchor?"2x+1":multiplier?"\\frac y2":branch?"\\frac{x}{y-3}":interval?"y^2":"2x";
  const condition="y("+(multiplier&&!j?"2\\ln2":initialText(x0))+")="+y0;
  const title=anchor?"Fit an additive constant":multiplier?"Choose a signed multiplier":branch?"Which side of the centre?":
    interval?"Choose the interval":"Test the whole equation";
  const explanation=fit?"Drag to change "+(anchor?"C":"A")+". The marked target is fixed until you change the condition.":
    branch?"The dashed line is y = 3. Choose the sign of y − 3 using the marked point.":
    interval?"The solid branch contains the initial point. The vertical guide marks the excluded x value.":
    "Both candidates pass through the point. Compare the required and actual gradients as you move away.";
  const hint=anchor?"Subtract the value of the polynomial at the given x from the target height.":
    multiplier?"Divide the target by the positive exponential factor. The sign comes from the target.":
    branch?"Substitute x = 0 into the two formulas. Only one gives the required height.":
    interval?"Find where the denominator vanishes and stay on the same side as the initial point.":
    "Agreement at one x does not prove that two expressions for the derivative are identical.";
  const symbol=anchor?"C":"A";
  const side=x0<pole?"x < "+pole:"x > "+pole;
  const caption=fit?symbol+" = "+c:interval&&!defined?"x = "+pole+" · no finite value":
    "x = "+initialText(x)+" · y = "+initialText(y!);
  const report=fit?caption+". Trial height = "+initialText(solution(x0))+". Target = "+y0+". "+(matched?"Matched.":"Adjust the constant."):
    interval?"Interval "+side+". "+(!defined?"Undefined at the pole.":inside?"Inside the selected interval.":"On the other branch."):
    branch?"Trial y(0) = "+initialText(solution(0))+". Target = "+y0+". "+(matched?"Correct branch.":"Reverse the sign."):
    "Required gradient = "+initialText(required)+". Actual gradient = "+initialText(actual)+". "+
      (i?"Both curves meet the condition, but this candidate fails away from zero.":"The equation holds at every x.");
  const lower=fit?"Target height = "+y0:interval?"Initial x = "+x0:branch?"Target y(0) = "+y0:"Gradient required = "+initialText(required);
  return {probe,i,j,view,anchor,multiplier,branch,interval,verify,fit,c,x,sign,pole,x0,y0,solution,goal,matched,
    defined,inside,y,required,actual,formula,ode,condition,title,explanation,hint,caption,report,side,lower};
}
function lab(model:P3InitialConditionsModel,title:string,probe:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[probe,0,8,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,
    result:v=>initialTrial(model,v).report};
}
export const p3InitialConditionsLabs:Record<P3InitialConditionsModel,Activity>={
  p3ICAnchor:lab("p3ICAnchor","Fit the point","Constant step","Target zero","Use x = −1",[
    "Read the initial point.","Drag until the curve passes through it.","Move the target and calculate the new constant."
  ]),
  p3ICMultiplier:lab("p3ICMultiplier","Fit the exponential","Multiplier step","Negative target","Start at zero",[
    "Evaluate the exponential factor.","Try both signs for the multiplier.","Explain what the target sign tells you."
  ]),
  p3ICBranch:lab("p3ICBranch","Choose the sign","Position","Lower target","Minus sign",[
    "Read the centre line.","Compare the target with three.","Check the sign using the initial value."
  ]),
  p3ICInterval:lab("p3ICInterval","Stay on one interval","Position","Pole at −1","Other initial point",[
    "Locate the vertical guide.","Move the probe onto and beyond the guide.","Switch the initial point and identify the new interval."
  ]),
  p3ICVerify:lab("p3ICVerify","Test two candidates","Position","Double quadratic","Start at −1",[
    "Check the value at zero.","Compare both gradient rules away from zero.","Test whether the entire curve is a solution."
  ])
};
export const isP3InitialConditionsModel=(key:string):key is P3InitialConditionsModel=>Object.hasOwn(p3InitialConditionsLabs,key);
