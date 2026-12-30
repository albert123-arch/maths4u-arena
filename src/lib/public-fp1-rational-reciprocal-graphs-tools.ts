import type {Activity} from "./public-activities";
import {sketch,display,quotient,valuePairs,type Curve,type Point,type RationalSketch} from "./public-fp1-rational";
import type {ProofTrial} from "./public-fp1-proof";
export type FP1RationalReciprocalModel="fp1RatInvertPoint"|"fp1RatInvertZero"|"fp1RatInvertHole"|"fp1RatInvertTurn"|"fp1RatInvertSlope";
function invert(f:Curve,i:number,details:Omit<RationalSketch,"kind"|"at">,xs:number[]){
  const g:Curve=x=>{
    const a=f(x);
    return a===null?null:quotient(1,a);
  };
  const a=f(i),b=g(i);
  const reason=a===null?"Source excluded.":!a?"Source zero.":a===b?"Shared point.":"Product = 1.";
  return {panel:sketch(g,{...details,compare:f,probe:i}),
    table:valuePairs("Ordinates to four decimal places",xs,f,g,"f(x)","1/f(x)"),
    caption:"x = "+i+" · reciprocal "+display(b),
    report:"At x = "+i+", f(x) = "+display(a)+". Reciprocal = "+display(b)+". "+reason};
}
export function reciprocalGraphTrial(model:FP1RationalReciprocalModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const guide="Dashed is f, solid is its reciprocal. Read rounded values to four decimal places. ";
  if(model==="fp1RatInvertPoint"){
    const h=j?-1:1;
    return {title:"Same input, new height",formula:"f(x)=\\frac{x"+(j?"+":"-")+"1}{2}",
      guide:guide+"Find the two highlighted points. Move the probe through the zero and notice the change in sign.",
      hint:"A shared ordinate must be equal to its own reciprocal. Multiply by that non-zero value and solve the resulting square equation.",
      bridge:"f(x)^2=1\\iff x="+h+"\\pm2",
      ...invert(x=>(x-h)/2,i,{points:[[h-2,-1],[h+2,1]],poles:[h]},[h-2,h-1,h,h+1,h+2])};
  }
  if(model==="fp1RatInvertZero"){
    return {title:"Read the signs at each pole",formula:"f(x)=\\frac{"+(j?"x^2":"x^2-4")+"}{4}",
      guide:guide+"Start with two simple zeros. After they meet, inspect the two sides of the remaining pole separately.",
      hint:"The reciprocal keeps the sign at every allowed input. A double zero of this quadratic has positive values on both sides.",
      bridge:j?"g(x)=\\frac4{x^2}":"g(x)=\\frac4{x^2-4}",
      ...invert(x=>(x*x-(j?0:4))/4,i,{poles:j?[0]:[-2,2]},[-3,-2,-1,0,1,2,3])};
  }
  if(model==="fp1RatInvertHole"){
    const s=j?-1:1;
    return {title:"A limit of zero with no intercept",formula:"f(x)="+(j?"-":"")+"\\frac{x+2}{x-1}",
      guide:guide+"The open circle is missing from the solid curve. Track what happens there on the dashed graph. The other vertical guide marks a pole of the reciprocal.",
      hint:"Interchanging numerator and denominator gives a formula with a zero at one. It cannot supply a new input to the original domain.",
      bridge:"g(x)="+(j?"-":"")+"\\frac{x-1}{x+2},\\quad x\\ne -2,1",
      ...invert(x=>quotient(s*(x+2),x-1),i,{poles:[-2],holes:[[1,0]],asymptote:()=>s},[-3,-2,0,1,2])};
  }
  if(model==="fp1RatInvertTurn"){
    const s=j?-1:1,points:Point[]=[[0,s*2]];
    return {title:"Inspect a stationary point",formula:"f(x)="+(j?"-":"")+"\\frac{x^2+1}{2}",
      guide:guide+"Trace nearby inputs on the two sides of the dot. Compare the type of each turn. A sign change reflects both graphs.",
      hint:"Differentiating the reciprocal reverses the derivative sign wherever the source is non-zero. Its stationary input is preserved.",
      bridge:"g'(x)=-\\frac{f'(x)}{f(x)^2}",
      ...invert(x=>s*(x*x+1)/2,i,{points},[-2,-1,0,1,2])};
  }
  const c=j?4:2;
  return {title:"When both tails approach zero",formula:"f(x)=\\frac{"+c+"x}{x^2+1}",
    guide:guide+"The long dashes show a sloping line. Test a positive input and its opposite. Describe which side of the line the solid branch occupies.",
    hint:"Divide the quadratic by the new linear denominator. The remainder term tends to zero on both tails, with different signs.",
    bridge:"g(x)=\\frac{x}{"+c+"}+\\frac{1}{"+c+"x}",
    ...invert(x=>c*x/(x*x+1),i,{poles:[0],asymptote:x=>x/c},[-4,-1,0,1,4])};
}
function lab(key:FP1RationalReciprocalModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>reciprocalGraphTrial(key,v).report};
}
export const fp1RationalReciprocalLabs:Record<FP1RationalReciprocalModel,Activity>={
  fp1RatInvertPoint:lab("fp1RatInvertPoint","Follow one ordinate",[["input",-5,5,1],["Move the zero to negative one",0,1,1],["View",0,2,1]],[
    "Choose an input on the dashed line.","Predict the solid curve by dividing one by the height.","Find both points that stay fixed."
  ]),
  fp1RatInvertZero:lab("fp1RatInvertZero","Compare a crossing and a contact",[["input",-4,4,1],["Merge the two roots",0,1,1],["View",0,2,1]],[
    "Locate each zero.","Check the signs on either side.","Merge the roots and compare the infinities."
  ]),
  fp1RatInvertHole:lab("fp1RatInvertHole","Keep the lost input",[["input",-4,4,1],["Reflect both graphs in the horizontal axis",0,1,1],["View",0,2,1]],[
    "Compare the pole of each graph.","Trace the reciprocal towards the open circle.","Read the limiting height at the two ends."
  ]),
  fp1RatInvertTurn:lab("fp1RatInvertTurn","Reverse a local turn",[["input",-4,4,1],["Use a negative quadratic",0,1,1],["View",0,2,1]],[
    "Find the vertex of the dashed curve.","Test both sides of the vertex.","Switch sign and classify the turn again."
  ]),
  fp1RatInvertSlope:lab("fp1RatInvertSlope","Find a hidden straight line",[["input",-5,5,1],["Double the original numerator",0,1,1],["View",0,2,1]],[
    "Increase the size of the input.","Compare the solid curve with the sloping dashed line.","Explain why the sign of the error changes."
  ])
};
export const isFP1RationalReciprocalModel=(key:string):key is FP1RationalReciprocalModel=>Object.hasOwn(fp1RationalReciprocalLabs,key);
