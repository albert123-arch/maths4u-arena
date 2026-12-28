import type {Activity} from "./public-activities";
import {slopeRead as read} from "./public-p3-elementary-derivatives-tools";

export type P3ImplicitModel="p3ImplicitCircle"|"p3ImplicitProduct"|"p3ImplicitMixed"|"p3ImplicitExp"|"p3ImplicitAxes";
export type CurvePoint=[number,number];
const clean=(n:number)=>Math.abs(n)<1e-10?0:n;

export function implicitTrial(model:P3ImplicitModel,values:number[]){
  const circle=model==="p3ImplicitCircle",product=model==="p3ImplicitProduct",mixed=model==="p3ImplicitMixed",
    exp=model==="p3ImplicitExp",axes=model==="p3ImplicitAxes";
  const [probe,i,normal,view]=values;
  const radius=i+2,c=i===0?2:-2,k=i===0?1:-1;
  const param=(t:number):CurvePoint=>{
    if(product)return [t,c/t];
    if(exp)return [c-Math.exp(t),t];
    const a=t*Math.PI/12,p=clean(Math.cos(a)),q=clean(Math.sin(a));
    if(mixed)return [4*p/Math.sqrt(3),2*q-2*k*p/Math.sqrt(3)];
    if(axes)return i?[t*t/2,t]:[t,t*t/2];
    return [radius*p,radius*q];
  };
  const t=product?(probe<0?probe-1:probe+1)/2:exp?probe/4:axes?probe/2:probe;
  const [x,y]=param(t);
  const A=clean(product?y:mixed?2*x+k*y:exp?1:axes?i?-2:2*x:2*x);
  const B=clean(product?x:mixed?2*y+k*x:exp?Math.exp(y):axes?i?2*y:-2:2*y);
  const m=B===0?null:-A/B,n=A===0?null:B/A;
  const expression=circle?"x^2+y^2="+radius**2:product?"xy="+c:mixed?"x^2"+(i?"-":"+")+"xy+y^2=4":
    exp?"x+e^y="+c:i?"y^2=2x":"x^2=2y";
  const formula=circle?"2x+2yy'=0":product?"y+xy'=0":mixed?"2x"+(i?"-":"+")+"(y+xy')+2yy'=0":
    exp?"1+e^yy'=0":i?"2yy'=2":"2x=2y'";
  const title=circle?"Compare two circle branches":product?"Keep both product terms":
    mixed?"Collect the slope terms":exp?"Apply the inner rate":"Horizontal or vertical?";
  const caption="Point ("+read(x)+", "+read(y)+")";
  const label=m===null?"Vertical tangent":A===0?"Horizontal tangent":"Tangent slope = "+read(m);
  const report=label+". A = "+read(A)+". B = "+read(B)+". "+(n===null?"Vertical normal.":"Normal slope = "+read(n)+".");
  const hint=circle?"Compare equal horizontal coordinates above and below the axis. Keep the factor of y when differentiating its square.":
    product?"The x derivative of xy has two terms. Collect the coefficient of the unknown slope.":
    mixed?"Move all terms to one side and group the terms containing the derivative of y.":
    exp?"The exponential rate includes the derivative of its input y. The original curve requires a positive value of the exponential.":
    "Write A + B times the slope equal to zero. When B vanishes and A does not, the tangent is vertical.";
  return {circle,product,mixed,exp,axes,probe,i,normal,view,radius,c,k,param,t,x,y,A,B,m,n,
    expression,formula,title,caption,label,report,hint};
}
function lab(model:P3ImplicitModel,title:string,field:Activity["fields"][number],option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[field,option,["Show normal",0,1,1],["View",0,2,1]],guide,result:v=>implicitTrial(model,v).report};
}
const turn:Activity["fields"][number]=["Position on curve",0,24,1];
export const p3ImplicitLabs:Record<P3ImplicitModel,Activity>={
  p3ImplicitCircle:lab("p3ImplicitCircle","Compare the two branches",turn,["Radius index",0,2,1],[
    "Choose a point on the upper arc.","Find its reflection below.","Compare the signs of the slopes."
  ]),
  p3ImplicitProduct:lab("p3ImplicitProduct","Collect product terms",["Position",-7,7,1],["Negative product",0,1,1],[
    "Follow one branch.","Move to the other side of zero.","Change the sign of the constant."
  ]),
  p3ImplicitMixed:lab("p3ImplicitMixed","Rotate the mixed term",turn,["Negative mixed term",0,1,1],[
    "Identify both contributions to the slope coefficient.","Reverse the sign of the mixed term.","Look for a vertical tangent."
  ]),
  p3ImplicitExp:lab("p3ImplicitExp","Differentiate an exponential of y",["Quarter steps in y",-12,5,1],["Shift left",0,1,1],[
    "Read the tangent at y equal to zero.","Decrease y towards the asymptote.","Shift the curve and compare slopes."
  ]),
  p3ImplicitAxes:lab("p3ImplicitAxes","Classify a special tangent",["Half steps",-5,5,1],["Swap axes",0,1,1],[
    "Find the vertex.","Interchange x and y.","Check the tangent and normal directions."
  ])
};
export const isP3ImplicitModel=(key:string):key is P3ImplicitModel=>Object.hasOwn(p3ImplicitLabs,key);
