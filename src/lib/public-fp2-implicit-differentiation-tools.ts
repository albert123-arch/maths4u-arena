import type {Activity} from "./public-activities";
import {lineSlope,lineTable,pairLabel,point,studyCurve,trace,type Point} from "./public-fp2-tangents";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2ImplicitProductsModel="fp2ImplicitSquare"|"fp2ImplicitProduct"|"fp2ImplicitTilt"|"fp2ImplicitExp"|"fp2ImplicitNormal";
function show(paths:Point[][],P:Point,d:Point,normal=false){
  const panel=studyCurve(paths,P,d,normal);
  return {panel,table:lineTable(panel),caption:"P "+pairLabel(P),
    report:"Tangent: "+lineSlope(d)+"."+(normal?" Normal: "+lineSlope([-d[1],d[0]])+".":"")};
}
const {sin,cos,PI}=Math;
export function implicitTrial(model:FP2ImplicitProductsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2ImplicitSquare"){
    const a=j?4:1,fn=(t:number)=>point(4*cos(t),4*sin(t)/Math.sqrt(a));
    const P=fn(i*PI/4),[x,y]=P;
    return {title:"Where does division fail?",formula:j?"x^2+4y^2=16":"x^2+y^2=16",
      guide:"Move in eight steps around the solid curve. The dashed line is tangent. At the left and right extremes inspect the coefficient of the derivative before trying to divide.",
      hint:"The derivative of y squared contains twice y times the derivative of y. A zero coefficient with a non-zero remaining term signals a vertical tangent here.",
      bridge:j?"x+4y y'=0":"x+y y'=0",...show([trace(fn,0,2*PI)],P,point(a*y,-x))};
  }
  if(model==="fp2ImplicitProduct"){
    const fn=(x:number)=>point(x,4/x),P=fn(j?-i:i);
    return {title:"Two terms from one product",formula:"xy=4",
      guide:"Choose the distance from the vertical axis. The dashed tangent changes as the point moves. Switch branches and compare the gradients at opposite points.",
      hint:"The derivative of the left side is the original y plus x times its derivative. Both coordinates change sign together at the opposite point.",
      bridge:"y+xy'=0",...show([trace(fn,-5,-.8),trace(fn,.8,5)],P,point(P[0],-P[1]))};
  }
  if(model==="fp2ImplicitTilt"){
    const fn=(t:number)=>point(4*cos(t),-2*cos(t)+Math.sqrt(12)*sin(t));
    const P=fn((j?-1:1)*i*PI/6),[x,y]=P;
    return {title:"Two branches at one x",formula:"x^2+xy+y^2=12",
      guide:"Move from the rightmost point to the leftmost. At an interior position change arcs. The dashed tangent depends on both coordinates even where the two points have the same x.",
      hint:"Collect both terms containing the derivative. At an extreme x the factor x + 2y vanishes while the remaining expression does not.",
      bridge:"(x+2y)y'=-(2x+y)",...show([trace(fn,0,2*PI)],P,point(x+2*y,-2*x-y))};
  }
  if(model==="fp2ImplicitExp"){
    const k=j?-1:1,fn=(y:number)=>point(Math.exp(y)+k*y-1,y),u=i/2;
    return {title:"An exponential with a moving input",formula:j?"e^y-y=x+1":"e^y+y=x+1",
      guide:"Choose the height in half steps. Compare the tangent at the origin for each sign. Treat y as a function of x wherever the tangent is not vertical.",
      hint:"The chain rule supplies a derivative factor when differentiating exp(y). Collect it with the derivative of the linear y term.",
      bridge:j?"(e^y-1)y'=1":"(e^y+1)y'=1",...show([trace(fn,-5,2.25)],fn(u),point(Math.exp(u)+k,1))};
  }
  const fn=(t:number)=>point(t*t,2*t);
  return {title:"Perpendicular directions",formula:"y^2=4x",
    guide:"The parameter t gives P = (t², 2t). Watch the dashed tangent. Show the dotted normal and examine the vertex. The table lists direction components after the coordinates of P.",
    hint:"For a tangent direction (t, 1) use a normal direction (−1, t). This works even when one of the lines is vertical.",
    bridge:"2y y'=4",...show([trace(fn,-2.5,2.5)],fn(i),point(i,1),!!j)};
}
function lab(key:FP2ImplicitProductsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>implicitTrial(key,v).report};
}
export const fp2ImplicitProductsLabs:Record<FP2ImplicitProductsModel,Activity>={
  fp2ImplicitSquare:lab("fp2ImplicitSquare","Differentiate a squared ordinate",[["position",0,8,1],["Compress vertically",0,1,1],["View",0,2,1]],[
    "Follow the contact point.","Look for horizontal and vertical tangents.","Compare the coefficients of the two squares."
  ]),
  fp2ImplicitProduct:lab("fp2ImplicitProduct","Hold a product constant",[["distance",1,4,1],["Follow the opposite branch",0,1,1],["View",0,2,1]],[
    "Keep the product fixed.","Move the contact point.","Read the slope on each branch."
  ]),
  fp2ImplicitTilt:lab("fp2ImplicitTilt","Keep both terms from xy",[["position",0,6,1],["Move to the other arc",0,1,1],["View",0,2,1]],[
    "Follow the upper arc.","Switch to the second point at the same x.","Check the vertical endpoints."
  ]),
  fp2ImplicitExp:lab("fp2ImplicitExp","Differentiate a function of y",[["step",-4,2,1],["Subtract y instead",0,1,1],["View",0,2,1]],[
    "Choose a height.","Look at the exponential factor.","Inspect the tangent at zero."
  ]),
  fp2ImplicitNormal:lab("fp2ImplicitNormal","Rotate the tangent",[["parameter",-2,2,1],["Show the normal",0,1,1],["View",0,2,1]],[
    "Slide the contact point.","Find a direction perpendicular to the tangent.","Check the vertex."
  ])
};
export const isFP2ImplicitProductsModel=(key:string):key is FP2ImplicitProductsModel=>Object.hasOwn(fp2ImplicitProductsLabs,key);
