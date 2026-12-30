import type {Activity} from "./public-activities";
import {sketch,display,quotient,valuePairs} from "./public-fp1-rational";
import {polynomialTex as tex} from "./public-fp1-roots";
import type {ProofTrial} from "./public-fp1-proof";
export type FP1RationalDivisionModel="fp1RatLeading"|"fp1RatDivide"|"fp1RatCrossing"|"fp1RatEndDistance"|"fp1RatRebuild";
const frac=(r:number,q:string)=>r?(r<0?"-":"+")+"\\frac{"+Math.abs(r)+"}{"+q+"}":"";
export function divisionTrial(model:FP1RationalDivisionModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RatLeading"){
    const h=j?-1:1,d=tex([1,-h]),r=4+i*h,f=(x:number)=>quotient(i*x+4,x-h),line=()=>i;
    return {title:"Follow the horizontal level",formula:"f(x)=\\frac{"+tex(i?[i,4]:[4])+"}{"+d+"}",
      caption:"Horizontal level "+i+" · pole "+h,
      guide:"The dashed horizontal line is the quotient from division. When the numerator is constant the quotient is zero. Change the sign in the denominator and inspect both dashed lines.",
      hint:"Subtract the leading multiple of the denominator. The remaining fraction tends to zero at both ends because its numerator is constant.",
      bridge:"f(x)="+i+frac(r,d),
      report:"Horizontal level = "+i+". Remainder = "+r+". Pole = "+h+".",
      panel:sketch(f,{poles:[h],asymptote:line}),
      table:valuePairs("Compare the ends to four decimal places",[-100,-10,10,100],f,line,"Curve","Line")};
  }
  if(model==="fp1RatDivide"){
    const m=j?-1:1,p=[m,2-m,i-2],line=(x:number)=>m*x+2;
    const f=(x:number)=>quotient(m*x*x+(2-m)*x+i-2,x-1);
    return {title:"Which part survives division?",formula:"f(x)=\\frac{"+tex(p)+"}{x-1}",
      caption:"Quotient "+tex([m,2])+" · remainder "+i,
      guide:"Vary the constant in the numerator. The straight line is the quotient. If the remainder vanishes the original input restriction still leaves a hole.",
      hint:"Multiply the quotient by x minus one, then add the remainder. The resulting polynomial must reproduce all three coefficients in the given numerator.",
      bridge:"f(x)="+tex([m,2])+frac(i,"x-1")+",\\quad x\\ne1",
      report:"Slope = "+m+". Intercept = 2. Remainder = "+i+". "+(i?"Two branches.":"Hole at height "+line(1)+"."),
      panel:sketch(f,i?{poles:[1],asymptote:line,yStep:2}:{holes:[[1,line(1)]]}),
      table:valuePairs("Rebuild the numerator",[-2,0,1,3],x=>m*x*x+(2-m)*x+i-2,x=>(x-1)*line(x)+i,"Original","Rebuilt")};
  }
  if(model==="fp1RatCrossing"){
    const h=2*j,line=()=>h,f=(x:number)=>h+2*(x-i)/(x*x+1);
    return {title:"Can a curve meet its asymptote?",formula:"f(x)=\\frac{"+tex(h?[h,2,h-2*i]:[2,-2*i])+"}{x^2+1}",
      caption:"Crossing at ("+i+", "+h+")",
      guide:"Look at the marked point and compare heights just before and after it. The denominator is always positive. Only the sign of the linear remainder changes.",
      hint:"A horizontal asymptote describes the ends of a graph. The curve meets it wherever the remainder is zero and the denominator is non-zero.",
      bridge:"f(x)-"+h+"=\\frac{"+tex([2,-2*i])+"}{x^2+1}",
      report:"Below for x < "+i+". Above for x > "+i+". Horizontal level = "+h+".",
      panel:sketch(f,{asymptote:line,points:[[i,h]],yStep:Math.abs(i)+j>2?2:1}),
      table:valuePairs("Check the crossing to four decimal places",[i-1,i,i+1],f,line,"Curve","Line")};
  }
  if(model==="fp1RatEndDistance"){
    const u=j?-i:i,line=(x:number)=>x-1,f=(x:number)=>quotient(x*x-x+2,x);
    return {title:"The signed vertical gap",formula:"f(x)=\\frac{x^2-x+2}{x}",
      caption:"Input "+u+" · gap "+display(2/u),
      guide:"Follow the probe and compare the curve with the dashed sloping line at the same input. The gap is the curve height minus the line height. Values are rounded to four decimal places.",
      hint:"The gap is two divided by the input. Moving twice as far from zero halves its magnitude. Its sign tells you which graph is above the other.",
      bridge:"f(x)-(x-1)=\\frac2x",
      report:"Input = "+u+". Gap = "+display(2/u)+". Curve "+(j?"below.":"above."),
      panel:sketch(f,{poles:[0],asymptote:line,probe:u,xStep:2,yStep:2}),
      table:valuePairs("Signed gaps to four decimal places",[u,2*u,5*u,10*u],f,x=>quotient(2,x),"Curve","Gap")};
  }
  const r=j?-3:2,p=[1,-i-2,2*i+r],u=i+1,line=(x:number)=>x-2,f=(x:number)=>quotient(x*x+p[1]*x+p[2],x-i);
  return {title:"Same lines, different curves",formula:"f(x)=x-2"+frac(r,tex([1,-i])),
    caption:"Known point ("+u+", "+(line(u)+r)+")",
    guide:"Keep the sloping line fixed and move the vertical asymptote. At the marked input the divisor is one, so the signed gap is exactly the remainder.",
    hint:"For a given pair of asymptotes the remainder determines the displacement from the line. Calculate it from one extra point before reconstructing the numerator.",
    bridge:"f(x)=\\frac{"+tex(p)+"}{"+tex([1,-i])+"}",
    report:"Pole = "+i+". Remainder = "+r+". Numerator coefficients = "+p.join(", ")+".",
    panel:sketch(f,{poles:[i],asymptote:line,points:[[u,line(u)+r]],yStep:2}),
    table:valuePairs("At matching distances from the pole",[i-2,i-1,i+1,i+2],f,line,"Curve","Line")};
}
function lab(key:FP1RationalDivisionModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>divisionTrial(key,v).report};
}
export const fp1RationalDivisionLabs:Record<FP1RationalDivisionModel,Activity>={
  fp1RatLeading:lab("fp1RatLeading","Compare leading terms",[["leading factor",-3,3,1],["Use x plus one below",0,1,1],["View",0,2,1]],[
    "Predict the horizontal level.","Set the leading factor to zero.","Move the pole without changing the horizontal line."
  ]),
  fp1RatDivide:lab("fp1RatDivide","Recover the quotient and remainder",[["remainder",-3,3,1],["Reverse the leading sign",0,1,1],["View",0,2,1]],[
    "Divide the two leading terms.","Reconstruct the numerator.","Set the remainder to zero and locate the hole."
  ]),
  fp1RatCrossing:lab("fp1RatCrossing","Cross a horizontal line",[["crossing input",-3,3,1],["Add a constant level of two",0,1,1],["View",0,2,1]],[
    "Locate a zero of the proper fraction.","Check for a sign change.","Lift the whole graph and its asymptote together."
  ]),
  fp1RatEndDistance:lab("fp1RatEndDistance","Measure the vertical gap",[["distance",1,6,1],["Inspect the negative branch",0,1,1],["View",0,2,1]],[
    "Choose a distance from the pole.","Compare the two heights at that input.","Check the sign on the other branch."
  ]),
  fp1RatRebuild:lab("fp1RatRebuild","Recover a curve from two lines",[["pole",-3,3,1],["Pass below the line on the right",0,1,1],["View",0,2,1]],[
    "Choose the vertical asymptote.","Look one unit to its right.","Change the marked point while keeping the two lines."
  ])
};
export const isFP1RationalDivisionModel=(key:string):key is FP1RationalDivisionModel=>Object.hasOwn(fp1RationalDivisionLabs,key);
