import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {waveNumber} from "./public-am-amplitude-period-tools";
import {toRadians} from "./public-am-radians-tools";

export type AmTrigProofsModel="amClaimCheck"|"amProofChain"|"amJoinFractions"|"amConjugatePath"|"amProofReview";
type Row=[string,string];
type Proof={
  title:string,domain:string,steps:Row[],allowed:(s:number,c:number)=>boolean,
  sides:(s:number,c:number)=>[number,number],counter?:boolean
};
const any=()=>true,sine=(s:number)=>s!==0,cosine=(_:number,c:number)=>c!==0,both=(s:number,c:number)=>s*c!==0;
const all="All real x",sOK="sin x ≠ 0",cOK="cos x ≠ 0",bothOK="sin x ≠ 0 and cos x ≠ 0";
const given="Start on the left.",circle="Use the unit circle.",combine="Use one denominator.",reduce="Cancel a non-zero factor.";
const diff="Use a difference of squares.",names="Use the ratio definitions.";
export const proofCards:Record<AmTrigProofsModel,Proof[]>={
  amClaimCheck:[
    {title:"sin² x + cos² x = 1",domain:all,allowed:any,sides:(s,c)=>[s*s+c*c,1],
      steps:[["s^2+c^2",given],["c^2+s^2","Swap the terms."],["r^2","Pythagoras with radius r."],["1","The radius is 1."]]},
    {title:"sin² x = cos² x",domain:all,allowed:any,sides:(s,c)=>[s*s,c*c],counter:true,
      steps:[["s^2",given],["\\sin^2 0^\\circ","Test the angle 0°."],["0","Sine is zero."],["0\\ne 1","At 0° the right side is 1."]]},
    {title:"sec² x − tan² x = 1",domain:cOK,allowed:cosine,sides:(s,c)=>[1/(c*c)-(s/c)**2,1],
      steps:[["\\sec^2 x-\\tan^2 x",given],["\\frac{1-s^2}{c^2}",names],["\\frac{c^2}{c^2}",circle],["1",reduce]]},
    {title:"tan x cot x = 1",domain:bothOK,allowed:both,sides:(s,c)=>[s/c*(c/s),1],
      steps:[["\\tan x\\cot x",given],["\\frac{s}{c}\\cdot\\frac{c}{s}",names],["\\frac{sc}{cs}","Multiply the fractions."],["1","Both factors are non-zero."]]}
  ],
  amProofChain:[
    {title:"sin x + cos x cot x = cosec x",domain:sOK,allowed:sine,sides:(s,c)=>[s+c*c/s,1/s],
      steps:[["s+c\\cot x",given],["s+\\frac{c^2}{s}",names],["\\frac{s^2+c^2}{s}",combine],["\\operatorname{cosec}x","Use the unit circle and 1/s."]]},
    {title:"cos x + sin x tan x = sec x",domain:cOK,allowed:cosine,sides:(s,c)=>[c+s*s/c,1/c],
      steps:[["c+s\\tan x",given],["c+\\frac{s^2}{c}",names],["\\frac{c^2+s^2}{c}",combine],["\\sec x","Use the unit circle and 1/c."]]},
    {title:"sec x − cos x = sin x tan x",domain:cOK,allowed:cosine,sides:(s,c)=>[1/c-c,s*s/c],
      steps:[["\\sec x-c",given],["\\frac{1-c^2}{c}",combine],["\\frac{s^2}{c}",circle],["s\\tan x","Use tan x = s/c."]]},
    {title:"cosec x − sin x = cos x cot x",domain:sOK,allowed:sine,sides:(s,c)=>[1/s-s,c*c/s],
      steps:[["\\operatorname{cosec}x-s",given],["\\frac{1-s^2}{s}",combine],["\\frac{c^2}{s}",circle],["c\\cot x","Use cot x = c/s."]]}
  ],
  amJoinFractions:[
    {title:"tan x + cot x = sec x cosec x",domain:bothOK,allowed:both,sides:(s,c)=>[s/c+c/s,1/(s*c)],
      steps:[["\\tan x+\\cot x",given],["\\frac{s}{c}+\\frac{c}{s}",names],["\\frac{s^2+c^2}{sc}",combine],["\\frac1{sc}","This is sec x times cosec x."]]},
    {title:"(1 + c)/s + s/(1 + c) = 2/s",domain:sOK,allowed:sine,sides:(s,c)=>[(1+c)/s+s/(1+c),2/s],
      steps:[["\\frac{1+c}{s}+\\frac{s}{1+c}",given],["\\frac{(1+c)^2+s^2}{s(1+c)}",combine],["\\frac{2(1+c)}{s(1+c)}","Expand and use the unit circle."],["\\frac2s",reduce]]},
    {title:"(1 − s)/c + c/(1 − s) = 2/c",domain:cOK,allowed:cosine,sides:(s,c)=>[(1-s)/c+c/(1-s),2/c],
      steps:[["\\frac{1-s}{c}+\\frac{c}{1-s}",given],["\\frac{(1-s)^2+c^2}{c(1-s)}",combine],["\\frac{2(1-s)}{c(1-s)}","Expand and use the unit circle."],["\\frac2c",reduce]]},
    {title:"1/(1 + s) + 1/(1 − s) = 2/c²",domain:cOK,allowed:cosine,sides:(s,c)=>[1/(1+s)+1/(1-s),2/(c*c)],
      steps:[["\\frac1{1+s}+\\frac1{1-s}",given],["\\frac{1-s+1+s}{(1+s)(1-s)}",combine],["\\frac2{1-s^2}",diff],["\\frac2{c^2}",circle]]}
  ],
  amConjugatePath:[
    {title:"sin² x/(1 + cos x) = 1 − cos x",domain:"cos x ≠ −1",allowed:(_,c)=>c!==-1,sides:(s,c)=>[s*s/(1+c),1-c],
      steps:[["\\frac{s^2}{1+c}",given],["\\frac{1-c^2}{1+c}",circle],["\\frac{(1-c)(1+c)}{1+c}",diff],["1-c",reduce]]},
    {title:"cos² x/(1 − sin x) = 1 + sin x",domain:"sin x ≠ 1",allowed:s=>s!==1,sides:(s,c)=>[c*c/(1-s),1+s],
      steps:[["\\frac{c^2}{1-s}",given],["\\frac{1-s^2}{1-s}",circle],["\\frac{(1-s)(1+s)}{1-s}",diff],["1+s",reduce]]},
    {title:"(sec x + tan x)(sec x − tan x) = 1",domain:cOK,allowed:cosine,sides:(s,c)=>[(1/c+s/c)*(1/c-s/c),1],
      steps:[["(a+b)(a-b)","Write a = sec x and b = tan x."],["a^2-b^2",diff],["(1+b^2)-b^2","Use sec² x = 1 + tan² x."],["1","Subtract equal terms."]]},
    {title:"(cosec x − cot x)(cosec x + cot x) = 1",domain:sOK,allowed:sine,sides:(s,c)=>[(1/s-c/s)*(1/s+c/s),1],
      steps:[["(a-b)(a+b)","Write a = cosec x and b = cot x."],["a^2-b^2",diff],["(1+b^2)-b^2","Use cosec² x = 1 + cot² x."],["1","Subtract equal terms."]]}
  ],
  amProofReview:[
    {title:"(1 − s)(1 + s)/c = c",domain:cOK,allowed:cosine,sides:(s,c)=>[(1-s)*(1+s)/c,c],
      steps:[["\\frac{(1-s)(1+s)}c",given],["\\frac{1-s^2}c",diff],["\\frac{c^2}c",circle],["c",reduce]]},
    {title:"tan² x / sec² x = sin² x",domain:cOK,allowed:cosine,sides:(s,c)=>[(s/c)**2/(1/c)**2,s*s],
      steps:[["\\frac{\\tan^2 x}{\\sec^2 x}",given],["\\frac{s^2}{c^2}\\cdot c^2",names],["s^2",reduce],["\\sin^2 x","Restore the sine notation."]]},
    {title:"s sec x + c cosec x = 1/(sc)",domain:bothOK,allowed:both,sides:(s,c)=>[s/c+c/s,1/(s*c)],
      steps:[["s\\sec x+c\\operatorname{cosec}x",given],["\\frac{s}{c}+\\frac{c}{s}",names],["\\frac{s^2+c^2}{sc}",combine],["\\frac1{sc}",circle]]},
    {title:"(1 + c)/s − s/(1 + c) = 2 cot x",domain:sOK,allowed:sine,sides:(s,c)=>[(1+c)/s-s/(1+c),2*c/s],
      steps:[["\\frac{1+c}{s}-\\frac{s}{1+c}",given],["\\frac{(1+c)^2-s^2}{s(1+c)}",combine],["\\frac{2c(1+c)}{s(1+c)}","Expand with s² = 1 − c²."],["2\\cot x","Cancel 1 + c and use c/s."]]}
  ]
};

