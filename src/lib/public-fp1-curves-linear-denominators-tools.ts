import type {Activity} from "./public-activities";
import {sketch,display,quotient,valuePairs,type Curve,type Point} from "./public-fp1-rational";
import {polynomialTex as tex} from "./public-fp1-roots";
import type {ProofTrial} from "./public-fp1-proof";
export type FP1RationalLinearModel="fp1RatTranslated"|"fp1RatTangent"|"fp1RatExtrema"|"fp1RatBound"|"fp1RatAxisCount";
const slopeTable=(xs:number[],f:Curve,g:Curve)=>valuePairs("Heights and gradients to four decimal places",xs,f,g,"Height","Gradient");
export function linearCurveTrial(model:FP1RationalLinearModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RatTranslated"){
    const k=j?-2:2,f=(x:number)=>quotient(x-i+k,x-i),g=(x:number)=>quotient(-k,(x-i)**2);
    const d=tex([1,-i]);
    return {title:"Two directions, one pole",formula:"f(x)=1"+(j?"-":"+")+"\\frac{2}{"+d+"}",
      caption:"Pole "+i+" · horizontal level 1",
      guide:"Each dot lies one unit horizontally from the pole. Compare the heights with the horizontal asymptote. Decide whether each separate branch increases or decreases.",
      hint:"The denominator of the derivative is a square. The numerator sets the sign everywhere in the domain. The two intervals must be considered separately.",
      bridge:"f'(x)=\\frac{"+(-k)+"}{("+d+")^2}",
      report:"Left height = "+(1-k)+". Right height = "+(1+k)+". Each branch "+(j?"increases.":"decreases."),
      panel:sketch(f,{poles:[i],asymptote:()=>1,points:[[i-1,1-k],[i+1,1+k]]}),
      table:slopeTable([i-2,i-1,i,i+1,i+2],f,g)};
  }
  if(model==="fp1RatTangent"){
    const k=j?-4:4,f=(x:number)=>quotient(x*x+k,x),g=(x:number)=>quotient(x*x-k,x*x);
    const v=f(i),m=g(i);
    return {title:"Where is the tangent horizontal?",formula:"f(x)=x"+(j?"-":"+")+"\\frac4x",
      caption:i?"x = "+i+" · gradient "+display(m):"No tangent at the pole",
      guide:"A fine dashed line is tangent at the selected point. Compare its slope with zero. At the excluded input the curve has no point or tangent. Gradients are rounded to four decimal places.",
      hint:"Set the derivative equal to zero and check the denominator. Changing the sign of the remainder can remove both stationary points.",
      bridge:"f'(x)=1"+(j?"+":"-")+"\\frac4{x^2}",
      report:i?"Height = "+display(v)+". Gradient = "+display(m)+". "+(m===0?"Stationary.":"Non-stationary."):"Zero is outside the domain.",
      panel:sketch(f,{poles:[0],asymptote:x=>x,probe:i,yStep:2,
        compare:m===null||v===null?undefined:x=>v+m*(x-i)}),
      table:slopeTable([-3,-2,-1,1,2,3],f,g)};
  }
  if(model==="fp1RatExtrema"){
    const m=j?-1:1,u=tex([1,-i]),f=(x:number)=>quotient(m*((x-i)**2+1),x-i);
    const g=(x:number)=>quotient(m*((x-i)**2-1),(x-i)**2);
    return {title:"Identify both local turns",formula:"u="+u+",\\quad f(x)="+(j?"-u-":"u+")+"\\frac1u",
      caption:"Stationary inputs "+(i-1)+" and "+(i+1),
      guide:"Locate the two marked points. On each side of a point, compare the sign of the derivative. Changing the overall sign reflects the curve but leaves the stationary inputs fixed.",
      hint:"A change from positive to negative gives a local maximum. A change from negative to positive gives a local minimum. The pole between them stays excluded.",
      bridge:"f'(x)="+(j?"-1+":"1-")+"\\frac1{u^2}",
      report:"Local maximum at x = "+(i-m)+". Local minimum at x = "+(i+m)+".",
      panel:sketch(f,{poles:[i],asymptote:x=>m*(x-i),points:[[i-1,-2*m],[i+1,2*m]]}),
      table:slopeTable([i-2,i-1,i-.5,i+.5,i+1,i+2],f,g)};
  }
  if(model==="fp1RatBound"){
    const k=j?4:1,f=(x:number)=>quotient(i*x*x-k,x),g=(x:number)=>quotient(i*x*x+k,x*x),b=2*i-k/2,m=i+k/4;
    return {title:"Can a tangent reach the bound?",formula:"f(x)="+tex([i,0])+"-\\frac{"+k+"}{x}",
      caption:"At x = 2 · gradient "+m,
      guide:"The straight asymptote has the chosen slope. Compare it with the tangent at two. Inspect gradients farther from zero, then explain why the difference is always positive.",
      hint:"For every non-zero real input the positive numerator divided by its square is strictly positive. This contribution approaches zero as the magnitude of the input grows.",
      bridge:"f'(x)="+i+"+\\frac{"+k+"}{x^2}>"+i,
      report:"Line slope = "+i+". Tangent slope = "+m+". Excess = "+k/4+".",
      panel:sketch(f,{poles:[0],points:[[2,b]],asymptote:x=>i*x,compare:x=>b+m*(x-2),yStep:Math.max(2,i)}),
      table:slopeTable([-10,-2,-1,1,2,10],f,g)};
  }
  const d=j?2:1,k=d*d,f=(x:number)=>quotient(x*x+i*x+k,x),g=(x:number)=>quotient(x*x-k,x*x);
  const disc=i*i-4*k,count=disc<0?0:disc===0?1:2;
  const zeros:Point[]=disc<0?[]:disc===0?[[-i/2,0]]:[[(-i-Math.sqrt(disc))/2,0],[(-i+Math.sqrt(disc))/2,0]];
  return {title:"When does a branch touch the axis?",formula:"f(x)="+tex([1,i])+"+\\frac{"+k+"}{x}",
    caption:"Vertical shift "+i+" · intercepts "+count,
    guide:"The dots mark the local turns and any crossings of the horizontal axis. Move the graph until a turn lies on the axis. Compare the intercept count with the sign of the discriminant.",
    hint:"Multiply the zero equation by the non-zero input. The resulting quadratic has non-zero constant, so every real solution is allowed.",
    bridge:tex([1,i,k])+"=0,\\quad \\Delta="+disc,
    report:"Left turn = "+(i-2*d)+". Right turn = "+(i+2*d)+". Distinct zeros = "+count+".",
    panel:sketch(f,{poles:[0],asymptote:x=>x+i,yStep:2,points:[[-d,i-2*d],[d,i+2*d],...disc===0?[]:zeros]}),
    table:slopeTable([-2*d,-d,d,2*d],f,g)};
}
function lab(key:FP1RationalLinearModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>linearCurveTrial(key,v).report};
}
export const fp1RationalLinearLabs:Record<FP1RationalLinearModel,Activity>={
  fp1RatTranslated:lab("fp1RatTranslated","Locate the two branches",[["pole",-3,3,1],["Reverse the reciprocal term",0,1,1],["View",0,2,1]],[
    "Move the vertical asymptote.","Check the heights one step either side.","Use the derivative to confirm each direction."
  ]),
  fp1RatTangent:lab("fp1RatTangent","Watch the tangent rotate",[["probe",-4,4,1],["Subtract the reciprocal term",0,1,1],["View",0,2,1]],[
    "Move along a branch.","Find where the tangent is horizontal.","Compare the sign of the gradient after changing the remainder."
  ]),
  fp1RatExtrema:lab("fp1RatExtrema","Classify two turning points",[["centre",-3,3,1],["Reflect in the horizontal axis",0,1,1],["View",0,2,1]],[
    "Find the stationary inputs.","Classify the point to the left of the pole.","Reflect the graph and compare both classifications."
  ]),
  fp1RatBound:lab("fp1RatBound","Prove a lower gradient bound",[["slope",1,6,1],["Use four in the reciprocal term",0,1,1],["View",0,2,1]],[
    "Compare the tangent slope with the sloping line.","Vary the size of the reciprocal term.","Decide whether the bound can be attained."
  ]),
  fp1RatAxisCount:lab("fp1RatAxisCount","Count intercepts from the turns",[["vertical shift",-4,4,1],["Use a remainder of four",0,1,1],["View",0,2,1]],[
    "Move the turning points vertically.","Identify tangency to the horizontal axis.","Check the count with a discriminant."
  ])
};
export const isFP1RationalLinearModel=(key:string):key is FP1RationalLinearModel=>Object.hasOwn(fp1RationalLinearLabs,key);
