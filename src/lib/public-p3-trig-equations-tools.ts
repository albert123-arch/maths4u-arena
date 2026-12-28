import type {Activity} from "./public-activities";
import {trigRead as read,trigValues} from "./public-p3-reciprocal-functions-tools";

export type P3TrigEquationsModel="p3TrigIdentity"|"p3TrigDomain"|"p3TrigReciprocal"|"p3TrigBounds"|"p3TrigSquareCheck";
const near=(a:number,b:number)=>Math.abs(a-b)<1e-9;
export function trigEquationsTrial(model:P3TrigEquationsModel,values:number[]){
  const proof=model==="p3TrigIdentity",domain=model==="p3TrigDomain",reciprocal=model==="p3TrigReciprocal",
    interval=model==="p3TrigBounds",square=model==="p3TrigSquareCheck";
  const [probe,i,j]=values,view=values.at(-1)!,x=interval?probe*10:probe*15,t=probe/4;
  const shift=interval?30*j:0,target=domain?j/2:.5,squared=square&&j===1;
  const role:"sin"|"cos"=i===0?"sin":"cos",opposite=role==="sin"?"cos":"sin";
  const endpoint=interval?180:360;
  const reduced=(a:number)=>trigValues(a)[role]+(proof?1:0);
  const divisor=(a:number)=>proof?1-trigValues(a)[role]:trigValues(a)[role];
  const left=(a:number)=>{
    const v=trigValues(a);
    if(proof||domain)return near(divisor(a),0)?null:(1-v[proof?role:opposite]**2)/divisor(a);
    return interval?trigValues(i*a+shift).sin:v.sin;
  };
  const right=(a:number)=>square?[.5,-.5,trigValues(a).cos,-trigValues(a).cos][i]:proof?reduced(a):target;
  const lhs=left(x),rhs=right(x);
  const valid=(a:number)=>left(a)!==null&&near(left(a)!,right(a));
  const missing=[0,90,180,270,360].filter(a=>near(divisor(a),0));
  const candidates=interval?[30,150,390,510].map(v=>(v-shift)/i).filter(a=>a>=0&&a<endpoint).sort((a,b)=>a-b):
    square?i<2?[30,150,210,330]:[45,135,225,315]:
    domain?[0,30,60,90,120,150,180,210,240,270,300,330].filter(a=>near(reduced(a),target)):[];
  const hits=candidates.filter(valid);
  const disc=i*i-4,poly=(v:number)=>v*v-i*v+1;
  const roots=disc<0?[]:disc===0?[i/2]:[(i-Math.sqrt(disc))/2,(i+Math.sqrt(disc))/2];
  const expression=proof?"\\frac{1-\\"+role+"^2 x}{1-\\"+role+" x}=1+\\"+role+" x":
    domain?"\\frac{1-\\"+opposite+"^2 x}{\\"+role+" x}="+target:
    reciprocal?"\\tan x+\\cot x="+i:interval?"\\sin("+(i===1?"":i)+"x"+(shift>0?"+"+shift+"^\\circ":shift<0?shift+"^\\circ":"")+")=\\tfrac12":
    "\\sin x="+["\\tfrac12","-\\tfrac12","\\cos x","-\\cos x"][i];
  const formula=proof?"1-u^2=(1-u)(1+u)":domain?"u^2/u=u,\\quad u\\ne0":
    reciprocal?"t^2"+(i===0?"":i===1?"-t":i===-1?"+t":i>0?"-"+i+"t":"+"+(-i)+"t")+"+1=0":
    interval?shift+"^\\circ\\le u<"+(i*180+shift)+"^\\circ":"L^2-R^2=(L-R)(L+R)";
  const title=proof?"Prove on the common domain":domain?"Screen a cancelled denominator":reciprocal?"Solve in tangent first":
    interval?"Map both angle bounds":"Test the original signs";
  const caption=reciprocal?"t = "+t+" · polynomial = "+read(poly(t)):interval?"x = "+x+"° · u = "+(i*x+shift)+"°":"x = "+x+"°";
  const label=reciprocal?"Distinct real roots = "+roots.length:lhs===null?"Excluded input":interval&&x===180?"Excluded endpoint":
    proof?"Left "+read(lhs)+" · right "+read(rhs):"L = "+read(lhs)+" · R = "+read(rhs);
  const report=reciprocal?label+". "+(roots.length?"Values "+roots.map(read).join(", ")+".":"No real tangent."):
    proof?label+". Divisor = "+read(divisor(x))+".":label+". "+(hits.length?"Solutions "+hits.map(a=>read(a)+"°").join(", ")+".":"No solutions.");
  const hint=proof?"Factorise the numerator. The cancellation is legal only where the original denominator is non-zero. A graph checks examples, while the algebra proves the identity.":
    domain?"Use u = "+role+" x. The numerator is its square. The reduced equation gives candidates, but the original divisor must survive.":
    reciprocal?"Set t equal to tangent. Both sine and cosine must be non-zero. Multiply by t and compare the discriminant with zero.":
    interval?"Set u equal to the full argument. Find all branches in the new interval, then subtract the shift and divide by the multiplier.":
    "Squaring keeps cases with equal and opposite signs too. Check the sign in the original equation for each candidate.";
  return {proof,domain,reciprocal,interval,square,probe,i,j,view,x,t,shift,target,squared,role,endpoint,reduced,divisor,left,right,
    lhs,rhs,valid,missing,candidates,hits,disc,poly,roots,expression,formula,title,caption,label,report,hint};
}
function lab(model:P3TrigEquationsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>trigEquationsTrial(model,v).report};
}
const angle:Activity["fields"][number]=["15° steps",0,24,1];
export const p3TrigEquationsLabs:Record<P3TrigEquationsModel,Activity>={
  p3TrigIdentity:lab("p3TrigIdentity","Test the common domain",[angle,["Use cosine",0,1,1]],[
    "Read the two heights.","Move to a hole in the original expression.","Factorise to explain the agreement elsewhere."
  ]),
  p3TrigDomain:lab("p3TrigDomain","Reject a forbidden crossing",[angle,["Cosine divisor",0,1,1],["Twice target",-2,2,1]],[
    "Locate the missing points.","Compare with the target height.","Check what happens when the target is zero."
  ]),
  p3TrigReciprocal:lab("p3TrigReciprocal","Use the reciprocal substitution",[["Quarter steps",-12,12,1],["Right side",-3,3,1]],[
    "Count the crossings.","Move to a repeated root.","Test a right side with no real solutions."
  ]),
  p3TrigBounds:lab("p3TrigBounds","Shift and stretch the interval",[["10° steps",0,18,1],["Multiplier",1,3,1],["30° shifts",-2,2,1]],[
    "Check the left endpoint.","Change the multiplier and count crossings.","Test the excluded right endpoint."
  ]),
  p3TrigSquareCheck:lab("p3TrigSquareCheck","Separate signs after squaring",[angle,["Right side",0,3,1],["Square both sides",0,1,1]],[
    "Count the original intersections.","Square both curves.","Restore the sign and check the hollow candidates."
  ])
};
export const isP3TrigEquationsModel=(key:string):key is P3TrigEquationsModel=>Object.hasOwn(p3TrigEquationsLabs,key);
