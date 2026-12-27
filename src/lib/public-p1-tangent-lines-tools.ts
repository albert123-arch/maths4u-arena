import type {Activity} from "./public-activities";
import {decimal,expression,polynomial,type Coefficients} from "./public-am-derived-function-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type P1TangentLinesModel="p1PointTangent"|"p1RotateNormal"|"p1PrescribedSlope"|"p1OutsidePoint"|"p1RecoverCurve";
const curves:Coefficients[]=[[0,1,-4,5],[1,0,-3,2],[0,-1,2,1],[1,-3,0,1],[0,2,3,-1],[0,0,5,1]];
// The fixed test point has horizontal coordinate h. Its height is adjustable.
const probes:[Coefficients,number][]=[
  [[0,1,0,1],1],[[0,-1,0,4],0],[[0,1,-2,3],1],[[0,2,-3,1],-1],[[0,1,1,0],-1]
];
// For f(x) = a x² + b x + c, each case records b, contact input, height and tangent gradient.
const conditions=[[-2,2,7,6],[3,-1,0,5],[1,1,4,5],[2,0,-3,2],[2,0,1,5],[-1,-2,4,-5]];
const tex=(s:string)=>s.replaceAll("−","-").replaceAll("²","^2").replaceAll("³","^3");
const point=(x:number,y:number)=>"("+decimal(x)+", "+decimal(y)+")";
const line=(x:number,y:number,m:number)=>tex(expression([0,0,m,y-m*x]));
const signed=(x:number)=>x<0?"("+x+")":String(x);
const direction=(m:number)=>m===0?"vertical":ratioLabel(-1,m);

