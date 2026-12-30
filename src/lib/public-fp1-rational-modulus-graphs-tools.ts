import type {Activity} from "./public-activities";
import {sketch,display,quotient,valuePairs,type Curve,type RationalSketch} from "./public-fp1-rational";
import type {ProofTrial} from "./public-fp1-proof";
export type FP1RationalModulusModel="fp1RatModPoint"|"fp1RatModPole"|"fp1RatModDiscard"|"fp1RatModVertex"|"fp1RatModGap";
export function modulusTrial(model:FP1RationalModulusModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const rule=j?"Input":"Output",formula=j?"y=f(\\lvert x\\rvert)":"y=\\lvert f(x)\\rvert";
  const guide="Fine dashes show the original where it differs from the solid result. Read heights to four decimal places. ";
  function fold(f:Curve,features:Omit<RationalSketch,"kind"|"at">,xs:number[]){
    const g:Curve=x=>{
      const y=f(j?Math.abs(x):x);
      return j||y===null?y:Math.abs(y);
    };
    const input=j?Math.abs(i):i,y=g(i);
    return {panel:sketch(g,{compare:f,probe:i,...features}),
      table:valuePairs("Compare the two curves at the same input",xs,f,g,"Source","Result"),
      caption:rule+" · x = "+i+" · y = "+display(y),
      report:rule+" modulus. Read f at "+input+". Source there = "+display(f(input))+". Result at "+i+" = "+display(y)+"."};
  }
  if(model==="fp1RatModPoint"){
    return {title:"Does the height stay positive?",formula:"f(x)=x-2,\\quad "+formula,
      guide:guide+"Set a negative input. Change which quantity is inside the modulus and watch the dot. Compare each result with its value at the opposite input.",
      hint:"The output rule keeps the input and makes the height non-negative. The input rule reads the right half twice, even where its height is negative.",
      bridge:j?"y=\\lvert x\\rvert-2":"y=\\lvert x-2\\rvert",
      ...fold(x=>x-2,{points:j?[[-2,0],[0,-2],[2,0]]:[[2,0]]},[-3,-2,0,2,3])};
  }
  if(model==="fp1RatModPole"){
    return {title:"Which side of the pole rises?",formula:"f(x)=\\frac{x+1}{x-2},\\quad "+formula,
      guide:guide+"Count the vertical asymptotes. Move to the left of two. Does that branch rise or fall as it approaches the pole?",
      hint:"The output rule turns negative infinities upwards. The input rule gives two excluded inputs, but removes the only zero because its input was negative.",
      bridge:j?"\\lvert x\\rvert=2\\iff x=\\pm2":"f(x)<0\\iff -1<x<2",
      ...fold(x=>quotient(x+1,x-2),{poles:j?[-2,2]:[2],points:j?[]:[[-1,0]],asymptote:()=>1},[-3,-2,-1,0,1,2,3])};
  }
  if(model==="fp1RatModDiscard"){
    return {title:"What became of the negative pole?",formula:"f(x)=\\frac{x-2}{x+1},\\quad "+formula,
      guide:guide+"The original has a pole at negative one. Compare both rules at that input, then locate the zeros highlighted on the solid curve.",
      hint:"Once the input has been made non-negative the divisor is at least one. This rule creates a pair of zeros from the positive zero of the original.",
      bridge:j?"\\lvert x\\rvert+1\\ge1":"x\\ne -1",
      ...fold(x=>quotient(x-2,x+1),{poles:j?[]:[-1],points:j?[[-2,0],[2,0]]:[[2,0]],asymptote:()=>1},[-2,-1,0,1,2])};
  }
  if(model==="fp1RatModVertex"){
    return {title:"A smooth vertex or a corner?",formula:"f(x)=\\frac{(x-1)^2-4}{2},\\quad "+formula,
      guide:guide+"Trace the curve outwards from zero. Dots mark turns including corners. Identify where the slope jumps and where the tangent is horizontal.",
      hint:"In the output rule both crossings become corners. In the input rule the right branch has a non-zero gradient at zero, so its mirror creates a corner there.",
      bridge:j?"f(0)=-\\tfrac32,\\quad f'(0)=-1":"f(-1)=f(3)=0,\\quad f(1)=-2",
      ...fold(x=>((x-1)**2-4)/2,{points:j?[[-1,-2],[0,-1.5],[1,-2]]:[[-1,0],[1,2],[3,0]]},[-3,-1,0,1,3])};
  }
  return {title:"Can a missing point have a twin?",formula:"f(x)=\\frac{x^2-4}{x-2},\\quad "+formula,
    guide:guide+"The dashed source is a line with a gap. Open circles mark omissions in the result. The two rules treat the input negative two differently.",
    hint:"Simplify the expression only for allowed inputs. Applying the input rule also changes the exclusion. Applying the output rule leaves the exclusion unchanged.",
    bridge:j?"y=\\lvert x\\rvert+2,\\quad x\\ne\\pm2":"y=\\lvert x+2\\rvert,\\quad x\\ne2",
    ...fold(x=>quotient(x*x-4,x-2),{holes:j?[[-2,4],[2,4]]:[[2,4]],points:j?[[0,2]]:[[-2,0]]},[-3,-2,0,2,3])};
}
function lab(key:FP1RationalModulusModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>modulusTrial(key,v).report};
}
export const fp1RationalModulusLabs:Record<FP1RationalModulusModel,Activity>={
  fp1RatModPoint:lab("fp1RatModPoint","Move the modulus signs",[["input",-4,4,1],["Take the modulus of the input",0,1,1],["View",0,2,1]],[
    "Read the value on the dashed line.","Fold negative heights upwards.","Switch to the input rule and try opposite inputs."
  ]),
  fp1RatModPole:lab("fp1RatModPole","Copy a positive exclusion",[["input",-4,4,1],["Take the modulus of the input",0,1,1],["View",0,2,1]],[
    "Find the allowed inputs with height zero.","Trace both sides of the positive pole.","Test whether a second pole appears."
  ]),
  fp1RatModDiscard:lab("fp1RatModDiscard","Remove the negative branch",[["input",-4,4,1],["Take the modulus of the input",0,1,1],["View",0,2,1]],[
    "Check the negative pole.","Switch the rule at the same input.","Explain which half of the source remains."
  ]),
  fp1RatModVertex:lab("fp1RatModVertex","Investigate turns and corners",[["input",-4,4,1],["Take the modulus of the input",0,1,1],["View",0,2,1]],[
    "Find the vertex of the quadratic.","Compare the two sides of each zero.","Change the rule and look near the vertical axis."
  ]),
  fp1RatModGap:lab("fp1RatModGap","Move a missing point",[["input",-5,5,1],["Take the modulus of the input",0,1,1],["View",0,2,1]],[
    "Read the cancelled input.","Check both signs of that input.","Count the holes and zeros separately."
  ])
};
export const isFP1RationalModulusModel=(key:string):key is FP1RationalModulusModel=>Object.hasOwn(fp1RationalModulusLabs,key);
