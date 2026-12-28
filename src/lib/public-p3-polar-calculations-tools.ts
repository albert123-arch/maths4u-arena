import type {Activity} from "./public-activities";
import {cartesian,complexText,type Complex} from "./public-p3-complex";

export type P3PolarCalculationsModel="p3CXPolar"|"p3CXMultiply"|"p3CXDivide"|"p3CXFullTurn"|"p3CXHalfAngle";

const pi=Math.PI;
function sixths(n:number){
  const k=Math.abs(n),d=k%6===0?6:k%3===0?3:k%2===0?2:1;
  const top=(k===d?"":k/d)+"\\pi";
  return n===0?"0":(n<0?"-":"")+(d===6?top:"\\frac{"+top+"}{"+6/d+"}");
}
function expForm(r:number,n:number){
  return (r===1?"":r)+"e^{\\mathrm i("+sixths(n)+")}";
}
const point=(r:number,angle:number):Complex=>[r*Math.cos(angle),r*Math.sin(angle)];
const degree=(a:number)=>complexText(180*a/pi)+"°";
export function polarTrial(model:P3PolarCalculationsModel,values:number[]){
  const [probe,i,j,view]=values,convert=model==="p3CXPolar",multiply=model==="p3CXMultiply",
    divide=model==="p3CXDivide",wrap=model==="p3CXFullTurn",roots=model==="p3CXHalfAngle";
  const n=probe-6,alpha=n*pi/6,r=convert||wrap||roots?(i?4:1):divide?4:2;
  const m=multiply?(j?-2:2):divide?(j?-3:3):wrap?(j?-12:12):0;
  const beta=m*pi/6,factor=multiply||divide?(i?2:1):1;
  const radius=roots?Math.sqrt(r):divide?r/factor:r*factor;
  const angle=roots?alpha/2+j*pi:divide?alpha-beta:alpha+beta;
  // All turns are multiples of pi/12. Count them exactly so both -pi and -3pi give pi.
  const steps=Math.round(angle*12/pi);
  const principal=(((steps+11)%24+24)%24-11)*pi/12;
  const a=point(r,alpha),b=point(radius,angle);
  const formula=convert&&j?"z="+r+"\\big(\\cos("+sixths(n)+")+\\mathrm i\\sin("+sixths(n)+")\\big)":
    "z="+expForm(r,n)+((multiply||divide)?",\\quad w="+expForm(factor,m):"");
  const title=convert?"Two forms of one point":multiply?"Multiply by w":divide?"Divide by w":
    wrap?"Add a complete turn":"Choose a square root";
  const hint=convert?"Read the horizontal and vertical projections. Switch notation and check whether the point moves.":
    multiply?"The turn is the angle of w. Compare the new and old distances from the origin.":
    divide?"Turn in the opposite direction to the angle of w. Divide the starting distance by the modulus of w.":
    wrap?"Compare the end of the long arc with the original point. For the principal argument use positive pi on the negative real axis.":
    "Either dot, when squared, gives z. The roots have the same radius and differ by half a revolution.";
  const name=convert||wrap?"z":roots?"Root":divide?"z / w":"zw";
  const caption=convert?name+" ≈ "+cartesian(b):"Angle "+degree(angle)+" → "+degree(principal);
  const report=name+" ≈ "+cartesian(b)+". Modulus = "+radius+". Angle = "+degree(angle)+
    ". Principal argument = "+degree(principal)+" ("+complexText(principal)+" rad).";
  return {probe,i,j,view,convert,multiply,divide,wrap,roots,alpha,beta,r,factor,radius,angle,principal,a,b,
    formula,title,hint,caption,report};
}
function lab(model:P3PolarCalculationsModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Angle step",0,12,1],[first,0,1,1],[second,0,1,1],["View",0,2,1]],
    guide,result:v=>polarTrial(model,v).report};
}
export const p3PolarCalculationsLabs:Record<P3PolarCalculationsModel,Activity>={
  p3CXPolar:lab("p3CXPolar","Change the notation","Radius four","Sine and cosine",[
    "Move round the circle.","Switch between the two forms.","Use the projections to check the signs."
  ]),
  p3CXMultiply:lab("p3CXMultiply","Multiply in polar form","Double scale","Negative turn",[
    "Start with a unit multiplier.","Double its modulus.","Reverse the turn and predict the product."
  ]),
  p3CXDivide:lab("p3CXDivide","Divide in polar form","Double divisor","Negative angle",[
    "Look at the angle of the divisor.","Predict the opposite turn.","Double the divisor and compare lengths."
  ]),
  p3CXFullTurn:lab("p3CXFullTurn","Reduce the angle","Radius four","Subtract turn",[
    "Choose a point on the circle.","Add or subtract one full turn.","Check both ends of the rail."
  ]),
  p3CXHalfAngle:lab("p3CXHalfAngle","Choose opposite roots","Radius four","Other root",[
    "Compare the two root directions.","Change the target radius.","Double the chosen angle and square its radius."
  ])
};
export const isP3PolarCalculationsModel=(key:string):key is P3PolarCalculationsModel=>Object.hasOwn(p3PolarCalculationsLabs,key);
