import type {Activity} from "./public-activities";
import {balanceTrial} from "./public-am-trig-identities-tools";
import {waveAngle,waveNumber} from "./public-am-amplitude-period-tools";

export type P1IdentitiesModel="p1CircleSquares"|"p1DivideThrough"|"p1MissingPoints"|"p1MergeRatios"|"p1TestClaim";
const nearZero=(x:number)=>Math.abs(x)<1e-10;
export const reductions=[
  ["(1 − cos² x) / sin x","sin x","\\frac{1-\\cos^2x}{\\sin x}=\\sin x","sin x ≠ 0"],
  ["sin² x / (1 + cos x)","1 − cos x","\\frac{\\sin^2x}{1+\\cos x}=1-\\cos x","cos x ≠ −1"],
  ["cos² x / (1 − sin x)","1 + sin x","\\frac{\\cos^2x}{1-\\sin x}=1+\\sin x","sin x ≠ 1"],
  ["(sin² x − cos² x) / (sin x − cos x)","sin x + cos x","\\frac{\\sin^2 x-\\cos^2 x}{\\sin x-\\cos x}=\\sin x+\\cos x","sin x ≠ cos x"],
  ["tan x cos x","sin x","\\tan x\\cos x=\\sin x","cos x ≠ 0"],
  ["(1 − sin² x) / cos x","cos x","\\frac{1-\\sin^2 x}{\\cos x}=\\cos x","cos x ≠ 0"],
  ["sin² x / (1 − cos x)","1 + cos x","\\frac{\\sin^2 x}{1-\\cos x}=1+\\cos x","cos x ≠ 1"]
];
export const claims=[
  ["sin² x + cos² x = 1","\\sin^2x+\\cos^2x=1","The squared coordinates of a unit point always sum to 1."],
  ["sin⁴ x + cos⁴ x = 1","\\sin^4x+\\cos^4x=1-2\\sin^2x\\cos^2x","Squaring the sum introduces a cross term."],
  ["(sin x + cos x)² = 1 + 2 sin x cos x","(\\sin x+\\cos x)^2=1+2\\sin x\\cos x","Expand the square and replace the two squared terms by 1."],
  ["sin² x = 1 − cos x","\\sin^2x=1-\\cos^2x","The cosine needs a square."],
  ["sin² x − cos² x = 2 sin² x − 1","\\cos^2x=1-\\sin^2x","Replace cosine squared by one minus sine squared."],
  ["(1 + sin x)(1 + cos x) = 1 + sin x + cos x","(1+s)(1+c)=1+s+c+sc","The product of sine and cosine has been omitted."]
];
export function evaluateClaim(i:number,a:number){
  const {x:c,y:s,cos2,sin2}=balanceTrial(a);
  const lhs=[sin2+cos2,sin2**2+cos2**2,(s+c)**2,sin2,sin2-cos2,(1+s)*(1+c)][i];
  const rhs=[1,1,1+2*s*c,1-c,2*sin2-1,1+s+c][i];
  return {lhs,rhs,same:nearZero(lhs-rhs)};
}
export function reducedAt(i:number,a:number){
  const {x:c,y:s,cos2,sin2}=balanceTrial(a);
  const bottom=[s,1+c,1-s,s-c,c,c,1-c][i],top=[1-cos2,sin2,cos2,sin2-cos2,s*c,1-sin2,sin2][i];
  const simpler=[s,1-c,1+s,s+c,s,c,1+c][i];
  return {bottom,top,simpler,original:nearZero(bottom)?null:top/bottom};
}
export function identityTrial(model:P1IdentitiesModel,[step,i,j,view]:number[]){
  const squares=model==="p1CircleSquares",divide=model==="p1DivideThrough",holes=model==="p1MissingPoints";
  const merge=model==="p1MergeRatios",test=model==="p1TestClaim";
  const a=step*15,{x:c,y:s,sin2,cos2}=balanceTrial(a);
  const r=squares&&j===0?i:1,X=c*r,Y=s*r,total=r*r;
  const divisor=divide&&i?s:c,slope=nearZero(divisor)?null:(divide&&i?c:s)/divisor;
  const reduction=reducedAt(holes?i:0,a);
  const claim=evaluateClaim(test?i:0,a);
  const missing=holes?Array.from({length:9},(_,k)=>45*k).filter(t=>reducedAt(i,t).original===null):[];
  const u=merge&&i?c:s,fn=merge&&i?"cos":"sin",den=1-u*u;
  const first=1-u,second=1+u,numerator=first+(j?-second:second);
  const sum=nearZero(den)?null:numerator/den;
  let title="",caption="",hint="",report="",tex="";
  if(squares){
    title=j?"Normalise to radius one":"Build the two leg squares";
    caption="r = "+r+" · x = "+a+"°";
    hint="Reflect the point in either axis. A coordinate can change sign, but its square stays non-negative.";
    tex=r===1?"\\sin^2x+\\cos^2x=1":"("+r+"\\cos x)^2+("+r+"\\sin x)^2="+total;
    report="Horizontal square ≈ "+waveNumber(X*X)+". Vertical square ≈ "+waveNumber(Y*Y)+". Total "+total+".";
  }else if(divide){
    title="Scale the ray to "+(i?"Y = 1":"X = 1");
    caption="Angle "+waveAngle(a,j===1);
    hint="Extend the line in both directions. If the selected coordinate is zero, the line is parallel to the target and you cannot divide by that coordinate.";
    tex=i?"1+\\frac{\\cos^2x}{\\sin^2x}=\\frac{1}{\\sin^2x}":"1+\\tan^2x=\\frac{1}{\\cos^2x}";
    report=slope===null?"Excluded. The divisor is zero.":(i?"cos x / sin x":"tan x")+" ≈ "+waveNumber(slope)+". Squared length ≈ "+waveNumber(1+slope*slope)+".";
  }else if(holes){
    title=j?"Simplified formula alone":"Keep the original exclusions";
    caption="x = "+a+"° · "+reductions[i][1];
    hint="Factor before cancelling. A hollow marker records an input excluded by the original denominator. Switch formulas to see which points get filled in.";
    tex=reductions[i][2];
    report=(reduction.original===null?"Original has no value.":"Original ≈ "+waveNumber(reduction.original)+".")+
      " Simpler formula ≈ "+waveNumber(reduction.simpler)+". Keep "+reductions[i][3]+".";
  }else if(merge){
    title="Build a common denominator";
    caption="x = "+a+"° · u = "+fn+" x";
    hint="Scale each fraction by the missing factor. The sign between the fractions applies to the whole second numerator.";
    tex="\\frac{1}{1+u}"+(j?"-":"+")+"\\frac{1}{1-u}=\\frac{"+(j?"-2u":"2")+"}{1-u^2}";
    report=sum===null?"Excluded. One denominator is zero.":"Numerator ≈ "+waveNumber(numerator)+". Denominator ≈ "+waveNumber(den)+". Result ≈ "+waveNumber(sum)+".";
  }else{
    title="Does one match prove the claim?";
    caption="Test at "+a+"°";
    hint="Look for a mismatch. Even agreement on a grid of angles leaves infinitely many inputs unchecked. Use algebra to settle the claim.";
    tex=claims[i][1];
    report="Left ≈ "+waveNumber(claim.lhs)+". Right ≈ "+waveNumber(claim.rhs)+". "+(claim.same?"Match here.":"Counterexample.")+
      (i%2===0?" Identity. ":" Not an identity. ")+claims[i][2];
  }
  return {step,i,j,view,squares,divide,holes,merge,test,a,s,c,X,Y,r,total,sin2,cos2,divisor,slope,reduction,claim,missing,
    u,fn,den,first,second,numerator,sum,title,caption,hint,report,tex};
}

