import type {Activity} from "./public-activities";
import {origin as O,from,times,dot,length3,point,display as f,type V,type Scene} from "./public-p3-space";

export type FP1VectorBasicsModel="fp1TranslateEnds"|"fp1Normalise"|"fp1DotSign"|"fp1PerpendicularTest"|"fp1ScalarProjection";
export function foundationTrial(model:FP1VectorBasicsModel,values:number[]){
  const [,step,flag]=values,k=step-3,sign=flag?-1:1;
  const shift=model==="fp1TranslateEnds",unit=model==="fp1Normalise",test=model==="fp1PerpendicularTest",
    project=model==="fp1ScalarProjection";
  const a:V=shift?[k-1,2,-2]:unit?times(sign*(step+1),[1,-2,2]):test?[2,-1,1]:project?[k,2,1]:[1,1,0];
  const b:V=shift?[k+2,-2,1]:unit?times(1/length3(a),a):test?[1,k,sign]:project?times(sign,[2,1,2]):[k,-sign,2];
  const diff=flag?from(b,a):from(a,b),product=dot(a,b),component=product/length3(b),foot=times(product/dot(b,b),b);
  const angle=product===0?"Right angle":product>0?"Acute angle":"Obtuse angle";
  const segment=flag?"BA":"AB";
  const title=shift?"Position and displacement":unit?"Length and direction":project?"Signed component":test?"Find perpendicular vectors":"Angle between vectors";
  const formula=shift?(flag?"\\overrightarrow{BA}=\\mathbf a-\\mathbf b":"\\overrightarrow{AB}=\\mathbf b-\\mathbf a"):
    unit?"\\widehat{\\mathbf a}=\\frac{\\mathbf a}{|\\mathbf a|}":project?"s=\\frac{\\mathbf a\\cdot\\mathbf b}{|\\mathbf b|}":
    test?"\\mathbf a\\cdot\\mathbf b=0":"\\mathbf a\\cdot\\mathbf b=|\\mathbf a||\\mathbf b|\\cos\\theta";
  const scene:Scene=shift?{points:[["O",O],["A",a],["B",b]],segments:[[O,a,"guide"],[O,b,"guide"],flag?[b,a,"second"]:[a,b,"second"]]}:
    unit?{points:[["O",O],["A",a],["U",b]],segments:[[O,a,"arrow"],[O,b,"second"]]}:
    project?{points:[["O",O],["P",a],["B",b],...(product?[["H",foot] as [string,V]]:[])],
      segments:[[times(-1,b),times(1.4,b),"edge"],[O,b,"arrow"],[O,a,"arrow"],[a,foot,"guide"],[O,foot,"second"]]}:
    {points:[["O",O],["A",a],["B",b]],segments:[[O,a,"arrow"],[O,b,"second"],[a,b,"guide"]]};
  const guide=shift?"O is the origin. A = "+point(a)+" and B = "+point(b)+". Change the x-coordinates together. Read the arrow from tail to tip.":
    unit?"The position vector of A is "+point(a)+". U is one unit from O in the direction of OA. Compare the two lengths.":
    project?"P = "+point(a)+". The vector a goes from O to P. The axis points along b = "+point(b)+". H is the perpendicular foot. "+(!product?"H coincides with O. ":"")+"The number s measures signed distance along the axis.":
    "The arrows from O represent a = "+point(a)+" and b = "+point(b)+". The parameter k is the "+(test?"second":"first")+" component of b. Test the angle using the scalar product.";
  const caption=shift?"Shift = "+k+" · vector "+segment:unit?"Scale factor = "+(step+1):"k = "+k+(project?" · P = "+point(a):" · B = "+point(b));
  const report=shift?segment+" = "+point(diff)+". Length = "+f(length3(diff))+".":
    unit?"Length = "+f(length3(a))+". Unit vector = "+point(b)+".":
    project?"Signed component = "+f(component)+". H = "+point(foot)+".":
    "Scalar product = "+product+". "+angle+".";
  const hint=shift?"Subtract the starting position vector from the finishing one. A common translation cancels.":
    unit?"Divide all three components by the same positive magnitude. Displayed components use up to four decimal places.":
    project?"Multiply the signed component by the unit direction to get the position vector of H. Values use up to four decimal places.":
    "Multiply matching components and add. The drawn angle depends on the view, but the scalar product does not.";
  return {shift,unit,project,test,k,a,b,diff,product,component,foot,angle,scene,title,formula,guide,caption,report,hint};
}

function lab(key:FP1VectorBasicsModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,0,6,1],[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>foundationTrial(key,v).report};
}
export const fp1VectorBasicsLabs:Record<FP1VectorBasicsModel,Activity>={
  fp1TranslateEnds:lab("fp1TranslateEnds","Translate a directed segment","shift","Reverse AB",[
    "Read the coordinates of A and B.","Move both endpoints by the same amount.","Reverse the arrow and compare the signs."
  ]),
  fp1Normalise:lab("fp1Normalise","Find a unit direction","factor","Reverse direction",[
    "Locate the unit arrow.","Change the length of the given vector.","Reverse the direction and normalise again."
  ]),
  fp1DotSign:lab("fp1DotSign","Explore the angle at O","parameter","Reflect B in y = 0",[
    "Move B through the family of points.","Predict the sign of the scalar product.","Locate the right angle numerically."
  ]),
  fp1PerpendicularTest:lab("fp1PerpendicularTest","Solve for a right angle","parameter","Reverse z of B",[
    "Set the scalar product equal to zero.","Move B until the dot product vanishes.","Change the final component and solve again."
  ]),
  fp1ScalarProjection:lab("fp1ScalarProjection","Project onto a direction","parameter","Reverse axis",[
    "Find the foot H on the axis.","Move P until its signed component is negative.","Reverse the axis and check H."
  ])
};
export const isFP1VectorBasicsModel=(key:string):key is FP1VectorBasicsModel=>Object.hasOwn(fp1VectorBasicsLabs,key);
