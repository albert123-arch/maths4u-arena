import type {Activity} from "./public-activities";
import {cartesian,conjugate,normSquared,product,type Complex} from "./public-p3-complex";

export type P3ComplexCartesianModel="p3CXParts"|"p3CXMove"|"p3CXProduct"|"p3CXReflect"|"p3CXRationalise";

export function cartesianTrial(model:P3ComplexCartesianModel,values:number[]){
  const [probe,i,j,view]=values,parts=model==="p3CXParts",move=model==="p3CXMove",multiply=model==="p3CXProduct",
    reflect=model==="p3CXReflect",divide=model==="p3CXRationalise";
  const u=probe-3,v=j?-1:1;
  const z:Complex=parts?(i?[2*v,u]:[u,2*v]):[u,move?(i?2:-1):multiply?1:reflect?v*(i?3:1):2];
  const [a,b]=z;
  const w:Complex=move?[2,1]:multiply?[i,v]:[i+1,v];
  const numerator=product(z,conjugate(w)),den=normSquared(w);
  const answer:Complex=parts?z:move?[a+v*w[0],b+v*w[1]]:multiply?product(z,w):reflect?conjugate(z):
    [numerator[0]/den,numerator[1]/den];
  const label=parts?"z":move?(j?"z − w":"z + w"):multiply?"zw":reflect?"z*":"z/w";
  const formula="z="+cartesian(z,true)+(parts||reflect?"":",\\quad w="+cartesian(w,true));
  const title=parts?"Read the coordinates":move?"Translate the point":multiply?"Multiply on the plane":
    reflect?"Reflect across the real axis":"Divide by a non-zero number";
  const explanation=parts?"The dashed guides give the horizontal and vertical components.":
    "The ring marks z and the solid dot marks "+label+". "+(move?"The dashed step is the translation.":
    reflect?"Their midpoint lies on the real axis.":"Compare their directions and lengths from the origin.");
  const hint=parts?"The imaginary part is a real number. Read its sign from the vertical axis.":
    move?"The displacement is w for addition and the opposite of w for subtraction.":
    multiply?"Expand the two brackets. Replace i squared by −1 before collecting real and imaginary terms.":
    reflect?"The imaginary part changes sign. The product with the conjugate is real.":
    "Multiply both parts of the fraction by the conjugate of w. Divide each component by the new real denominator.";
  const caption=parts?"Re z = "+a+" · Im z = "+b:label+" = "+cartesian(answer);
  const details=parts?"Point ("+a+", "+b+").":move?"Displacement = "+cartesian([2*v,v])+".":
    multiply?"Real part = "+answer[0]+". Imaginary part = "+answer[1]+".":
    reflect?"zz* = "+normSquared(z)+".":"Numerator = "+cartesian(numerator)+". Denominator = "+den+".";
  const report=caption+". "+details;
  return {probe,i,j,view,parts,move,multiply,reflect,divide,z,w,a,b,answer,numerator,den,formula,title,explanation,hint,caption,report};
}
function lab(model:P3ComplexCartesianModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Coordinate step",0,6,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,
    result:v=>cartesianTrial(model,v).report};
}
export const p3ComplexCartesianLabs:Record<P3ComplexCartesianModel,Activity>={
  p3CXParts:lab("p3CXParts","Read the two parts","Swap parts","Use −2",[
    "Read the two coordinates.","Swap the parts and predict the new point.","Try a negative component."
  ]),
  p3CXMove:lab("p3CXMove","Translate by a complex number","Raise z","Subtract w",[
    "Read the starting point.","Compare the horizontal and vertical steps.","Reverse the translation by subtracting."
  ]),
  p3CXProduct:lab("p3CXProduct","Compare two multipliers","Add 1 to w","Reverse imaginary part of w",[
    "Try multiplication by i.","Reverse the sign of the imaginary unit.","Add one to the multiplier and expand the product."
  ]),
  p3CXReflect:lab("p3CXReflect","Conjugate a number","Further from axis","Start below",[
    "Reflect z in the real axis.","Change the starting side.","Compare the product with the squared distance from zero."
  ]),
  p3CXRationalise:lab("p3CXRationalise","Form a real denominator","Use real part 2","Conjugate w",[
    "Find the conjugate of the denominator.","Compare the numerator and real denominator.","Multiply the quotient by w to check."
  ])
};
export const isP3ComplexCartesianModel=(key:string):key is P3ComplexCartesianModel=>Object.hasOwn(p3ComplexCartesianLabs,key);
