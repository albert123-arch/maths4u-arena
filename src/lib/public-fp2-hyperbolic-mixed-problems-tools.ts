import type {Activity} from "./public-activities";
import {ratio} from "./public-fp2-hyperbolic";
import {display,sketch,valuePairs,type Point} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2HyperbolicMixedModel="fp2MixedInverse"|"fp2MixedSign"|"fp2MixedFold"|"fp2MixedCross"|"fp2MixedDouble";
export function mixedHyperbolicTrial(model:FP2HyperbolicMixedModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2MixedInverse"){
    const k=j?-1:1,a=i/4;
    const fn=(x:number)=>Math.abs(x)>=1?null:Math.atanh(x)+k*Math.atanh(.5);
    const combined=(x:number)=>(2*x+k)/(2+k*x);
    return {title:"One inverse instead of two",formula:"y=\\tanh^{-1}x"+(j?"-":"+")+"\\tanh^{-1}\\tfrac12",
      guide:"Move in quarters inside the open interval. The solid curve is the combination of inverse values. Its zero occurs when the combined argument is zero. Read both in the table.",
      hint:"Apply tanh to the sum or difference, then use its addition law. The resulting argument must be in the open interval because it is a tanh value.",
      bridge:"\\tanh y=\\frac{2x"+(j?"-":"+")+"1}{2"+(j?"-":"+")+"x}",
      panel:sketch(fn,{xStep:.25,yStep:.5,poles:[-1,1],probe:a}),
      caption:"Input "+ratio(i,4)+" gives "+display(fn(a)),
      report:"Combined argument "+ratio(2*i+4*k,8+k*i)+". Value "+display(fn(a))+".",
      table:valuePairs("Argument and output",[a-.125,a,a+.125],combined,fn,"tanh y","y")};
  }
  if(model==="fp2MixedSign"){
    const b=Math.log(2),x=b+i/4,fn=(u:number)=>Math.abs(u-b),claim=(u:number)=>j?fn(u):u-b;
    return {title:"Which branch survives?",formula:"y=\\cosh^{-1}(\\cosh(x-\\ln2))",
      guide:"Start at log two and move in quarter steps. The dotted claim simply subtracts log two. Try a smaller input. Then check the corrected form against the solid curve.",
      hint:"Inverse cosh returns a non-negative value even when the input to cosh was negative. Restoring the original signed argument needs a separate restriction.",
      bridge:j?"y=\\lvert x-\\ln2\\rvert":"y=x-\\ln2\\quad(x\\ge\\ln2)",
      panel:sketch(fn,{xStep:.5,probe:x,compare:claim,knots:[b]}),caption:"Step "+i+" gives "+display(fn(x)),
      report:(j||i>=0?"Match.":"Wrong sign.")+" Returned "+display(fn(x))+".",
      table:valuePairs("Both sides of the corner",[b-.5,b,b+.5],fn,claim,"Actual","Claim")};
  }
  if(model==="fp2MixedFold"){
    const h=2+j,fn=(x:number)=>Math.abs(Math.cosh(x)-h);
    const list=(k:number)=>k<0?[]:[...new Set([h+k,h-k])].flatMap(u=>u<1?[]:u===1?[0]:[-Math.acosh(u),Math.acosh(u)]);
    const points:Point[]=list(i).map(x=>[x,i]);
    return {title:"Count distinct contacts",formula:"y=\\lvert\\cosh x-"+h+"\\rvert",
      guide:"Slide the dotted line. At height zero the two algebraic cases coincide. At the central peak one of the two cosh levels gives only a single root.",
      hint:"A negative level is impossible. Otherwise test both proposed cosh values against one, counting coincident levels only once.",
      bridge:"\\cosh x="+h+"\\pm k,\\quad k\\ge0",
      panel:sketch(fn,{xStep:.5,compare:()=>i,points,knots:list(0)}),
      caption:"Level "+i+" gives "+points.length+" roots",report:"Centre height "+(h-1)+". Roots: "+points.length+".",
      table:valuesTable("Move through the special levels",["k","Levels","Roots"],[i-1,i,i+1].map(k=>[
        String(k),k<0?"None":k?h+k+", "+(h-k):String(h),String(list(k).length)]))};
  }
  if(model==="fp2MixedCross"){
    const a=j?2:3,b=j?3:2,fn=(x:number)=>a*Math.sinh(x),other=(x:number)=>b*Math.cosh(x)+i;
    const list=(k:number)=>{
      const d=k*k+a*a-b*b;
      return d<0?[]:[...new Set([(k-Math.sqrt(d))/(a-b),(k+Math.sqrt(d))/(a-b)])].filter(v=>v>0);
    };
    const points:Point[]=list(i).map(z=>[Math.log(z),fn(Math.log(z))]);
    return {title:"Where do the curves cross?",formula:"y="+a+"\\sinh x,\\quad y="+b+"\\cosh x+k",
      guide:"Move the offset of the dotted curve. Exchange the coefficients and see when a second crossing appears. Check the sign of every exponential root.",
      hint:"Set z = exp(x). Multiply both sides by twice z and collect the quadratic terms. Only positive roots can appear as intersections.",
      bridge:(j?"-":"")+"z^2-2kz-5=0",
      panel:sketch(fn,{compare:other,xStep:.5,yStep:4,points}),
      caption:"k = "+i+" · intersections "+points.length,report:"Intersections: "+points.length+". Offset "+i+".",
      table:valuesTable("Filter exponential candidates",["k","D / 4","Positive"],[i-1,i,i+1].map(k=>[
        String(k),String(k*k+a*a-b*b),String(list(k).length)]))};
  }
  const a=i/4,fn=(x:number)=>Math.abs(x)<1?Math.tanh(2*Math.atanh(x)):null,claim=(x:number)=>j?2*x:2*x/(1+x*x);
  return {title:"Which operation doubles?",formula:"y=\\tanh(2\\tanh^{-1}x)",
    guide:"Move in quarters on the original inverse domain. The solid curve doubles the argument before applying tanh. Compare with the dotted prediction, then try simple doubling.",
    hint:"The double formula introduces a denominator. Simplification gives a rational expression, but the original inverse still requires an input strictly between minus one and one.",
    bridge:"y=\\frac{2x}{1+x^2},\\quad -1<x<1",
    panel:sketch(fn,{xStep:.25,yStep:.25,probe:a,holes:[[-1,-1],[1,1]],compare:x=>Math.abs(x)<1?claim(x):null}),
    caption:"Input "+ratio(i,4)+" gives "+ratio(8*i,16+i*i),
    report:(j&&i?"Mismatch.":"Match.")+" Result "+ratio(8*i,16+i*i)+".",
    table:valuePairs("Original and proposed outputs",[-.75,0,.75],fn,claim,"Actual","Claim")};
}
function lab(key:FP2HyperbolicMixedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>mixedHyperbolicTrial(key,v).report};
}
export const fp2HyperbolicMixedLabs:Record<FP2HyperbolicMixedModel,Activity>={
  fp2MixedInverse:lab("fp2MixedInverse","Add two inverse values",[["numerator",-3,3,1],["Subtract the second value",0,1,1],["View",0,2,1]],[
    "Choose the first argument.","Predict the sign of the result.","Check that the final input is admissible."
  ]),
  fp2MixedSign:lab("fp2MixedSign","Detect a missing absolute value",[["step",-4,4,1],["Correct the proposed identity",0,1,1],["View",0,2,1]],[
    "Select one of two inverse values.","Inspect the order of the arguments.","Compare the two graphs."
  ]),
  fp2MixedFold:lab("fp2MixedFold","Count roots after a fold",[["height",-1,4,1],["Raise the centre level",0,1,1],["View",0,2,1]],[
    "Split the two signs.","Respect the minimum of cosh.","Count distinct horizontal positions."
  ]),
  fp2MixedCross:lab("fp2MixedCross","Intersect two curves",[["offset",-3,3,1],["Exchange the coefficients",0,1,1],["View",0,2,1]],[
    "Move the second curve.","Choose a positive substitution.","Inspect the points of contact."
  ]),
  fp2MixedDouble:lab("fp2MixedDouble","Double an inverse argument",[["numerator",-3,3,1],["Compare with twice the input",0,1,1],["View",0,2,1]],[
    "Double an inverse tanh.","Recover the output of tanh.","Check the proposed simplification."
  ])
};
export const isFP2HyperbolicMixedModel=(key:string):key is FP2HyperbolicMixedModel=>Object.hasOwn(fp2HyperbolicMixedLabs,key);