function lab(model:P1IdentitiesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[["Steps of 15°",0,24,1],...fields,["View",0,2,1]],guide,result:v=>identityTrial(model,v).report};
}
export const p1IdentitiesLabs:Record<P1IdentitiesModel,Activity>={
  p1CircleSquares:lab("p1CircleSquares","Add the areas of two squares",[["Radius",1,6,1],["Unit radius",0,1,1]],[
    "Change the direction and compare the two leg squares.","Change the radius and predict their total area.","Divide every length by the radius to obtain the unit identity."
  ]),
  p1DivideThrough:lab("p1DivideThrough","Find a line intersection by division",[["Divide by sine",0,1,1],["Radians",0,1,1]],[
    "Follow the line through the rotating radius.","Find where it meets the target line.","Choose a parallel direction and explain why division fails."
  ]),
  p1MissingPoints:lab("p1MissingPoints","Keep the holes when cancelling",[["Formula choice",0,6,1],["Simpler only",0,1,1]],[
    "Identify inputs where a denominator vanishes.","Compare the original with the simplified formula.","Return to the restricted graph and check every missing point."
  ]),
  p1MergeRatios:lab("p1MergeRatios","Join two fractions with opposite signs in their denominators",[["Use cosine",0,1,1],["Subtract",0,1,1]],[
    "Read both original denominators.","Combine the numerators, keeping the second one in brackets.","Move to a zero denominator and check the restrictions."
  ]),
  p1TestClaim:lab("p1TestClaim","Challenge a proposed identity",[["Claim",0,5,1],["Test grid",0,1,1]],[
    "Compare both sides at the selected angle.","Test all the marked inputs for a counterexample.","Use a factorisation or expansion to explain the result."
  ])
};
export const isP1IdentitiesModel=(key:string):key is P1IdentitiesModel=>Object.hasOwn(p1IdentitiesLabs,key);