export const proofAngle=(x:number)=>Math.max(0,Math.min(360,Math.round((x-52)/14)*15));
export const proofReasons=[circle,reduce,combine,"Expand with s² = 1 − c²."];
export function proofTrial(model:AmTrigProofsModel,v:number[]){
  const [card,x,visible]=v,line=visible-1,review=model==="amProofReview",proof=proofCards[model][card];
  const coords=(a:number)=>[a%180?Math.sin(toRadians(a)):0,(a+90)%180?Math.cos(toRadians(a)):0] as const;
  const [s,c]=coords(x),valid=proof.allowed(s,c);
  const sides=valid?proof.sides(s,c):null,match=sides&&Math.abs(sides[0]-sides[1])<1e-8;
  const blocked=[0,90,180,270,360].filter(a=>!proof.allowed(...coords(a)));
  const reading=!sides?"Outside the original domain":match?"Equal at this angle":"Counterexample";
  const values=sides?"Left ≈ "+waveNumber(sides[0])+" · right ≈ "+waveNumber(sides[1]):"A denominator is zero";
  const answer=proof.counter?"False claim · test 0°":"Identity on the stated domain";
  const reason=proof.steps[2][1],choice=review?proofReasons[v[3]]:"";
  const response=review?(choice===reason?"Correct reason for line 3":"Reconsider line 3"):"";
  const lines=proof.steps.slice(0,line+1);
  const report=proof.title+". "+proof.domain+". "+x+"°. "+reading+". "+values+". "+answer+"."+(review?" "+response+".":"");
  return {model,card,x,line,review,proof,s,c,valid,sides,blocked,reading,values,answer,reason,choice,response,lines,report};
}
const field=(title:string,lo:number,hi:number,step=1):Limit=>[title,lo,hi,step];
const basic=[field("Proof card",0,3),field("Angle in degrees",0,360,15),field("Last visible line",1,4)];
const view=field("View",0,2);
const fields=[...basic,view];
export const amTrigProofsLabs:Record<AmTrigProofsModel,Activity>={
  amClaimCheck:{
    title:"Test a claim",fields,
    guide:["Slide along the angle scale to test each side. Choose the second claim and compare 45° with 0°.",
      "One counterexample disproves a universal claim. One agreement cannot establish an identity.",
      "Reveal the lines in order and explain why each statement follows."],
    result:v=>proofTrial("amClaimCheck",v).report
  },
  amProofChain:{
    title:"Build the left side",fields,
    guide:["Locate sine and cosine on the unit circle. Slide to an axis and check the original domain.",
      "Start with the left side. Replace a ratio, combine terms and use the unit circle.",
      "Reveal one line at a time. Cover the reasons and explain the transition yourself."],
    result:v=>proofTrial("amProofChain",v).report
  },
  amJoinFractions:{
    title:"Two fractions, one denominator",fields,
    guide:["Predict the denominator of the combined expression before revealing line 2 or 3.",
      "Slide to compare the two terms. Compare the sizes and signs of their contributions.",
      "Check where each original denominator vanishes. Numerical readings are rounded to three decimal places."],
    result:v=>proofTrial("amJoinFractions",v).report
  },
  amConjugatePath:{
    title:"What survives cancellation?",fields,
    guide:["Move the angle probe to a cross. Look for a value that the simpler right side can take there.",
      "Reveal the factorisation. A missing point stays outside the original domain after cancellation.",
      "Compare the two product cards and name the identity used after expansion."],
    result:v=>proofTrial("amConjugatePath",v).report
  },
  amProofReview:{
    title:"Supply the missing reason",fields:[...basic,field("Reason card",0,3),view],
    guide:["Show line 3. Read the statement and the line immediately above it.",
      "Choose a reason for this transition, then check it. The other reasons may be useful on a different line.",
      "Finish the proof and test an excluded input. Explain why an angle check on its own cannot prove the identity."],
    result:v=>proofTrial("amProofReview",v).report
  }
};
export const isAmTrigProofsModel=(key:string):key is AmTrigProofsModel=>Object.hasOwn(amTrigProofsLabs,key);
