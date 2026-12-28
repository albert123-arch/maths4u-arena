import type {Activity} from "./public-activities";
import {trigRead as read,trigValues} from "./public-p3-reciprocal-functions-tools";

export type P3CompoundAnglesModel="p3AngleTurn"|"p3SinePair"|"p3CosinePair"|"p3TangentPair"|"p3AngleShift";
export function compoundAnglesTrial(model:P3CompoundAnglesModel,values:number[]){
  const turn=model==="p3AngleTurn",sine=model==="p3SinePair",cosine=model==="p3CosinePair",
    tangent=model==="p3TangentPair",shift=model==="p3AngleShift";
  const [probe,j,minus]=values,view=values.at(-1)!,sign=minus?-1:1,op=minus?"-":"+",rev=minus?"+":"-";
  const A=15*probe,B=15*j,C=A+sign*B,a=trigValues(A),b=trigValues(B),c=trigValues(C);
  const wave:"cos"|"sin"=cosine||(shift&&values[3])?"cos":"sin";
  const first=a[wave]*b.cos,second=wave==="cos"?-sign*a.sin*b.sin:sign*a.cos*b.sin;
  const value=c[wave],available=a.tan!==null&&b.tan!==null;
  const u=available?1-sign*a.tan!*b.tan!:null,v=available?a.tan!+sign*b.tan!:null;
  const vertical=available&&c.tan===null;
  const title=turn?"Compose two rotations":sine?"Build a vertical coordinate":cosine?"Build a horizontal coordinate":
    tangent?"Check the tangent quotient":"Shift a wave";
  const arg="(A"+op+"B)";
  const expression=turn?"A"+op+"B="+C+"^\\circ":tangent?"\\tan"+arg+"=\\frac{\\tan A"+op+"\\tan B}{1"+rev+"\\tan A\\tan B}":
    wave==="sin"?"\\sin"+arg+"=\\sin A\\cos B"+op+"\\cos A\\sin B":"\\cos"+arg+"=\\cos A\\cos B"+rev+"\\sin A\\sin B";
  const formula=tangent?"\\tan"+arg+"=\\frac{\\sin"+arg+"}{\\cos"+arg+"}":turn?
    "(\\cos"+arg+",\\sin"+arg+")":"\\"+wave+arg+"\\approx "+read(value);
  const caption="A = "+A+"° · B = "+B+"° · "+(minus?"Difference":"Sum");
  const label=turn?"cos = "+read(c.cos)+" · sin = "+read(c.sin):
    tangent?!available?"An input tangent has no value":vertical?"Zero denominator":"tan = "+read(c.tan):
    wave+"("+C+"°) = "+read(value);
  const report="Combined angle "+C+"°. "+label+"."+(sine||cosine?" Signed terms "+read(first)+" and "+read(second)+".":
    tangent?" Direct tangent = "+read(c.tan)+".":"");
  const hint=turn?"The dashed radius starts at A. A positive turn goes anticlockwise. A negative one goes clockwise.":
    tangent?"Use horizontal displacement equal to the denominator and vertical displacement equal to the numerator. The slope is the quotient if the horizontal displacement is non-zero.":
    shift?"Adding B moves a feature left by B. Subtracting B moves it right. Compare the solid shifted wave with the dashed original.":
    "Read the first product on the upper track. The dashed segment continues by the signed second term. Check the total on the lower track.";
  return {probe,view,turn,sine,cosine,tangent,shift,sign,minus,A,B,C,a,b,c,wave,first,second,value,available,u,v,vertical,
    title,expression,formula,caption,label,report,hint};
}
function lab(model:P3CompoundAnglesModel,title:string,guide:Activity["guide"]):Activity{
  const fields:Activity["fields"]=[["A in 15° steps",0,24,1],["B in 15° steps",0,6,1],["Subtract",0,1,1]];
  if(model==="p3AngleShift")fields.push(["Cosine",0,1,1]);
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>compoundAnglesTrial(model,v).report};
}
export const p3CompoundAnglesLabs:Record<P3CompoundAnglesModel,Activity>={
  p3AngleTurn:lab("p3AngleTurn","Rotate a radius",["Locate the first angle.","Turn through B.","Reverse the turn and check the signs."]),
  p3SinePair:lab("p3SinePair","Combine the sine products",["Read the first product.","Add the signed second term.","Switch to a difference and compare the result."]),
  p3CosinePair:lab("p3CosinePair","Reverse the sign for cosine",["Locate the starting product.","Follow the signed change.","Compare a sum with a difference."]),
  p3TangentPair:lab("p3TangentPair","Test the denominator",["Check both tangent inputs.","Read the slope of the new ray.","Find a vertical ray and explain the missing value."]),
  p3AngleShift:lab("p3AngleShift","Graph a compound angle",["Compare the first peaks.","Change the direction of the shift.","Use a horizontal crossing to test a solution."])
};
export const isP3CompoundAnglesModel=(key:string):key is P3CompoundAnglesModel=>Object.hasOwn(p3CompoundAnglesLabs,key);
