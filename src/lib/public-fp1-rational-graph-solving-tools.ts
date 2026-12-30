import type {Activity} from "./public-activities";
import {bandText,display,levelTest,quotient,realInputs,signBands,sketch,sliceGraph,valuePairs,type Triple,type Point} from "./public-fp1-rational";
import {polynomialTex as tex} from "./public-fp1-roots";
import type {ProofTrial} from "./public-fp1-proof";
export type FP1RationalGraphSolvingModel="fp1RatLineMeet"|"fp1RatAbove"|"fp1RatThreeBranches"|"fp1RatIsolated"|"fp1RatPuncture";
const bandGuide=" Read the solution below the scale. Open ends are excluded, filled ends are included and arrows continue indefinitely. Boundary values are rounded to four decimal places where needed.";
function inequality(p:Triple,q:Triple,k:number,below:boolean,equal:boolean,feature:Parameters<typeof sliceGraph>[3]={}){
  const graph=sliceGraph(p,q,k,feature),{inputs,excluded}=levelTest(p,q,k);
  const gap=(x:number)=>{
    const v=graph.at(x);return v===null?null:below?k-v:v-k;
  };
  const bands=signBands(gap,inputs??[],excluded,equal);
  const relation=below?(equal?"≤":"<"):(equal?"≥":">");
  return {caption:"f(x) "+relation+" "+k+" · bands "+bands.length,
    report:"Level = "+k+". Intersections = "+inputs!.length+". "+bandText(bands)+".",
    panel:{...graph,bands},table:valuePairs("Signed test to four decimal places",[-3,-2,-1,0,1,2,3],graph.at,gap,"Curve",below?"Line − curve":"Curve − line")};
}
export function graphSolveTrial(model:FP1RationalGraphSolvingModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RatLineMeet"){
    const m=j?-1:1,f=(x:number)=>quotient(2,x-1),g=(x:number)=>m*x+i;
    const row:Triple=[m,i-m,-i-2],roots=realInputs(row,[1])!,d=(i-m)**2+4*m*(i+2);
    return {title:"Count the intersections",formula:"f(x)=\\frac2{x-1},\\quad y="+tex([m,i]),
      caption:"Line intercept "+i+" · points "+roots.length,
      guide:"Move the fine dashed line. Solve the intersection equation away from the vertical asymptote. The dots mark distinct solutions. Displayed input values are rounded to four decimal places.",
      hint:"Multiply the equation by x minus one. The resulting quadratic has no root at one. Its discriminant decides how many crossings or contacts occur.",
      bridge:tex(row)+"=0,\\quad \\Delta="+d,
      report:"Discriminant = "+d+". Points = "+roots.length+". "+(roots.length?"Inputs = "+roots.map(display).join(", ")+".":"No intersections."),
      panel:sketch(f,{compare:g,poles:[1],points:roots.map((x):Point=>[x,g(x)])}),
      table:valuePairs("Compare heights to four decimal places",[-2,0,1,2,4],f,g,"Curve","Line")};
  }
  if(model==="fp1RatAbove"){
    return {title:"Above a moving line",formula:"f(x)=\\frac{x+1}{x-2}",
      guide:"Compare the curve with the thin horizontal line. The pole at two always separates the branches."+bandGuide,
      hint:"At height one the level equation has no solution. The correction is three divided by x minus two, positive only on the right.",
      bridge:"f(x)-k=\\frac{(1-k)x+1+2k}{x-2}",
      ...inequality([0,1,1],[0,1,-2],i,false,!!j,{asymptote:()=>1})};
  }
  if(model==="fp1RatThreeBranches"){
    return {title:"Below the selected height",formula:"f(x)=\\frac4{x^2-1}",
      guide:"The middle branch is negative. The outer branches are positive. Choose the inputs where the curve lies below the level."+bandGuide,
      hint:"Within the two poles the denominator is negative. The maximum on the central branch is negative four. A tangent there can split a strict solution into two parts.",
      bridge:"f(x)-k=\\frac{4+k-kx^2}{x^2-1}",
      ...inequality([0,0,4],[1,0,-1],i,true,!!j)};
  }
  if(model==="fp1RatIsolated"){
    return {title:"Can one input be the whole answer?",formula:"f(x)=\\frac{2x}{x^2+1}",
      guide:"Each step moves the line by one half. Test whether a strict inequality admits any point at the maximum. Then allow equality."+bandGuide,
      hint:"The denominator is positive, so the numerator of the difference alone sets the sign. The maximum value is one at input one.",
      bridge:"f(x)-k=\\frac{2x-k(x^2+1)}{x^2+1}",
      ...inequality([0,2,0],[1,0,1],i/2,false,!!j,{yStep:.5})};
  }
  return {title:"A missing point inside the answer",formula:"f(x)=\\frac{x^2-4}{x-2}",
    guide:"The graph is a straight line with one missing point. Find where the graph lies above the chosen level."+bandGuide,
    hint:"Use the simpler rule but remove the original excluded input, even if it lies inside the interval. Allowing equality cannot restore the missing point.",
    bridge:"f(x)=x+2,\\quad x\\ne2",
    ...inequality([1,0,-4],[0,1,-2],i,false,!!j,{poles:[],holes:[[2,4]]})};
}
function lab(key:FP1RationalGraphSolvingModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>graphSolveTrial(key,v).report};
}
export const fp1RationalGraphSolvingLabs:Record<FP1RationalGraphSolvingModel,Activity>={
  fp1RatLineMeet:lab("fp1RatLineMeet","Move a straight line",[["intercept",-3,3,1],["Use a falling line",0,1,1],["View",0,2,1]],[
    "Read the vertical asymptote.","Find each intersection algebraically.","Change the slope and count the points again."
  ]),
  fp1RatAbove:lab("fp1RatAbove","Select the parts above a level",[["level",-2,4,1],["Include equality",0,1,1],["View",0,2,1]],[
    "Find where the curve meets the line.","Split the axis at the pole.","Check the band endpoints below the scale."
  ]),
  fp1RatThreeBranches:lab("fp1RatThreeBranches","Compare three branches",[["level",-5,5,1],["Include equality",0,1,1],["View",0,2,1]],[
    "Check the two excluded inputs.","Choose the pieces below the line.","Check the central turn at height negative four."
  ]),
  fp1RatIsolated:lab("fp1RatIsolated","Test a tangent inequality",[["half steps",-3,3,1],["Include equality",0,1,1],["View",0,2,1]],[
    "Use steps of one half.","Move to the maximum height.","Check whether one isolated input is allowed."
  ]),
  fp1RatPuncture:lab("fp1RatPuncture","Keep a missing point out",[["level",-3,5,1],["Include equality",0,1,1],["View",0,2,1]],[
    "Solve the inequality on the line.","Split the answer at the removed point.","Try equality at the missing height."
  ])
};
export const isFP1RationalGraphSolvingModel=(key:string):key is FP1RationalGraphSolvingModel=>Object.hasOwn(fp1RationalGraphSolvingLabs,key);
