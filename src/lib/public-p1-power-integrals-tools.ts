import type {Activity} from "./public-activities";
import {decimal} from "./public-am-derived-function-tools";

export type P1PowerIntegralsModel="p1SlopeFamily"|"p1RaisePower"|"p1InnerMultiplier"|"p1DirectedIntegral"|"p1LimitWindow";
const curves=[
  {name:"2x",tex:"2x",base:"x^2",f:(x:number)=>2*x,F:(x:number)=>x*x},
  {name:"3x²−3",tex:"3x^2-3",base:"x^3-3x",f:(x:number)=>3*x*x-3,F:(x:number)=>x**3-3*x},
  {name:"2−2x",tex:"2-2x",base:"2x-x^2",f:(x:number)=>2-2*x,F:(x:number)=>2*x-x*x},
  {name:"3x²",tex:"3x^2",base:"x^3",f:(x:number)=>3*x*x,F:(x:number)=>x**3},
  {name:"4−x²",tex:"4-x^2",base:"4x-x^3/3",f:(x:number)=>4-x*x,F:(x:number)=>4*x-x**3/3}
];
const exponents=[2,3,.5,-.5,-2,-3,-1,1.5,-1.5,0];
const linear=[[2,1],[3,-2],[-2,5],[4,3],[-1,6],[1,0]];
const limits=[
  {name:"1/√x",tex:"x^{-1/2}",n:-.5,tail:false},
  {name:"1/x²",tex:"x^{-2}",n:-2,tail:false},
  {name:"x^(−2/3)",tex:"x^{-2/3}",n:-2/3,tail:false},
  {name:"1/x²",tex:"x^{-2}",n:-2,tail:true},
  {name:"1/√x",tex:"x^{-1/2}",n:-.5,tail:true},
  {name:"x^(−3/2)",tex:"x^{-3/2}",n:-1.5,tail:true}
];
export const integralLabel=(x:number)=>decimal(+x.toFixed(5));
const f=integralLabel;
export function powerTrial(model:P1PowerIntegralsModel,v:number[]){
  const [step,k,c,view]=v;
  const family=model==="p1SlopeFamily",power=model==="p1RaisePower",inner=model==="p1InnerMultiplier",
    directed=model==="p1DirectedIntegral",limit=model==="p1LimitWindow";
  const rule=curves[family||directed?k-1:0],end=limits[limit?k-1:0];
  const [a,b]=linear[inner?k-1:5];
  const n=inner?exponents[c-1]:limit?end.n:power?exponents[k-1]:2;
  const m=n+1,mult=power||inner?step:1,coefficient=m===0?null:mult/(a*m);
  const x=family||directed?step/2:0,u=directed?c/2:0;
  const constant=family?c:0;
  const top=rule.F(x)+constant,base=rule.F(u)+constant,slope=rule.f(x),difference=top-base;
  // Each move multiplies the cutoff by four, or divides it by four.
  const endpoint=end.tail?4**step:4**(-step);
  const partial=(j:number)=>c*(end.tail?4**(j*m)-1:1-4**(-j*m))/m;
  const finite=end.tail?m<0:m>0,total=finite?c/Math.abs(m):null;
  const affine=(a===1?"":a===-1?"−":a)+"x"+(b===0?"":b>0?"+"+b:"−"+Math.abs(b));
  const name=inner?"("+affine+")":"x";
  const title=family?"Gradient "+rule.name:directed?"Integrate "+rule.name:
    limit?"Integrand "+c+" × "+end.name:"Integrate "+mult+" × "+name+"^("+f(n)+")";
  const caption=family?"x = "+f(x):directed?"Upper limit "+f(x):limit?
    (end.tail?"Right end ":"Left end 1/")+4**step:"Multiplier "+mult;
  const formula=family?"\\int("+rule.tex+")\\,dx="+rule.base+"+C":
    directed?"\\int_{"+u+"}^{"+x+"}("+rule.tex+")\\,dx=\\left["+rule.base+"\\right]_{"+u+"}^{"+x+"}":
    limit?"\\int_{"+(end.tail?"1":"s")+"}^{"+(end.tail?"s":"1")+"}"+c+end.tex+"\\,dx":
    m===0?"n+1=0":inner?"\\int k(ax+b)^n\\,dx=\\frac{k(ax+b)^{n+1}}{a(n+1)}+C":"\\int kx^n\\,dx=\\frac{kx^{n+1}}{n+1}+C";
  const report=family?"C = "+f(c)+". Height "+f(top)+". Slope "+f(slope)+".":
    directed?"From "+f(u)+" to "+f(x)+". Difference "+f(difference)+".":
    limit?"Cutoff "+(end.tail?endpoint:"1/"+4**step)+". Partial "+f(partial(step))+". "+(finite?"Limit "+f(total!)+".":"No finite limit."):
    coefficient===null?"New power zero. The power rule does not apply.":
    "New power "+f(m)+". Coefficient "+f(coefficient)+". Recovered multiplier "+f(coefficient*m*a)+".";
  const hint=family?"The dashed curve has C = 0. Move the solid one vertically, then compare the tangent at a fixed input.":
    directed?"Shading shows the region between the bounds. The integral uses signed heights and the direction from the lower limit to the upper limit.":
    limit?"Each bar shows an integral with a finite cutoff. Track the growing total. A limit must be justified algebraically.":
    "Work where the base is positive. Raise the power by one and divide by the new exponent."+(inner?" Divide by the inner slope as well.":"")+" Check by differentiation.";
  return {step,k,c,view,family,power,inner,directed,limit,rule,end,a,b,n,m,mult,coefficient,x,u,constant,
    top,base,slope,difference,endpoint,partial,finite,total,title,caption,formula,report,hint};
}
function lab(title:string,model:P1PowerIntegralsModel,first:Activity["fields"][number],size:number,third:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[first,["Case",1,size,1],third,["View",0,2,1]],guide,result:v=>powerTrial(model,v).report};
}
export const p1PowerIntegralsLabs:Record<P1PowerIntegralsModel,Activity>={
  p1SlopeFamily:lab("One gradient, many curves","p1SlopeFamily",["Twice x",-6,6,1],curves.length,["Constant",-4,4,1],[
    "Pick a gradient function.","Move the probe to a point where the tangent is horizontal.","Change C and track the height and slope separately."
  ]),
  p1RaisePower:lab("Reverse the power rule","p1RaisePower",["Multiplier",1,12,1],exponents.length,["Check direction",0,1,1],[
    "Choose an index and predict the raised index.","Read the resulting coefficient.","Switch to differentiation to recover the starting multiplier."
  ]),
  p1InnerMultiplier:lab("Undo an inner slope","p1InnerMultiplier",["Multiplier",1,12,1],linear.length,["Power choice",1,exponents.length,1],[
    "Read the coefficient of x inside the brackets.","Use both factors to find the outside coefficient.","Try a negative inner slope and check the sign."
  ]),
  p1DirectedIntegral:lab("Move the two bounds","p1DirectedIntegral",["Twice upper limit",-6,6,1],curves.length,["Twice lower limit",-6,6,1],[
    "Locate both bounds on the axis.","Compare the values of an antiderivative there.","Reverse the direction or match the bounds and check the result."
  ]),
  p1LimitWindow:lab("Approach an improper endpoint","p1LimitWindow",["Cutoff stage",1,8,1],limits.length,["Multiplier",1,4,1],[
    "Move a finite cutoff towards zero or out to the right.","Compare the partial integrals as the interval widens.","Check the exponent after integration to justify the limit."
  ])
};
export const isP1PowerIntegralsModel=(key:string):key is P1PowerIntegralsModel=>Object.hasOwn(p1PowerIntegralsLabs,key);
