import type {Activity} from "./public-activities";
import {trigRead as read,trigValues} from "./public-p3-reciprocal-functions-tools";

export type P3DoubleAnglesModel="p3TwiceTurn"|"p3TwiceSquares"|"p3TwiceSlope"|"p3TwiceQuadratic"|"p3TwiceFactors";
export function doubleAnglesTrial(model:P3DoubleAnglesModel,values:number[]){
  const turn=model==="p3TwiceTurn",square=model==="p3TwiceSquares",slope=model==="p3TwiceSlope",
    quadratic=model==="p3TwiceQuadratic",factors=model==="p3TwiceFactors";
  const [probe,index,k]=values,view=values.at(-1)!;
  const x=probe*15,a=trigValues(x),d=trigValues(2*x);
  const ratio:"sin"|"cos"=index===0?"sin":"cos",u=quadratic?probe/10:a[ratio];
  const other=index===0?"cos":"sin",sign=index===0?-1:1;
  const polynomial=(v:number)=>sign*(2*v*v-1)-k*v;
  const roots=quadratic?[-1,1].map(s=>(k+s*Math.sqrt(k*k+8))/(4*sign)).sort((p,q)=>p-q):[];
  const keep=roots.filter(r=>Math.abs(r)<=1);
  const residual=quadratic?polynomial(u):d.sin-k*u;
  const direct=slope?d.tan:square?d.cos:d.sin;
  const part=factors?2*a[other]-k:0;
  const denom=a.tan===null?null:1-a.tan**2;
  const forms=["\\cos^2 x-\\sin^2 x","1-2\\sin^2 x","2\\cos^2 x-1"];
  const multiple=k===0?"0":(k===1?"":k===-1?"-":k)+"\\"+ratio+" x";
  const expression=turn?"\\sin2x=2\\sin x\\cos x":square?"\\cos2x="+forms[index]:
    slope?"\\tan2x=\\frac{2\\tan x}{1-\\tan^2 x}":(quadratic?"\\cos":"\\sin")+"2x="+multiple;
  const formula=turn?"\\sin(x+x)=2\\sin x\\cos x":square?"\\sin^2 x+\\cos^2 x=1":
    slope?"\\tan 2x=\\sin 2x/\\cos 2x":quadratic?"u=\\"+ratio+" x,\\quad |u|\\le1":
    "\\"+ratio+" x(2\\"+other+" x"+(k>0?"-"+k:k<0?"+"+(-k):"")+")=0";
  const title=turn?"Watch the doubled angle":square?"Compare the squared ratios":slope?"Test the tangent formula":
    quadratic?"Keep roots in the allowed range":"Keep both factors";
  const caption=quadratic?"u = "+u:"x = "+x+"° · 2x = "+2*x+"°";
  const label=turn?(index?"sin x = "+read(a.sin):"sin 2x = "+read(d.sin)):square?"cos 2x = "+read(d.cos):
    slope?a.tan===null?"Input tangent missing":d.tan===null?"Zero denominator":"tan 2x = "+read(d.tan):
    quadratic?"Residual = "+read(residual):"Factors "+read(u)+" and "+read(part);
  const report=quadratic?"Roots "+roots.map(read).join(", ")+". Allowed "+keep.map(read).join(", ")+". "+label+".":
    factors?label+". "+(Math.abs(residual)<1e-10?"Solution.":"Not a solution."):
    label+". "+(slope?"Direct tangent = "+read(direct)+".":square?"Cosine squared = "+read(a.cos**2)+". Sine squared = "+read(a.sin**2)+".":
    "Product = "+read(2*a.sin*a.cos)+".");
  const hint=turn?"The horizontal and vertical coordinates of the original point multiply to half the height at twice the angle.":
    square?"The squares add to one. Subtract the second length from the first to find the signed difference.":
    slope?"If the input tangent has no value, check the doubled angle directly. If the denominator is zero, the doubled tangent has no value.":
    quadratic?"The curve is the left side minus the right side. Retain only crossings in the shaded strip and solve for every angle.":
    "Look for either factor to vanish. Cancelling a factor before testing its zeros can remove solutions.";
  return {turn,square,slope,quadratic,factors,probe,index,k,view,x,a,d,ratio,u,other,sign,polynomial,roots,keep,
    residual,part,denom,title,caption,label,report,hint,formula,expression};
}
function lab(model:P3DoubleAnglesModel,title:string,option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  const equation=model==="p3TwiceQuadratic"||model==="p3TwiceFactors";
  const fields:Activity["fields"]=[model==="p3TwiceQuadratic"?["Tenths of u",-10,10,1]:["15° steps",0,24,1],option];
  if(equation)fields.push(["Multiplier",-2,2,1]);
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>doubleAnglesTrial(model,v).report};
}
export const p3DoubleAnglesLabs:Record<P3DoubleAnglesModel,Activity>={
  p3TwiceTurn:lab("p3TwiceTurn","Double a direction",["Focus on x",0,1,1],[
    "Find the original radius.","Move x by one quarter turn.","Compare the two heights and signs."
  ]),
  p3TwiceSquares:lab("p3TwiceSquares","Compare three forms",["Formula",0,2,1],[
    "Identify the longer square.","Read the signed difference.","Switch formula and verify the value is unchanged."
  ]),
  p3TwiceSlope:lab("p3TwiceSlope","Compare tangent curves",["Show tangent of x",0,1,1],[
    "Find a break in the solid graph.","Compare with the dashed curve.","Try x equal to a right angle."
  ]),
  p3TwiceQuadratic:lab("p3TwiceQuadratic","Screen the quadratic roots",["Use cosine",0,1,1],[
    "Identify u from the right side.","Find the roots in the shaded interval.","Change the multiplier and test the endpoints."
  ]),
  p3TwiceFactors:lab("p3TwiceFactors","Find intersections without cancelling",["Use cosine",0,1,1],[
    "Match a crossing with a zero factor.","Test a zero of the common factor.","Change the multiplier and count crossings again."
  ])
};
export const isP3DoubleAnglesModel=(key:string):key is P3DoubleAnglesModel=>Object.hasOwn(p3DoubleAnglesLabs,key);
