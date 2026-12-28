import type {Activity} from "./public-activities";
import {slopeRead as read} from "./public-p3-elementary-derivatives-tools";

export type P3SignLimitsModel="p3DoubleTouch"|"p3SplitPole"|"p3CrossingCount"|"p3MissingPoint"|"p3FlatCross";

export function signLimitTrial(model:P3SignLimitsModel,values:number[]){
  const [probe,i,j,view]=values,r=(probe+1)/4,a=j-r,b=j+r;
  const touch=model==="p3DoubleTouch",pole=model==="p3SplitPole",many=model==="p3CrossingCount",hole=model==="p3MissingPoint";
  const excluded=pole||hole,continuous=!excluded||a>0;
  const expr=touch?i?"x^2+1":"x^2":pole?i?"\\frac1x-1":"\\frac1x":many?i?"x(x^2-1)":"x^2-1":
    hole?i?"\\frac{x(x-1)}{x}":"\\frac{x^2}{x}":i?"x^4":"x^3";
  const f=(x:number)=>excluded&&x===0?null:touch?x*x+i:pole?1/x-i:many?(i?x:1)*(x*x-1):hole?x-i:x**(3+i);
  const roots=touch?i?[]:[0]:excluded?i?[1]:[]:many?i?[-1,0,1]:[-1,1]:[0];
  const fa=f(a),fb=f(b),interior=roots.filter(x=>a<x&&x<b),endpoint=fa===0||fb===0;
  const opposite=fa!==null&&fb!==null&&fa*fb<0,proven=continuous&&opposite;
  const value=(x:number|null)=>x===null?"not defined":read(x);
  const title=touch?"Can a root hide in plain sight?":pole?"Separate the two branches":
    many?"Count crossings in the interval":hole?"Keep the excluded input":"Flat at zero";
  const hint=touch?"At the minimum, the square reaches zero. Lifting the whole curve by 1 removes the root without reversing either end sign on a symmetric interval.":
    pole?"Zero is excluded. Even with opposite signs, an interval containing the vertical asymptote fails the continuity check.":
    many?"Factor the polynomial and count each different root strictly between the two endpoints. An endpoint needs a separate record.":
    hole?"The open circle is missing from the graph. Cancelling a factor leaves the original restriction in place.":
    "The derivative vanishes at zero for both powers. Check a negative input to see which graph passes through the axis.";
  const caption=!continuous?"Continuity fails":endpoint?"Endpoint root":proven?"Interior root guaranteed":"Signs inconclusive";
  const report="f("+read(a)+") = "+value(fa)+". f("+read(b)+") = "+value(fb)+". "+caption+". Interior roots: "+interior.length+".";
  return {probe,i,j,view,a,b,r,pole,hole,f,fa,fb,value,expr,excluded,continuous,interior,endpoint,opposite,proven,title,hint,caption,report};
}
function lab(model:P3SignLimitsModel,title:string,variant:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Radius step",0,8,1],[variant,0,1,1],["Centre at 1",0,1,1],["View",0,2,1]],guide,
    result:v=>signLimitTrial(model,v).report};
}
export const p3SignLimitsLabs:Record<P3SignLimitsModel,Activity>={
  p3DoubleTouch:lab("p3DoubleTouch","Touch or miss the axis","Lift by 1",[
    "Try a bracket centred on zero.","Lift the curve.","Compare the endpoint signs with the number of roots."
  ]),
  p3SplitPole:lab("p3SplitPole","Look across a vertical asymptote","Subtract 1",[
    "Compare signs on opposite branches.","Subtract 1 from the function.","Centre on 1 and shrink the radius below 1."
  ]),
  p3CrossingCount:lab("p3CrossingCount","See a hidden pair","Multiply by x",[
    "Widen the interval until it contains both roots.","Multiply the function by x.","Find an interval containing only the middle crossing."
  ]),
  p3MissingPoint:lab("p3MissingPoint","Exclude an input after cancelling","Shift line down",[
    "Inspect the open circle.","Name the input missing from the domain.","Shift the line and find a genuine zero."
  ]),
  p3FlatCross:lab("p3FlatCross","Compare two stationary points","Fourth power",[
    "Watch the values around zero.","Switch from a cube to a fourth power.","Explain the difference using the parity of the power."
  ])
};
export const isP3SignLimitsModel=(key:string):key is P3SignLimitsModel=>Object.hasOwn(p3SignLimitsLabs,key);
