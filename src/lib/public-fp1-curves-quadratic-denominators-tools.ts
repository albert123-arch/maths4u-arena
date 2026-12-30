import type {Activity} from "./public-activities";
import {sketch,quotient,valueTable,valuePairs,type Point} from "./public-fp1-rational";
import {polynomialTex as tex} from "./public-fp1-roots";
import type {ProofTrial} from "./public-fp1-proof";
export type FP1RationalQuadraticModel="fp1RatPoleCount"|"fp1RatMiddle"|"fp1RatOrder"|"fp1RatSmooth"|"fp1RatLevel";
export function quadraticCurveTrial(model:FP1RationalQuadraticModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RatPoleCount"){
    const k=j?-3:3,a=Math.sqrt(Math.max(0,-i)),poles=i>0?[]:i===0?[0]:[-a,a];
    const f=(x:number)=>poles.includes(x)?null:quotient(k,x*x+i);
    return {title:"When do the branches separate?",formula:"f(x)=\\frac{"+k+"}{"+tex([1,0,i])+"}",
      caption:"Discriminant "+(-4*i)+" · poles "+poles.length,
      guide:"The numerator never vanishes. Use the discriminant to predict the pole count. At zero constant there is a double factor, so the two adjacent branches have the same sign.",
      hint:"A positive discriminant gives two distinct real zeros. A zero discriminant gives a repeated real zero. A negative discriminant leaves the domain unbroken.",
      bridge:"x^2="+(-i),
      report:"Poles = "+poles.length+". Branches = "+(poles.length+1)+". "+(i>0?"No real denominator zeros.":i?"Two simple zeros.":"A double zero."),
      panel:sketch(f,{poles,asymptote:()=>0,points:i?[[0,k/i]]:[]}),
      table:valueTable("Signs to four decimal places",[-2,-1,0,1,2],f)};
  }
  if(model==="fp1RatMiddle"){
    const f=(x:number)=>quotient(j?i*x:i,x*x-4);
    const g=(x:number)=>quotient(j?-i*(x*x+4):-2*i*x,(x*x-4)**2);
    return {title:"A turn or a crossing?",formula:"f(x)=\\frac{"+(j?tex([i,0]):i)+"}{x^2-4}",
      caption:"Poles at −2 and 2",
      guide:"Watch the marked point on the central branch. The denominator is unchanged. A constant numerator gives a turn at zero. A linear numerator gives a crossing with a non-zero slope.",
      hint:"In the derivative the denominator is a square. Read the numerator sign on each interval. Never connect two branches through an excluded input.",
      bridge:"f'(x)=\\frac{"+(j?tex([-i,0,-4*i]):tex([-2*i,0]))+"}{(x^2-4)^2}",
      report:"At zero, height = "+f(0)+". Gradient = "+g(0)+". "+(j?"Crossing.":"Local maximum."),
      panel:sketch(f,{poles:[-2,2],asymptote:()=>0,points:[[0,f(0)!]]}),
      table:valuePairs("Results to four decimal places",[-3,-1,0,1,3],f,g,"Height","Gradient")};
  }
  if(model==="fp1RatOrder"){
    const u=tex([1,-i]),f=(x:number)=>quotient(j?2*(x-i):2,(x-i)**2);
    return {title:"One pole with two possible shapes",formula:"f(x)=\\frac{"+(j?"2("+u+")":2)+"}{("+u+")^2}",
      caption:"Surviving copies = "+(2-j),
      guide:"The two marked inputs are one unit either side of the pole. Change the numerator to share one factor and compare the new left branch with the old one.",
      hint:"With two remaining copies the denominator has the same sign on both sides. With one copy remaining the sign reverses at the pole.",
      bridge:"f(x)=\\frac{2}{("+u+")"+(j?"":"^2")+"},\\quad x\\ne "+i,
      report:"Left tends to "+(j?"negative":"positive")+" infinity. Right tends to positive infinity.",
      panel:sketch(f,{poles:[i],asymptote:()=>0,points:[[i-1,j?-2:2],[i+1,2]]}),
      table:valueTable("Approach both sides",[i-1,i-.5,i,i+.5,i+1],f)};
  }
  if(model==="fp1RatSmooth"){
    const m=j?-2*i:2*i,q=i*i,f=(x:number)=>m*x/(x*x+q),g=(x:number)=>m*(q-x*x)/(x*x+q)**2;
    return {title:"Two turns, no vertical asymptote",formula:"f(x)=\\frac{"+tex([m,0])+"}{x^2+"+q+"}",
      caption:"Stationary inputs "+(-i)+" and "+i,
      guide:"There are no gaps in the real domain. Track the two stationary points as the positive scale changes. Compare their heights and their distances from the origin.",
      hint:"The quotient rule gives a denominator that is always positive. The derivative changes sign when the square of the input equals the square of the scale.",
      bridge:"f'(x)=\\frac{"+m+"("+q+"-x^2)}{(x^2+"+q+")^2}",
      report:"Maximum at x = "+m/2+". Minimum at x = "+(-m/2)+". Heights = 1 and -1.",
      panel:sketch(f,{points:[[-i,j?1:-1],[i,j?-1:1]],asymptote:()=>0,yStep:.5}),
      table:valuePairs("Results to four decimal places",[-i-1,-i,0,i,i+1],f,g,"Height","Gradient")};
  }
  const m=j?-1:1,same=Math.abs(i)===2,poles=same?[-i]:[-2,2];
  const f=(x:number)=>quotient(2*(x*x-4)+m*(x-i),x*x-4);
  const holes:Point[]=same?[[i,2+m/(2*i)]]:[];
  return {title:"A genuine crossing or a hole?",formula:"f(x)=2"+(j?"-":"+")+"\\frac{"+tex([1,-i])+"}{x^2-4}",
    caption:"Candidate crossing at x = "+i,
    guide:"Look for an intersection with the horizontal line at two. Move the numerator zero onto a denominator zero. The cancelled factor removes a pole but leaves the old input excluded.",
    hint:"At a permitted input the numerator of the correction changes sign. At a cancelled input, evaluate the simplified rule to find the open circle instead.",
    bridge:same?"f(x)=2"+(j?"-":"+")+"\\frac1{"+tex([1,i])+"}":"f("+i+")=2",
    report:"Poles = "+poles.length+". "+(same?"Hole height = "+holes[0][1]+". No crossing.":"Crossing at x = "+i+"."),
    panel:sketch(f,{poles,holes,asymptote:()=>2,points:same?[]:[[i,2]]}),
    table:valueTable("Values to four decimal places",[-3,-2,-1,0,1,2,3],f)};
}
function lab(key:FP1RationalQuadraticModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>quadraticCurveTrial(key,v).report};
}
export const fp1RationalQuadraticLabs:Record<FP1RationalQuadraticModel,Activity>={
  fp1RatPoleCount:lab("fp1RatPoleCount","Watch two poles merge",[["constant",-3,3,1],["Negate the numerator",0,1,1],["View",0,2,1]],[
    "Compare the denominator with zero.","Move from two real zeros to a repeated one.","Increase the constant until the poles disappear."
  ]),
  fp1RatMiddle:lab("fp1RatMiddle","Trace the central branch",[["multiplier",1,6,1],["Include a factor of x above",0,1,1],["View",0,2,1]],[
    "Find the two poles.","Inspect the derivative around the origin.","Replace the constant by a linear numerator."
  ]),
  fp1RatOrder:lab("fp1RatOrder","Count the uncancelled copies",[["pole",-3,3,1],["Cancel one copy",0,1,1],["View",0,2,1]],[
    "Approach the pole from each side.","Cancel one denominator factor.","Predict which branch changes sign."
  ]),
  fp1RatSmooth:lab("fp1RatSmooth","Locate two smooth turns",[["scale",1,4,1],["Reverse the graph vertically",0,1,1],["View",0,2,1]],[
    "Check the denominator is positive.","Follow both stationary points.","Investigate which coordinates stay fixed."
  ]),
  fp1RatLevel:lab("fp1RatLevel","Verify a possible crossing",[["candidate",-3,3,1],["Reverse the correction",0,1,1],["View",0,2,1]],[
    "Find the horizontal asymptote.","Check the crossing against the poles.","Inspect the open circle when a factor cancels."
  ])
};
export const isFP1RationalQuadraticModel=(key:string):key is FP1RationalQuadraticModel=>Object.hasOwn(fp1RationalQuadraticLabs,key);
