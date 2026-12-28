import type {Activity} from "./public-activities";

export type P3ReciprocalFunctionsModel="p3RatioWheel"|"p3Secant"|"p3Cosecant"|"p3Cotangent"|"p3ReciprocalIdentity";
export const deg=(a:number)=>a*Math.PI/180;
export const trigRead=(x:number|null)=>x===null?"no value":String(Number(x.toFixed(4)));
export function trigValues(a:number){
  const clean=(x:number)=>Math.abs(x)<1e-12?0:x;
  const cos=clean(Math.cos(deg(a%360))),sin=clean(Math.sin(deg(a%360)));
  return {cos,sin,tan:cos?sin/cos:null,cot:sin?cos/sin:null,sec:cos?1/cos:null,cosec:sin?1/sin:null};
}
const fn=["sec","cosec","cot"] as const;
const paired=["cos","sin","tan"] as const;
const tex=["\\sec","\\operatorname{cosec}","\\cot"];
const rules=["1/\\cos x","1/\\sin x","\\cos x/\\sin x"];
export function reciprocalFunctionsTrial(model:P3ReciprocalFunctionsModel,values:number[]){
  const wheel=model==="p3RatioWheel",identity=model==="p3ReciprocalIdentity",graph=!wheel&&!identity;
  const [probe,index,turn,view]=values;
  const k=graph?model==="p3Secant"?0:model==="p3Cosecant"?1:2:index;
  const first=360*turn,angle=first+15*probe;
  const pair=(a:number)=>{
    const v=trigValues(a);
    return {base:v[paired[k]],ratio:v[fn[k]]};
  };
  const {base,ratio}=pair(angle),{sin,cos,tan,cot}=trigValues(angle),side=k?cot:tan;
  const denominator=k?sin:cos,name=fn[k],other=paired[k];
  const expression=identity?tex[k]+"^2 x=1+"+(k?"\\cot":"\\tan")+"^2 x":tex[k]+" x="+rules[k];
  const formula=identity?"\\sin^2 x+\\cos^2 x=1":k===2?"\\sin x\\ne0":(k?"\\sin":"\\cos")+" x\\ne0";
  const title=wheel?"Read the circle coordinates":identity?"Compare the two squares":
    k===0?"Cosine and secant":k===1?"Sine and cosecant":"Tangent and cotangent";
  const caption="Angle = "+angle+"°";
  const state=identity?ratio===null?"Division by zero":name+"² = 1 + "+trigRead(side!**2)+" = "+trigRead(ratio**2):
    wheel?"cos = "+trigRead(cos)+" · sin = "+trigRead(sin):
    name+" = "+trigRead(ratio)+(index?" · "+other+" = "+trigRead(base):"");
  const hint=wheel?"Read cosine horizontally and sine vertically. Use the denominator to decide whether the ratio exists.":
    identity?"Divide every term of the unit circle identity by "+(k?"sine squared":"cosine squared")+". Exclude angles where that divisor vanishes.":
    k===2?"Cotangent is cosine divided by sine. Where cosine vanishes and sine is non-zero, cotangent is zero even though tangent has no value.":
    "A zero of "+other+" produces a vertical asymptote of "+name+". Where "+other+" is 1 or −1 the two graphs meet.";
  const report="At "+angle+"°, "+name+" = "+trigRead(ratio)+". "+(identity?state+".":
    "Denominator = "+trigRead(denominator)+". "+other+" = "+trigRead(base)+".");
  return {probe,index,turn,view,wheel,identity,graph,k,first,angle,pair,base,ratio,cos,sin,side,denominator,
    name,other,expression,formula,title,caption,state,hint,report};
}
function lab(model:P3ReciprocalFunctionsModel,title:string,guide:Activity["guide"]):Activity{
  const field:Activity["fields"][number]=model==="p3RatioWheel"?["Ratio",0,2,1]:
    model==="p3ReciprocalIdentity"?["Divide by sine squared",0,1,1]:["Compare graphs",0,1,1];
  return {title,fields:[["15° steps",0,24,1],field,["Full turns",-1,1,1],["View",0,2,1]],guide,
    result:v=>reciprocalFunctionsTrial(model,v).report};
}
export const p3ReciprocalFunctionsLabs:Record<P3ReciprocalFunctionsModel,Activity>={
  p3RatioWheel:lab("p3RatioWheel","Find a reciprocal ratio",[
    "Move around the circle.","Read the signs of both coordinates.","Change ratio and test a point on an axis."
  ]),
  p3Secant:lab("p3Secant","Match secant with cosine",[
    "Locate the zeros of cosine.","Compare the two graphs at a turning point.","Add one turn and compare the signs."
  ]),
  p3Cosecant:lab("p3Cosecant","Match cosecant with sine",[
    "Find a positive branch.","Move towards a zero of sine.","Test which values are missing between the branches."
  ]),
  p3Cotangent:lab("p3Cotangent","Separate zeros from asymptotes",[
    "Read cotangent at a right angle.","Compare its zeros with the breaks in tangent.","Test a shift of half a turn."
  ]),
  p3ReciprocalIdentity:lab("p3ReciprocalIdentity","Build a squared identity",[
    "Identify the divisor.","Compare the two bar lengths.","Test what happens when the divisor vanishes."
  ])
};
export const isP3ReciprocalFunctionsModel=(key:string):key is P3ReciprocalFunctionsModel=>Object.hasOwn(p3ReciprocalFunctionsLabs,key);
