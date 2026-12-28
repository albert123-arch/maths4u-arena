import type {Activity} from "./public-activities";
import {slopeRead as read} from "./public-p3-elementary-derivatives-tools";

export type P3IntegrateFractionsModel="p3TwoLogs"|"p3ScaledLogs"|"p3DoublePole"|"p3QuadraticSplit"|"p3QuotientFirst";

export function integrateFractionsTrial(model:P3IntegrateFractionsModel,values:number[]){
  const [probe,i,j,view]=values,x=probe/8,primitive=!!j,s=i?-1:1;
  const pair=model==="p3TwoLogs",scaled=model==="p3ScaledLogs",repeat=model==="p3DoublePole",quad=model==="p3QuadraticSplit";
  const f=(z:number)=>pair?1/(z+2)+s/(z+3):scaled?2/(2*z+3)+s/(z+2):
    repeat?1/(z+2)+s/(z+2)**2:quad?(2*z+s)/(z*z+1):1+s/((z+2)*(z+3));
  const F=(z:number)=>pair?Math.log(z+2)+s*Math.log(z+3):scaled?Math.log(2*z+3)+s*Math.log(z+2):
    repeat?Math.log(z+2)-s/(z+2):quad?Math.log(z*z+1)+s*Math.atan(z):z+s*Math.log((z+2)/(z+3));
  const sign=i?"-":"+",opposite=i?"+":"-";
  const expression=pair?"\\frac{"+(i?"1":"2x+5")+"}{(x+2)(x+3)}":scaled?"\\frac{"+(i?"1":"4x+7")+"}{(2x+3)(x+2)}":
    repeat?"\\frac{x+"+(i?1:3)+"}{(x+2)^2}":quad?"\\frac{2x"+sign+"1}{x^2+1}":
    "\\frac{x^2+5x+"+(i?5:7)+"}{(x+2)(x+3)}";
  const rewrite=pair?"\\frac1{x+2}"+sign+"\\frac1{x+3}":scaled?"\\frac2{2x+3}"+sign+"\\frac1{x+2}":
    repeat?"\\frac1{x+2}"+sign+"\\frac1{(x+2)^2}":quad?"\\frac{2x}{x^2+1}"+sign+"\\frac1{x^2+1}":
    "1"+sign+"\\frac1{x+2}"+opposite+"\\frac1{x+3}";
  const formula=pair?"\\ln(x+2)"+sign+"\\ln(x+3)":scaled?"\\ln(2x+3)"+sign+"\\ln(x+2)":
    repeat?"\\ln(x+2)"+opposite+"\\frac1{x+2}":quad?"\\ln(x^2+1)"+sign+"\\tan^{-1}x":
    "x"+sign+"\\ln\\frac{x+2}{x+3}";
  const title=pair?"Combine two logarithms":scaled?"Check a non-unit slope":repeat?"Inspect a repeated factor":
    quad?"Split a linear numerator":"Divide equal degrees first";
  const hint=pair?"Multiplying through by the denominator recovers the numerator. Test the two logarithm signs.":
    scaled?"The factor two in the first numerator cancels the inner rate when integrating.":
    repeat?"The simple term integrates to a logarithm. The squared denominator gives a reciprocal with the opposite sign.":
    quad?"The term with 2x integrates to a logarithm. The constant part contributes an inverse tangent.":
    "The quotient contributes x to the primitive. Only the remainder changes when you switch the sign.";
  const area=F(x)-F(0),rate=f(x),extent=pair?primitive?3:2:scaled?3:2;
  const label="x = "+read(x)+" · f(x) = "+read(rate),caption="Integral from 0 to x = "+read(area);
  const report=(primitive?"Primitive":"Integrand")+". "+label+". "+caption+".";
  return {probe,i,j,view,x,f,F,area,rate,primitive,extent,expression,rewrite,formula,title,hint,label,caption,report};
}
function lab(model:P3IntegrateFractionsModel,title:string,variant:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Eighth steps",-8,8,1],[variant,0,1,1],["Show primitive",0,1,1],["View",0,2,1]],guide,
    result:v=>integrateFractionsTrial(model,v).report};
}
export const p3IntegrateFractionsLabs:Record<P3IntegrateFractionsModel,Activity>={
  p3TwoLogs:lab("p3TwoLogs","Compare two simple fractions","Subtract second",[
    "Read the original numerator.","Subtract the second fraction instead of adding it.","Check how the two logarithms combine."
  ]),
  p3ScaledLogs:lab("p3ScaledLogs","Test a scaled denominator","Subtract second",[
    "Check the value at zero.","Inspect the first logarithm coefficient.","Differentiate it to recover the factor two."
  ]),
  p3DoublePole:lab("p3DoublePole","Isolate the reciprocal term","Subtract square term",[
    "Inspect the slope at the left endpoint.","Switch the sign of the squared term.","Locate a horizontal tangent to the new primitive."
  ]),
  p3QuadraticSplit:lab("p3QuadraticSplit","Separate two primitive types","Subtract constant",[
    "Read the value at zero.","Change only the constant in the numerator.","Find the input where the new primitive is stationary."
  ]),
  p3QuotientFirst:lab("p3QuotientFirst","Locate the constant quotient","Negative remainder",[
    "Compare the numerator with the expanded denominator.","Flip the remainder.","Check that the mean of the two rates is one."
  ])
};
export const isP3IntegrateFractionsModel=(key:string):key is P3IntegrateFractionsModel=>Object.hasOwn(p3IntegrateFractionsLabs,key);
