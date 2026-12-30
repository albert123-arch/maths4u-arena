import type {Activity} from "./public-activities";
import {levelTable,levelTest,sliceGraph,type Triple} from "./public-fp1-rational";
import {polynomialTex as tex} from "./public-fp1-roots";
import type {ProofTrial} from "./public-fp1-proof";
export type FP1RationalRangeModel="fp1RatGap"|"fp1RatDegenerate"|"fp1RatOmitted"|"fp1RatFalseRoot"|"fp1RatEndpoint";
function experiment(p:Triple,q:Triple,k:number,levels:number[],features:Parameters<typeof sliceGraph>[3]={}){
  const {inputs,kind,d}=levelTest(p,q,k),n=inputs?.length??0;
  return {caption:"Level "+k+" · intersections "+n,
    report:"Level = "+k+". "+kind+". "+(d===null?"":"Discriminant = "+d+". ")+"Allowed points = "+n+". "+(n?"In range.":"Outside range."),
    panel:sliceGraph(p,q,k,features),table:levelTable(p,q,levels)};
}
export function rangeTrial(model:FP1RationalRangeModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RatGap"){
    const c=j?4:1,h=j?4:2;
    return {title:"Which horizontal levels are missing?",formula:"f(x)=x+\\frac{"+c+"}{x}",
      guide:"The fine dashed horizontal line is the proposed height. Dots mark the allowed intersections. Move from the gap to a first contact, then to a level with two distinct inputs.",
      hint:"Multiply the level equation by the non-zero input. Its constant term prevents a zero solution. A non-negative discriminant is now sufficient.",
      bridge:"x^2-kx+"+c+"=0,\\quad\\Delta=k^2-"+4*c,
      ...experiment([1,0,c],[0,1,0],i,[-5,-h,0,h,5],{asymptote:x=>x})};
  }
  if(model==="fp1RatDegenerate"){
    const m=j?-2:2;
    return {title:"When the square term disappears",formula:"f(x)=\\frac{"+tex([m,0])+"}{x^2+1}",
      guide:"Read the level as half the selected number of steps. At height zero the curve still meets the line. Count how many distinct inputs give this height.",
      hint:"For a non-zero level use the discriminant. At zero solve the surviving linear equation. The denominator is strictly positive for every real input.",
      bridge:"kx^2"+(j?"+":"-")+"2x+k=0",
      ...experiment([0,m,0],[1,0,1],i/2,[-1,-.5,0,.5,1],{yStep:.5})};
  }
  if(model==="fp1RatOmitted"){
    const p:Triple=j?[1,0,2]:[1,2,1];
    return {title:"Is the end level included?",formula:"f(x)=1+\\frac{"+(j?"1":"2x")+"}{x^2+1}",
      guide:"Each step raises the horizontal level by one half. Try height one before and after changing the numerator of the correction. Both graphs approach the same height at their ends.",
      hint:"Subtract one from both sides before multiplying. At level one the correction must vanish. A non-zero constant numerator makes this impossible.",
      bridge:j?"(k-1)(x^2+1)=1":"(k-1)(x^2+1)=2x",
      ...experiment(p,[1,0,1],i/2,[0,.5,1,1.5,2],{yStep:.5})};
  }
  if(model==="fp1RatFalseRoot"){
    const h=j?-2:2;
    return {title:"Reject a forbidden input",formula:"f(x)=\\frac{x^2-4}{"+tex([1,-h])+"}",
      guide:"The original formula excludes one input. Use the horizontal line to find the missing height on the reduced straight line. A repeated candidate need not give an actual point.",
      hint:"Multiplying through introduces the cancelled input as a candidate at every height. At the open circle it is the only candidate, and it must be rejected.",
      bridge:"f(x)="+tex([1,h])+",\\quad x\\ne "+h,
      ...experiment([1,0,-4],[0,1,-h],i,[-4,-2,0,2,4],{poles:[],holes:[[h,2*h]],xStep:2})};
  }
  const p:Triple=j?[1,0,-3]:[0,0,4];
  return {title:"Attained and limiting heights",formula:"f(x)="+(j?"1-":"")+"\\frac4{x^2+1}",
    guide:"The turn occurs at the origin input. Compare its height with the level approached at both ends. Count the intersections at each proposed boundary of the range.",
    hint:"The positive fraction has maximum four and approaches zero without reaching it. Subtracting it from one exchanges the upper and lower bounds and changes their heights.",
    bridge:j?"-3\\le f(x)<1":"0<f(x)\\le4",
    ...experiment(p,[1,0,1],i,j?[-4,-3,-1,0,1]:[-1,0,1,3,4])};
}
function lab(key:FP1RationalRangeModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>rangeTrial(key,v).report};
}
export const fp1RationalRangeLabs:Record<FP1RationalRangeModel,Activity>={
  fp1RatGap:lab("fp1RatGap","Find the gap between branches",[["level",-5,5,1],["Increase the remainder to four",0,1,1],["View",0,2,1]],[
    "Slide a line vertically.","Find the first contact on each branch.","Change the remainder and predict both new endpoints."
  ]),
  fp1RatDegenerate:lab("fp1RatDegenerate","Check a linear exception",[["half steps",-3,3,1],["Reflect the curve",0,1,1],["View",0,2,1]],[
    "Each step changes the level by one half.","Find two contacts at an intermediate level.","Check the level zero separately."
  ]),
  fp1RatOmitted:lab("fp1RatOmitted","Test an asymptote level",[["half steps",0,4,1],["Replace the linear correction by one",0,1,1],["View",0,2,1]],[
    "Move to height one.","Identify the remaining equation after cancellation.","Compare a crossed level with an unattained one."
  ]),
  fp1RatFalseRoot:lab("fp1RatFalseRoot","Remove a false solution",[["level",-4,4,1],["Move the cancelled factor to negative two",0,1,1],["View",0,2,1]],[
    "Read the excluded input.","Select the height of the open circle.","Check the two algebraic candidates in the domain."
  ]),
  fp1RatEndpoint:lab("fp1RatEndpoint","Compare a limit with a maximum",[["level",-4,4,1],["Reflect and raise by one",0,1,1],["View",0,2,1]],[
    "Follow the curve to its ends.","Test its limiting height for an actual solution.","Classify the turn at the origin."
  ])
};
export const isFP1RationalRangeModel=(key:string):key is FP1RationalRangeModel=>Object.hasOwn(fp1RationalRangeLabs,key);
