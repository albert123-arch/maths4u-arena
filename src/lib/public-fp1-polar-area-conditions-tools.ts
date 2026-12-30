import type {Activity} from "./public-activities";
import {angleText,cartesian,fmt,pi,polarPlot,trace,type Radius,type XY} from "./public-fp1-polar";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1PolarConditionsModel="fp1PolarBisect"|"fp1PolarTargetScale"|"fp1PolarExponential"|"fp1PolarVariable"|"fp1PolarPartial";
const O:XY=[0,0];
function fill(f:Radius,t:number,end:number,unit=1){
  return polarPlot(cartesian(f(t),t),t,{unit,tracks:[trace(f,0,end)],regions:[[O,...trace(f,0,t,480)]],
    guides:[[O,cartesian(f(end),end)]],arc:false});
}
function compare(A:Radius,indices:number[]){
  return valuesTable("Moving upper limit",["Angle","Area","Fraction"],indices.map(n=>{
    const t=n*pi/6;
    return [angleText(n,6),fmt(A(t)),fmt(A(t)/A(pi))];
  }));
}
export function polarConditionTrial(model:FP1PolarConditionsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1PolarBisect"){
    const t=i/5,f=(z:number)=>j?Math.sqrt(2*z):z,A=(z:number)=>j?z*z/2:z**3/6;
    const cut=2/2**(1/(3-j)),point=cartesian(f(cut),cut),panel=fill(f,t,2,.5);
    panel.marks=[point];panel.guides!.push([O,point]);
    return {title:"Which ray halves the area?",formula:j?"r=\\sqrt{2\\theta}":"r=\\theta",
      guide:"Both spirals end at two radians. Move the green radius towards the orange point where the shaded and remaining areas match. A step is 0.2 radians.",
      caption:"Angle "+fmt(t)+" rad · radius "+fmt(f(t)),
      hint:"Compare the cumulative integral with half its value at two radians. The dividing angle need not be an exact slider position.",
      bridge:j?"A(t)=t^2/2":"A(t)=t^3/6",report:"Shaded ≈ "+fmt(A(t))+". Fraction ≈ "+fmt(A(t)/A(2))+". Half at ≈ "+fmt(cut)+" rad.",
      panel,table:valuesTable("From zero to two radians",["Angle","Shaded","Left"],[0,1,cut,2].map(z=>[fmt(z),fmt(A(z)),fmt(A(2)-A(z))]))};
  }
  if(model==="fp1PolarTargetScale"){
    const a=i/2,goal=2+j,g=(z:number)=>j?1+Math.cos(z):Math.sqrt(1+Math.cos(z));
    const f=(z:number)=>a*g(z),A=(u:number)=>u*u*pi*(j ? 0.75:.5),panel=fill(f,pi,pi,j?2:1.25);
    panel.focus=cartesian(f(0),0);panel.direction=0;panel.secondary=[trace(z=>goal*g(z),0,pi)];
    return {title:"A prescribed upper area",formula:j?"r=a(1+\\cos\\theta)":"r=a\\sqrt{1+\\cos\\theta}",
      guide:"The dashed boundary gives a target area of "+(j?"27π/4.":"2π.")+" Adjust the positive scale a. The solid arc spans zero to π and the dot shows its initial radius.",
      caption:"Scale "+fmt(a)+" · target "+(j?"27π/4":"2π"),
      hint:"For fixed angles, scaling all radii by a factor multiplies every sector area by the square of that factor. Work with the positive root.",
      bridge:j?"A=3\\pi a^2/4":"A=\\pi a^2/2",
      report:(a===goal?"Target reached.":a<goal?"Below target.":"Above target.")+" Area ≈ "+fmt(A(a))+". Ratio ≈ "+fmt(A(a)/A(goal))+".",
      panel,table:valuesTable("Compare scales",["Scale","Area","Ratio"],[1,2,3,4].map(z=>[String(z),fmt(A(z)),fmt(A(z)/A(goal))]))};
  }
  if(model==="fp1PolarExponential"){
    const t=i/5,k=j?-1:1,f=(z:number)=>Math.sqrt(2*z*Math.exp(k*z)),F=(z:number)=>(k*z-1)*Math.exp(k*z),A=(z:number)=>F(z)-F(0);
    return {title:"Keep the lower endpoint",formula:"r^2=2\\theta e^{"+(j?"-":"")+"\\theta}",
      guide:"Each step adds 0.2 radians. Compare the primitive F at the moving endpoint with the accumulated area. The full arc ends at 1.6 radians.",
      caption:"Angle "+fmt(t)+" rad · radius "+fmt(f(t)),
      hint:"Use integration by parts on the angle times the exponential. Differentiate the proposed primitive. At zero its value is minus one in both cases.",
      bridge:j?"F(t)=-(t+1)e^{-t}":"F(t)=(t-1)e^t",
      report:"F(t) ≈ "+fmt(F(t))+". Area ≈ "+fmt(A(t))+".",panel:fill(f,t,1.6,j ? 0.25:1),
      table:valuesTable("Endpoint values",["Angle","F","Area"],[0,.4,1,1.6].map(z=>[fmt(z),fmt(F(z)),fmt(A(z))]))};
  }
  const t=i*pi/6;
  if(model==="fp1PolarVariable"){
    const k=j?-1:1,u=(z:number)=>2+k*Math.cos(z),f=(z:number)=>Math.sqrt(8*(z===pi?0:Math.sin(z)))/u(z),A=(z:number)=>4*k*(1/u(z)-1/u(0));
    return {title:"A moving substitution limit",formula:"r^2=\\frac{8\\sin\\theta}{(2"+(j?"-":"+")+"\\cos\\theta)^2}",
      guide:"Set u equal to the bracket in the denominator. Follow the new upper limit as the ray turns from zero to π. Watch what changes when the shape reflects.",
      caption:"Angle "+angleText(i,6)+" · u = "+fmt(u(t)),
      hint:"The sign of the differential depends on the sign before the cosine. A definite integral keeps its orientation when both limits are converted consistently.",
      bridge:j?"A=4\\int_{1}^{u(t)} v^{-2}\\,dv":"A=-4\\int_{3}^{u(t)}v^{-2}\\,dv",
      report:"Limits "+u(0)+" to "+fmt(u(t))+". Area ≈ "+fmt(A(t))+".",
      panel:fill(f,t,pi,.5),table:compare(A,[0,2,3,4,6])};
  }
  const a=2+j,f=(z:number)=>Math.sqrt(12*(z===pi?0:Math.sin(z))/(a*a-Math.cos(z)**2));
  const ratio=(z:number)=>(a+1)*(a-Math.cos(z))/((a-1)*(a+Math.cos(z))),A=(z:number)=>3/a*Math.log(ratio(z));
  return {title:"From a product to a log ratio",formula:"r^2=\\frac{12\\sin\\theta}{"+a*a+"-\\cos^2\\theta}",
    guide:"Use u equal to the cosine. The denominator factors into two positive terms. The shading starts at zero and returns to O at π. Look for a point of symmetry.",
    caption:"Angle "+angleText(i,6)+" · a = "+a,
    hint:"Reverse the limits to integrate from cos t to one. Split the denominator into simple fractions with equal numerators. The two logarithms combine into one.",
    bridge:"A=6\\int_{\\cos t}^1\\frac{du}{"+a*a+"-u^2}",
    report:"Log ratio ≈ "+fmt(ratio(t))+". Area ≈ "+fmt(A(t))+".",
    panel:fill(f,t,pi,.5),table:compare(A,[0,1,3,5,6])};
}
function lab(key:FP1PolarConditionsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>polarConditionTrial(key,v).report};
}
export const fp1PolarConditionsLabs:Record<FP1PolarConditionsModel,Activity>={
  fp1PolarBisect:lab("fp1PolarBisect","Split a spiral sector",[["fifths",0,10,1],["Use a square-root radius",0,1,1],["View",0,2,1]],[
    "Estimate the halfway ray.","Compare the fraction at one radian with one half.","Use the exact area equation to locate the orange ray."
  ]),
  fp1PolarTargetScale:lab("fp1PolarTargetScale","Match the target area",[["half units",1,8,1],["Use the cardioid target",0,1,1],["View",0,2,1]],[
    "Read the target.","Adjust the scale until the shaded area matches it.","Explain why only one scale works."
  ]),
  fp1PolarExponential:lab("fp1PolarExponential","Accumulate an exponential",[["fifths",0,8,1],["Use exponential decay",0,1,1],["View",0,2,1]],[
    "Move the upper ray.","Check the endpoint term in the primitive.","Compare growth and decay at one radian."
  ]),
  fp1PolarVariable:lab("fp1PolarVariable","Replace the variable",[["sixths",0,6,1],["Use the minus sign",0,1,1],["View",0,2,1]],[
    "Follow the sector.","Track the new integration limit.","Reverse the sign and compare the two half areas."
  ]),
  fp1PolarPartial:lab("fp1PolarPartial","Split the rational integrand",[["sixths",0,6,1],["Change a to three",0,1,1],["View",0,2,1]],[
    "Read the cosine at the endpoint.","Check the logarithm ratio.","Identify the ray which halves each region."
  ])
};
export const isFP1PolarConditionsModel=(key:string):key is FP1PolarConditionsModel=>Object.hasOwn(fp1PolarConditionsLabs,key);
