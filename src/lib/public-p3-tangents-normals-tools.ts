import type {Activity} from "./public-activities";
import type {CurvePoint} from "./public-p3-implicit-tools";
import {slopeRead as read} from "./public-p3-elementary-derivatives-tools";

export type P3TangentsNormalsModel="p3ExplicitContact"|"p3NormalLine"|"p3MatchContact"|"p3TurningTest"|"p3ParameterLine";
const zero=(v:number)=>Math.abs(v)<1e-9?0:v;
export function tangentsNormalsTrial(model:P3TangentsNormalsModel,values:number[]){
  const explicit=model==="p3ExplicitContact",implicit=model==="p3NormalLine",match=model==="p3MatchContact",
    turning=model==="p3TurningTest",parameter=model==="p3ParameterLine";
  const [probe,i,j,view]=values,t=implicit?probe*Math.PI/12:match?probe:probe/4,k=i?-1:1;
  const radius=i?2:3;
  const param=(v:number):CurvePoint=>explicit?[v,i?Math.log(v+2):Math.exp(v)-1]:
    implicit?[3*Math.cos(v),radius*Math.sin(v)]:match?[v,v*v]:
    turning?[v,v**3-(i?0:3*v)]:[v*v-1,2*k*v];
  const velocity=(v:number):CurvePoint=>explicit?[1,i?1/(v+2):Math.exp(v)]:
    implicit?[-3*Math.sin(v),radius*Math.cos(v)]:match?[1,2*v]:
    turning?[1,3*v*v-(i?0:3)]:[2*v,2*k];
  const [x,y]=param(t).map(zero),[dx,dy]=velocity(t).map(zero);
  const m=dx===0?null:dy/dx,n=dy===0?null:-dx/dy;
  const intercept=m===null?null:y-m*x,normal=n===null?null:y-n*x;
  const left=velocity(t-.01)[1],right=velocity(t+.01)[1];
  const behaviour=dy===0?(left*right>0?"No sign change":left>0?"Local maximum":"Local minimum"):dy>0?"Increasing":"Decreasing";
  const position=match&&i*x+j===y,parallel=match&&i===m,contact=position&&parallel;
  const line=(v:number)=>i*v+j;
  const equation=(p:number|null,c:number|null)=>p===null?"x = "+read(x):p===0?"y = "+read(y):
    "y = "+read(p)+"x "+(c!<0?"− ":"+ ")+read(Math.abs(c!));
  const expression=explicit?i?"y=\\ln(x+2)":"y=e^x-1":implicit?i?"4x^2+9y^2=36":"x^2+y^2=9":
    match?"y=x^2,\\quad y="+(i===0?"":i===1?"x":i===-1?"-x":i+"x")+(i===0?j:j>0?"+"+j:j<0?j:""):
    turning?i?"y=x^3":"y=x^3-3x":"x=t^2-1,\\quad y="+2*k+"t";
  const formula=match?"f(a)=ma+c,\\quad f'(a)=m":turning?i?"y'=3x^2":"y'=3(x-1)(x+1)":
    implicit?i?"8x+18yy'=0":"2x+2yy'=0":parameter?"x'=2t,\\quad y'="+2*k:
    i?"y'=1/(x+2)":"y'=e^x";
  const title=explicit?"Find the contact coordinates":implicit?"Compare perpendicular lines":
    match?"Test two conditions":turning?"Inspect the slope sign":"Change the parameter";
  const caption=(parameter?"t = "+t+" · ":"")+"Point ("+read(x)+", "+read(y)+")";
  const label=match?contact?"Both checks pass":position?"Only the point matches":parallel?"Only the slope matches":"Neither check passes":
    turning?behaviour:m===null?"Vertical tangent":"Tangent slope = "+read(m);
  const report=label+". Tangent "+equation(m,intercept)+". Normal "+equation(n,normal)+".";
  const hint=match?"Make the adjustable line pass through the selected point and match its actual slope. Check the two conditions separately.":
    turning?"At a stationary point compare the signs just before and after. A flat tangent alone cannot establish a local extreme.":
    implicit?"Differentiate with respect to x before substituting both contact coordinates. The normal is perpendicular to the tangent.":
    parameter?"Recover both coordinates before taking the ratio. When only the horizontal rate vanishes, the normal is horizontal.":
    "Start with the point and tangent slope. Form the line through the point, then check both its slope and its intercept.";
  return {explicit,implicit,match,turning,parameter,probe,i,j,view,t,k,radius,param,velocity,x,y,dx,dy,m,n,intercept,normal,
    left,right,behaviour,position,parallel,contact,line,expression,formula,title,caption,label,report,hint};
}
function lab(model:P3TangentsNormalsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>tangentsNormalsTrial(model,v).report};
}
const normal:Activity["fields"][number]=["Show normal",0,1,1];
export const p3TangentsNormalsLabs:Record<P3TangentsNormalsModel,Activity>={
  p3ExplicitContact:lab("p3ExplicitContact","Construct the tangent",[["Quarter steps",-6,6,1],["Log curve",0,1,1],normal],[
    "Read the point on the curve.","Use its slope to estimate the intercept.","Compare with the normal."
  ]),
  p3NormalLine:lab("p3NormalLine","Test a normal on two curves",[["Contact position",0,24,1],["Ellipse",0,1,1],normal],[
    "Check whether the normal passes through the centre.","Change from circle to ellipse.","Inspect a vertical tangent."
  ]),
  p3MatchContact:lab("p3MatchContact","Match the position and slope",[["Contact input",-2,2,1],["Line slope",-4,4,1],["Line intercept",-4,4,1]],[
    "Choose an input on the parabola.","Match the gradient of a trial line.","Adjust its intercept until both checks pass."
  ]),
  p3TurningTest:lab("p3TurningTest","Classify stationary points",[["Quarter steps",-8,8,1],["Simple cubic",0,1,1],normal],[
    "Locate a horizontal tangent.","Check both nearby signs.","Compare with the origin of the simple cubic."
  ]),
  p3ParameterLine:lab("p3ParameterLine","Trace a parametrised tangent",[["Quarter steps",-8,8,1],["Reverse direction",0,1,1],normal],[
    "Find two parameters giving the same x.","Compare their contact coordinates.","Test the vertex separately."
  ])
};
export const isP3TangentsNormalsModel=(key:string):key is P3TangentsNormalsModel=>Object.hasOwn(p3TangentsNormalsLabs,key);
