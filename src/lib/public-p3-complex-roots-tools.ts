import type {Activity} from "./public-activities";
import {cartesian,product,type Complex} from "./public-p3-complex";

export type P3ComplexRootsModel="p3CXSolveQuadratic"|"p3CXPairFactor"|"p3CXCubic"|"p3CXOpposite"|"p3CXSignTest";

export function complexRootsTrial(model:P3ComplexRootsModel,values:number[]){
  const [probe,i,j,view]=values,quadratic=model==="p3CXSolveQuadratic",pair=model==="p3CXPairFactor",
    cubic=model==="p3CXCubic",opposite=model==="p3CXOpposite",trial=model==="p3CXSignTest";
  const u=probe-3,a=cubic?(i?-1:1):u,b=quadratic?(j?0:i+1):pair?i+1:cubic?j+1:trial?(i?-1:1):(j?-1:1)*(i+1);
  const p:Complex=[a,b],q:Complex=opposite||trial?[-a,-b]:pair&&j?[a,-b-1]:[a,-b];
  const linear:Complex=[-a-q[0],-b-q[1]],constant=product(p,q);
  const real=linear[1]===0&&constant[1]===0;
  const square=product(p,p),target:Complex=trial?[3,j?-4:4]:square;
  const match=square[0]===target[0]&&square[1]===target[1];
  const coeffs=[1,linear[0]-u,constant[0]-u*linear[0],-u*constant[0]];
  const polynomial=coeffs.map((v,n)=>!v?"":(n&&v>0?"+":"")+(n<3&&Math.abs(v)===1?v<0?"-":"":v)+
    (n===3?"":n===2?"z":"z^"+(3-n))).join("");
  const title=quadratic?"Complete a square":pair?"When is the factor real?":cubic?"Account for three roots":
    opposite?"Two opposite square roots":"Check the signs together";
  const rule=quadratic?(a?"(z"+(a<0?"+":"-")+Math.abs(a)+")^2":"z^2")+"="+(-b*b):
    pair?"P(z)=z^2+Bz+C":cubic?"P(z)="+polynomial:"w^2="+cartesian(target,true);
  const hint=quadratic?"Take both signs of the imaginary square root. When the right side is zero the points coincide.":
    pair?"Expand the product of the two monic linear factors. Test whether the sum and the product of the roots are real.":
    cubic?"The two non-real roots determine a real quadratic factor. The root on the horizontal axis supplies the linear factor.":
    opposite?"Squaring the opposite point gives the same result. Conjugation alone usually changes the sign of the imaginary part of the square.":
    "Check both the difference of the squares and twice the product. Changing one sign reverses the sign of the product.";
  const note=quadratic?"The real part is the horizontal centre. The two marks show distinct roots unless they coincide.":
    pair?"The ring and dot are proposed roots. Move the lower point off the reflection and inspect both coefficients.":
    cubic?"The square marks a real root. The other two points are a conjugate pair.":
    "The ring represents w and the dot represents −w. The equation gives the target square.";
  const caption=quadratic?"Centre = "+a+" · separation = "+2*b:pair?"B = "+cartesian(linear)+" · C = "+cartesian(constant):
    cubic?"Real root = "+u:"w = "+cartesian(p)+" · −w = "+cartesian(q);
  const report=quadratic?(!b?"Repeated root "+a+".":"Roots "+cartesian(p)+" and "+cartesian(q)+"."):
    pair?caption+". "+(real?"Both coefficients are real.":"Non-real coefficient."):
    cubic?"Real root = "+u+". Pair "+cartesian(p)+" and "+cartesian(q)+".":
    "Square = "+cartesian(square)+". "+(match?"Both points solve the equation.":"Neither point solves the equation.");
  return {probe,i,j,view,quadratic,pair,cubic,opposite,trial,u,a,b,p,q,linear,constant,real,square,target,match,coeffs,
    title,rule,hint,note,caption,report};
}
function lab(model:P3ComplexRootsModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Horizontal step",0,6,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,
    result:v=>complexRootsTrial(model,v).report};
}
export const p3ComplexRootsLabs:Record<P3ComplexRootsModel,Activity>={
  p3CXSolveQuadratic:lab("p3CXSolveQuadratic","Solve a completed square","Double height","Repeated root",[
    "Change the horizontal centre.","Increase the imaginary parts in magnitude.","Bring both points to the real axis."
  ]),
  p3CXPairFactor:lab("p3CXPairFactor","Check a real quadratic factor","Taller pair","Break symmetry",[
    "Compare the sum and product of a conjugate pair.","Move the lower point down one unit.","Which coefficient can no longer be real?"
  ]),
  p3CXCubic:lab("p3CXCubic","Find the remaining root","Pair on left","Taller pair",[
    "Read the two non-real roots.","Drag the real root along the axis.","Compare the constant term with the product of all three roots."
  ]),
  p3CXOpposite:lab("p3CXOpposite","Square opposite points","Double height","Start below",[
    "Choose a point w.","Read the opposite point.","Expand both squares and compare the results."
  ]),
  p3CXSignTest:lab("p3CXSignTest","Choose consistent signs","Negative imaginary part","Conjugate target",[
    "Choose the real part of w.","Switch the sign of its imaginary part.","Match both components of the target square."
  ])
};
export const isP3ComplexRootsModel=(key:string):key is P3ComplexRootsModel=>Object.hasOwn(p3ComplexRootsLabs,key);
