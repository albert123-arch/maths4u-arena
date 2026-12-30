import type {Activity} from "./public-activities";
import {point,pairLabel,studyCurve,trace,type Point} from "./public-fp2-tangents";
import {display} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2ImplicitSecondModel="fp2SecondProduct"|"fp2SecondCircle"|"fp2SecondCollect"|"fp2SecondTurning"|"fp2SecondZero";
function local(paths:Point[][],P:Point,m:number,q:number){
  const [x,y]=P,panel=studyCurve(paths,P,[1,m],false,q);
  const status=Math.abs(m)>1e-9?"Sloping":q>0?"Minimum":q<0?"Maximum":"Test inconclusive";
  return {panel,caption:"P "+pairLabel(P),
    report:status+". First "+display(m)+". Second "+display(q)+".",
    table:valuesTable("Tangent and local quadratic",["x","Line","Quadratic"],[-.5,0,.5].map(h=>[
      display(x+h),display(y+h*m),display(y+h*m+h*h*q/2)]))};
}
function cubic(v:number){
  // Invert u + u³ using the triple argument of sinh.
  return 2/Math.sqrt(3)*Math.sinh(Math.asinh(3*Math.sqrt(3)*v/2)/3);
}
export function implicitSecondTrial(model:FP2ImplicitSecondModel,values:number[]):ProofTrial{
  const [i,j]=values,a=j?-1:1;
  const note="The dashed line is tangent. The short dotted curve matches both derivatives at P. ";
  if(model==="fp2SecondProduct"){
    const fn=(y:number)=>point(y*y/4,y),y=a*i;
    return {title:"A product after the first step",formula:"y^2=4x",
      guide:note+"Set the magnitude of the height, then change its sign. Notice how quickly the gradient changes when the height is near zero.",
      hint:"Differentiate the product of y and its first derivative. The first derivative appears twice in one of the new terms. Exclude the vertex where division by y fails.",
      bridge:"(y')^2+yy''=0",...local([trace(fn,-5,5)],fn(y),2/y,-4/y**3)};
  }
  if(model==="fp2SecondCircle"){
    const fn=(t:number)=>point(3*Math.cos(t),3*Math.sin(t)),y=a*Math.sqrt(9-i*i);
    return {title:"Simplify using the circle",formula:"x^2+y^2=9",
      guide:note+"The position is the x-coordinate. Switch between the two possible ordinates. Compare how the sign of the second derivative depends on the chosen semicircle.",
      hint:"Substitute the first derivative into the second relation. In the numerator replace the sum of the original squares by nine.",
      bridge:"1+(y')^2+yy''=0",...local([trace(fn,0,2*Math.PI)],point(i,y),-i/y,-9/y**3)};
  }
  if(model==="fp2SecondCollect"){
    const branch=(k:number)=>(x:number)=>point(x,(-x+k*Math.hypot(x,4))/2);
    const P=branch(a)(i),y=P[1],m=-y/(i+2*y),q=-2*m*(1+m)/(i+2*y);
    return {title:"Where does the second copy arise?",formula:"xy+y^2=4",
      guide:note+"Choose x and then the sign of the quadratic root. The two branches tilt the same way. Check their second derivatives.",
      hint:"In the first relation the product x times the first derivative contributes another first derivative. Differentiating twice y times the first derivative adds a squared term.",
      bridge:"(x+2y)y''+2y'+2(y')^2=0",
      ...local([trace(branch(1),-5,5),trace(branch(-1),-5,5)],P,m,q)};
  }
  if(model==="fp2SecondTurning"){
    const branch=(k:number)=>(x:number)=>point(x,k*Math.hypot(x,2));
    const P=branch(a)(i),y=P[1];
    return {title:"Which way does the curve bend?",formula:"y^2-x^2=4",
      guide:note+"Set x to zero. Both branches have a horizontal tangent there, but their second derivatives have opposite signs. Check points either side.",
      hint:"Divide x by y to obtain the first derivative. The second derivative simplifies to four divided by the cube of y. Classify only after checking the first derivative.",
      bridge:"(y')^2+yy''=1",
      ...local([trace(branch(1),-5,5),trace(branch(-1),-5,5)],P,i/y,4/y**3)};
  }
  const n=j?4:3,fn=(x:number)=>point(x,cubic(x**n)),x=i/2,P=fn(x),y=P[1],d=1+3*y*y;
  const m=n*x**(n-1)/d,q=(n*(n-1)*x**(n-2)-6*y*m*m)/d;
  return {title:"The same two zeroes",formula:j?"y+y^3=x^4":"y+y^3=x^3",
    guide:note+"Move in half steps. At zero both models agree with the horizontal axis to second order. Compare the actual heights either side of zero.",
    hint:"The factor one plus three y squared is positive. So the sign of the first derivative is determined by the derivative of the right side. Test whether that sign changes.",
    bridge:j?"(1+3y^2)y'=4x^3":"(1+3y^2)y'=3x^2",
    ...local([trace(fn,-4,4)],P,m,q),
    table:valuesTable("Test near the origin",["x","Height","First"],[-.5,0,.5].map(t=>[
      display(t),display(fn(t)[1]),display(n*t**(n-1)/(1+3*fn(t)[1]**2))]))};
}
function lab(key:FP2ImplicitSecondModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>implicitSecondTrial(key,v).report};
}
export const fp2ImplicitSecondLabs:Record<FP2ImplicitSecondModel,Activity>={
  fp2SecondProduct:lab("fp2SecondProduct","Differentiate a product again",[["height",1,4,1],["Use the negative branch",0,1,1],["View",0,2,1]],[
    "Check the gradient.","Look at the local quadratic model.","Change branch and compare the sign."
  ]),
  fp2SecondCircle:lab("fp2SecondCircle","Use the original relation",[["position",-2,2,1],["Take the lower semicircle",0,1,1],["View",0,2,1]],[
    "Move horizontally.","Compare how fast the tangent turns.","Test the centre of each arc."
  ]),
  fp2SecondCollect:lab("fp2SecondCollect","Collect both derivative terms",[["position",-3,3,1],["Switch the quadratic root",0,1,1],["View",0,2,1]],[
    "Read the two branches.","Use the first derivative equation twice.","Compare the signs at equal x."
  ]),
  fp2SecondTurning:lab("fp2SecondTurning","Classify a stationary point",[["position",-3,3,1],["Move to the lower branch",0,1,1],["View",0,2,1]],[
    "Find the horizontal tangent.","Read the sign of the second derivative.","Compare the neighbouring heights."
  ]),
  fp2SecondZero:lab("fp2SecondZero","Test an inconclusive result",[["step",-3,3,1],["Use a fourth power",0,1,1],["View",0,2,1]],[
    "Move to the origin.","Check both derivatives.","Compare both sides of the point."
  ])
};
export const isFP2ImplicitSecondModel=(key:string):key is FP2ImplicitSecondModel=>Object.hasOwn(fp2ImplicitSecondLabs,key);