// Distinct real solutions of a x² + b x + c = 0. A null list means every input works.
export function gradientRoots(a:number,b:number,c:number):number[]|null{
  if(!a)return b?[-c/b||0]:c?[]:null;
  const disc=b*b-4*a*c;
  if(disc<0)return [];
  if(!disc)return [-b/(2*a)||0];
  return [(-b-Math.sqrt(disc))/(2*a)||0,(-b+Math.sqrt(disc))/(2*a)||0].sort((x,y)=>x-y);
}
export function lineTrial(model:P1TangentLinesModel,[step,k,control,view]:number[]){
  const slope=model==="p1PrescribedSlope",outside=model==="p1OutsidePoint",recover=model==="p1RecoverCurve";
  const normal=model==="p1RotateNormal";
  const [fixed,h]=probes[k-1]??probes[0];
  const [weight,t,height,target]=conditions[k-1];
  const coeff:Coefficients=recover?[0,step,weight,control]:outside?fixed:curves[k-1];
  const [cubic,a,b,c]=coeff,f=polynomial(coeff);
  const x=recover?t:slope?control:step,y=f.value(x),m=f.slope(x),intercept=y-m*x;
  const title="y = "+expression(coeff);
  const common={step,k,control,view,coeff,f,x,y,m,intercept,title};
  const contact="Point "+point(x,y)+". Tangent "+decimal(m)+".";
  if(slope||outside){
    // At horizontal position h the tangent to a quadratic at z has height f(h) - a(z-h)².
    const goal=outside?control:step;
    const data:Coefficients=outside?[0,-a,2*a*h,b*h+c]:[0,3*cubic,2*a,b];
    const trace=polynomial(data);
    const roots=gradientRoots(data[1],data[2],data[3]-goal);
    const score=trace.value(x),match=score===goal;
    const solution=roots===null?"Every input":roots.length?"Inputs "+roots.map(decimal).join(", "):"No input";
    const caption=outside?"Trial contact x = "+decimal(x):"Requested gradient "+decimal(goal);
    const formula=(outside?"f(x)+("+h+"-x)f'(x)":"f'(x)")+"="+tex(expression(data));
    const hint=outside?"At each trial contact, extend its tangent to the fixed horizontal coordinate. Match the height of the given point. The graph shows this test height against the contact input.":
      "The graph shows the derivative. Each intersection with the requested level gives a contact input. Use the original curve for the corresponding height.";
    const report=contact+" "+(outside?"Height at "+decimal(h)+" is "+decimal(score)+". ":"")+(match?"Match. ":"Miss. ")+solution+".";
    return {...common,kind:"search" as const,outside,goal,h,trace,roots,score,match,solution,caption,formula,hint,report};
  }
  if(recover){
    const fitsHeight=y===height,fitsSlope=m===target,match=fitsHeight&&fitsSlope;
    const cases=t!==0?"One pair":target===b?"Many pairs":"No pair";
    const caption="a = "+decimal(a)+" · c = "+decimal(c);
    const hint="Match the slope and height at the same input. Changing c shifts the curve without changing its slope. At zero the gradient condition may allow any value of a or rule out every curve.";
    const formula="f("+t+")="+height+",\\quad f'("+t+")="+target;
    const report="Height "+y+" of "+height+". Gradient "+m+" of "+target+". "+(match?"Match. ":"Miss. ")+cases+".";
    return {...common,kind:"recover" as const,weight,height,target,fitsHeight,fitsSlope,match,cases,caption,hint,formula,report};
  }
  const predicted=normal?y:y+control;
  const n=m===0?null:-1/m;
  const shown=normal?(control===0?n:control===1?m:m===0?null:1/m):m;
  const valid=normal?shown===n:!control;
  const caption="Contact x = "+decimal(x);
  const formula=normal?n===null?"x="+x:"y-"+signed(y)+"=-\\frac{1}{"+m+"}(x-"+signed(x)+")":
    "y="+line(x,y,m);
  const hint=normal?"A quarter turn gives a perpendicular line through the same point. If the tangent is horizontal the normal is vertical. The graph uses equal scales.":
    "A line of the correct slope must also pass through the contact point. Vary the vertical offset and watch the gap.";
  const report=contact+(normal?" Normal "+direction(m)+". "+(valid?"Perpendicular.":"Wrong direction."):
    " Intercept "+decimal(intercept)+". Gap "+decimal(control)+". "+(valid?"Contact.":"Parallel shift."));
  return {...common,kind:"contact" as const,normal,n,predicted,shown,valid,caption,formula,hint,report};
}
function lab(title:string,model:P1TangentLinesModel,field:Activity["fields"][number],max:number,other:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[field,["Case",1,max,1],other,["View",0,2,1]],guide,result:v=>lineTrial(model,v).report};
}
const probe:Activity["fields"][number]=["Contact input",-3,3,1];
export const p1TangentLinesLabs:Record<P1TangentLinesModel,Activity>={
  p1PointTangent:lab("Check contact as well as slope","p1PointTangent",probe,curves.length,["Vertical offset",-2,2,1],[
    "Drag the point along the original curve.","Change only the vertical offset.","Find the line with the correct slope through the marked point."
  ]),
  p1RotateNormal:lab("Compare directions at one point","p1RotateNormal",probe,curves.length,["Direction test",0,2,1],[
    "Compare the normal, the tangent direction and the reflected normal.","Locate a point with horizontal tangent.","Check which direction makes a right angle."
  ]),
  p1PrescribedSlope:lab("Find all contacts for a given slope","p1PrescribedSlope",["Target slope",-4,10,1],curves.length,probe,[
    "Move the target across the derivative graph.","Count the intersections, including a repeated solution only once.","Test a contact input and record its height on the original curve."
  ]),
  p1OutsidePoint:lab("Fit a tangent through a given point","p1OutsidePoint",["Trial contact",-4,4,1],probes.length,["Point height",-5,8,1],[
    "The given point need not be the contact.","Move the contact until the tangent gives the required height at the fixed horizontal coordinate.","Change that height and count the possible contacts."
  ]),
  p1RecoverCurve:lab("Recover the curve from a tangent","p1RecoverCurve",["Coefficient a",-4,4,1],conditions.length,["Constant c",-6,6,1],[
    "In y = ax² + bx + c the case fixes b, the contact point and the slope.","Fit the slope first and the height second.","Compare the two cases whose contact input is zero."
  ])
};
export const isP1TangentLinesModel=(key:string):key is P1TangentLinesModel=>Object.hasOwn(p1TangentLinesLabs,key);
