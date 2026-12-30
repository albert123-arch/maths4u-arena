import type {Activity} from "./public-activities";
import {sketch,quotient,display,valueTable,type Point} from "./public-fp1-rational";
import {polynomialTex as tex} from "./public-fp1-roots";
import type {ProofTrial} from "./public-fp1-proof";
export type FP1RationalIntroductionModel="fp1RatDomain"|"fp1RatIntercepts"|"fp1RatCancellation"|"fp1RatSides"|"fp1RatMultiplicity";
const line=(i:number)=>tex([1,-i]);
export function rationalIntroTrial(model:FP1RationalIntroductionModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RatDomain"){
    const f=(x:number)=>quotient(j?x-i:1,x-i),d=line(i);
    return {title:"Read the original denominator",formula:"f(x)=\\frac{"+(j?d:1)+"}{"+d+"}",
      caption:"Excluded input "+i+" · "+(j?"hole":"vertical asymptote"),
      guide:"Move the excluded input. A dashed vertical line marks a pole, where the curve grows without bound in magnitude. An open circle marks a missing point at a finite height.",
      hint:"A denominator zero must always be excluded. Cancel common factors to see what happens nearby. In the constant case the function still has one missing input.",
      bridge:j?"f(x)=1\\quad(x\\ne "+i+")":"x\\ne "+i,
      report:"Excluded = "+i+". "+(j?"Hole at ("+i+", 1).":"Vertical asymptote at x = "+i+"."),
      panel:sketch(f,j?{holes:[[i,1]]}:{poles:[i]}),
      table:valueTable("At and beside the break",[i-1,i-.5,i,i+.5,i+1],f)};
  }
  if(model==="fp1RatIntercepts"){
    const h=j?-2:2,f=(x:number)=>quotient(x-i,x-h),same=i===h,b=i/h;
    const points:Point[]=same||!i?[[0,b]]:[[i,0],[0,b]];
    return {title:"Which candidates are on the axes?",formula:"f(x)=\\frac{"+line(i)+"}{"+line(h)+"}",
      caption:"Test the input "+i+" before marking it",
      guide:"The numerator supplies a candidate for an x-intercept. Only included points are filled. Check the y-intercept separately by setting the input to zero.",
      hint:"If both factors vanish at the same input, cancellation gives a constant line with a hole. When the numerator vanishes at zero, both intercepts are the origin.",
      bridge:"f(0)="+b,
      report:"x-intercept = "+(same?"none":i)+". y-intercept = "+b+".",
      panel:sketch(f,{points,...same?{holes:[[i,1]]}:{poles:[h]}}),
      table:valueTable("Check the candidates",Array.from(new Set([i,0,h,-1,1])).sort((a,b)=>a-b),f)};
  }
  if(model==="fp1RatCancellation"){
    const p=[1,0,j-i*i],f=(x:number)=>quotient(x*x-i*i+j,x-i);
    return {title:"What survives cancellation?",formula:"f(x)=\\frac{"+tex(p)+"}{"+line(i)+"}",
      caption:"Denominator zero at "+i,
      guide:"The difference of two squares gives a line with one missing point. Add one to the numerator and watch the line become the sloping asymptote of two branches.",
      hint:"At the excluded input the original numerator is zero or one. A remainder of one leaves a term that becomes unbounded near the break.",
      bridge:"f(x)="+line(-i)+(j?"+\\frac1{"+line(i)+"}":"")+",\\quad x\\ne "+i,
      report:"Remainder = "+j+". "+(j?"Vertical asymptote at "+i+".":"Hole at ("+i+", "+2*i+")."),
      panel:sketch(f,{yStep:2,...j?{poles:[i],asymptote:x=>x+i}:{holes:[[i,2*i]]}}),
      table:valueTable("Local values",[i-1,i-.5,i,i+.5,i+1],f)};
  }
  if(model==="fp1RatSides"){
    const k=j?-1:1,d=2**(-i),f=(x:number)=>quotient(k,x-1),a=1-d,b=1+d,t=k/d;
    return {title:"Approach from left and right",formula:"f(x)=\\frac{"+k+"}{x-1}",
      caption:"Distance "+(i?"1/"+2**i:"1")+" · rescaled y-axis",
      guide:"The two marked inputs are equally far from one. Halve the distance and read the heights. The vertical scale changes so both values stay visible.",
      hint:"Each denominator has the same magnitude and opposite sign. Halving the distance doubles both magnitudes. Reversing the numerator swaps the signs.",
      bridge:"f(1-d)=-\\frac{"+k+"}{d},\\quad f(1+d)=\\frac{"+k+"}{d}",
      report:"Left = "+(-t)+". Right = "+t+". Left branch tends to "+(j?"positive":"negative")+" infinity.",
      panel:sketch(f,{poles:[1],points:[[a,-t],[b,t]],yStep:Math.max(1,Math.abs(t)/4)}),
      table:valueTable("Inputs rounded to four decimal places",[a,1,b],f)};
  }
  const h=j?2:-1,f=(x:number)=>quotient(x-2,(x-2)*(x-h));
  return {title:"Cancel just one factor",formula:"f(x)=\\frac{x-2}{"+(j?"(x-2)^2":"(x-2)(x+1)")+"}",
    caption:"Probe x = "+i+" · value = "+display(f(i)),
    guide:"The probe marks an input of the original expression. Check the remaining denominator after removing one common factor. An open circle shows a finite missing value.",
    hint:"With two distinct factors there is a hole at two and a pole at negative one. With the repeated factor there is still a denominator zero at two after cancellation.",
    bridge:"f(x)=\\frac1{"+line(h)+"},\\quad x\\ne "+(j?"2":"-1,\\ x\\ne 2"),
    report:"Pole = "+h+". Hole = "+(j?"none":"(2, 1/3)")+". Probe = "+display(f(i))+".",
    panel:sketch(f,{probe:i,poles:[h],holes:j?[]:[[2,1/3]]}),
    table:valueTable("Original domain, values to four decimal places",[-2,-1,0,1,2,3],f)};
}
function lab(key:FP1RationalIntroductionModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>rationalIntroTrial(key,v).report};
}
export const fp1RationalIntroductionLabs:Record<FP1RationalIntroductionModel,Activity>={
  fp1RatDomain:lab("fp1RatDomain","Move an excluded input",[["excluded input",-3,3,1],["Match the numerator to the denominator",0,1,1],["View",0,2,1]],[
    "Move the denominator zero.","Replace the numerator by the same expression.","Compare a missing point with a pole."
  ]),
  fp1RatIntercepts:lab("fp1RatIntercepts","Find genuine axis intercepts",[["numerator zero",-3,3,1],["Put the denominator zero at negative two",0,1,1],["View",0,2,1]],[
    "Locate the candidate zero.","Test it in the denominator.","Move the excluded value and check the axes again."
  ]),
  fp1RatCancellation:lab("fp1RatCancellation","Repair a break or leave a pole?",[["shared value",-3,3,1],["Add one to the numerator",0,1,1],["View",0,2,1]],[
    "Cancel a common factor but retain the restriction.","Locate the open circle.","Change only the numerator and inspect the new break."
  ]),
  fp1RatSides:lab("fp1RatSides","Approach a vertical asymptote",[["halvings",0,6,1],["Reverse the sign of the numerator",0,1,1],["View",0,2,1]],[
    "Compare equal distances on both sides.","Halve the distance and check both values.","Reverse the numerator and predict the signs."
  ]),
  fp1RatMultiplicity:lab("fp1RatMultiplicity","Count surviving factors",[["probe",-3,3,1],["Repeat the factor in the denominator",0,1,1],["View",0,2,1]],[
    "Test the original denominator.","Cancel only one copy of a common factor.","Compare the two breaks with the repeated-factor case."
  ])
};
export const isFP1RationalIntroductionModel=(key:string):key is FP1RationalIntroductionModel=>Object.hasOwn(fp1RationalIntroductionLabs,key);
