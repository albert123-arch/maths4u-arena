import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1InductionDerivativesModel="fp1ProofExpChain"|"fp1ProofReciprocalRate"|"fp1ProofTrigWheel"|"fp1ProofProductSlope"|"fp1ProofEvenOrder";
export function derivativeTrial(model:FP1InductionDerivativesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1ProofExpChain"||model==="fp1ProofReciprocalRate"){
    const exp=model==="fp1ProofExpChain",a=exp?(j?-2:3):j?2:1;
    const m=(n:number)=>exp?a:-a*(n+1);
    const c=[1];
    for(let n=0;n<=i;n++)c.push(c[n]*m(n));
    const formula=exp?(j?"f(x)=e^{-2x}":"f(x)=e^{3x}"):j?"f(x)=(1+2x)^{-1}":"f(x)=(1+x)^{-1}";
    return {title:exp?"A constant multiplier":"A growing multiplier",formula,caption:"Order "+i+" to order "+(i+1),
      guide:exp?"The exponential factor stays the same. Read the coefficients before and after one more differentiation.":
        "Write the reciprocal as a power. Follow its coefficient as the exponent drops by one. The expression inside the power must stay non-zero.",
      hint:exp?"Each differentiation brings down one more copy of the rate. At zero the exponential equals one.":
        "The exponent supplies the next negative integer. Multiply by the inner slope too. At zero the remaining power equals one.",
      bridge:exp?"a^k e^{ax}\\cdot a=a^{k+1}e^{ax}":"(-a)^k k![-a(k+1)]=(-a)^{k+1}(k+1)!",
      report:"Order "+i+". Coefficient = "+c[i]+". Multiplier = "+m(i)+". Next = "+c[i+1]+".",
      panel:{kind:"compare",left:["Current",String(c[i]),"order "+i],right:["Next",String(c[i+1]),"order "+(i+1)],match:true,verdict:"Multiply by "+m(i)},
      table:valuesTable("Values at x = 0",["Order","Value","Next multiplier"],listFrom(0,i+1).map(n=>[String(n),String(c[n]),String(m(n))]))};
  }
  if(model==="fp1ProofTrigWheel"){
    const labels=["sin 2x","cos 2x","−sin 2x","−cos 2x"];
    const phase=(i+j)%4;
    return {title:"A cycle of four derivatives",formula:j?"f(x)=\\cos(2x)":"f(x)=\\sin(2x)",
      caption:"One arrow doubles the factor",
      guide:"Follow the arrows clockwise from the starting function. Multiply the highlighted expression by the factor in the middle. Angles are in radians.",
      hint:"Increase the angle by a quarter turn per derivative. Four steps restore the initial trigonometric function but increase its multiplier sixteenfold.",
      bridge:"\\frac{\\mathrm d}{\\mathrm dx}\\sin(2x+b)=2\\sin(2x+b+\\tfrac{\\pi}{2})",
      report:"Order "+i+". Factor = "+2**i+". Function = "+labels[phase]+".",
      panel:{kind:"cycle",phase,labels,factor:2**i,turns:i},
      table:valuesTable("One turn per derivative",["Order","Factor","Function"],listFrom(0,8).map(n=>[String(n),String(2**n),labels[(n+j)%4]]))};
  }
  if(model==="fp1ProofProductSlope"){
    const orders=listFrom(0,8),actual=orders.map(n=>1+2*n),claim=orders.map(n=>j?1:actual[n]);
    return {title:"Testing a product rule",formula:"f(x)=(2x+1)e^x",caption:"Values at zero · order "+i,
      guide:"Each marker shows a derivative evaluated at zero. Circles use both product terms. Squares follow the trial rule. The horizontal axis shows derivative order.",
      hint:"The derivative of the linear factor contributes two each time. Agreement at a point is a useful check, but the induction step needs an identity in x.",
      bridge:"[(2x+1+2k)e^x]'=(2x+1+2k+2)e^x",
      report:"Order "+i+". Actual = "+actual[i]+". Claim = "+claim[i]+". Lost = "+(actual[i]-claim[i])+".",
      panel:{kind:"plot",actual,claim,first:0,focus:i},
      table:valuesTable("Derivatives at zero",["Order","Actual","Claim"],orders.map(n=>[String(n),String(actual[n]),String(claim[n])]))};
  }
  const trial=2*i+(j?1:2),goal=2*i+2;
  const name=(n:number)=>["cos x","−sin x","−cos x","sin x"][n%4];
  return {title:"Which derivative is needed?",formula:"f(x)=\\cos x,\\quad f^{(2n)}(x)=(-1)^n\\cos x",
    caption:"Index "+i+" to "+(i+1)+" · start at order "+(2*i),
    guide:"The induction index counts pairs of derivatives. Count how many individual derivatives the trial step actually takes. Angles are in radians.",
    hint:"One differentiation leaves a sine term. A second differentiation restores cosine and reverses the original sign.",
    bridge:"2(k+1)-2k=2,\\quad (\\cos x)''=-\\cos x",
    report:"Trial order = "+trial+". Target order = "+goal+". Trial gives "+name(trial)+".",
    panel:{kind:"compare",left:["Trial",name(trial),"order "+trial],right:["Target",name(goal),"order "+goal],match:trial===goal,verdict:j?"One derivative still needed":"Both orders agree"},
    table:valuesTable("The two steps",["Step","Order","Function"],["Start","One more","Two more"].map((label,h)=>[label,String(2*i+h),name(2*i+h)]))};
}
function lab(key:FP1InductionDerivativesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>derivativeTrial(key,v).report};
}
export const fp1InductionDerivativesLabs:Record<FP1InductionDerivativesModel,Activity>={
  fp1ProofExpChain:lab("fp1ProofExpChain","Count the chain factors",[["order",0,8,1],["Use a negative exponent",0,1,1],["View",0,2,1]],[
    "Start with order zero.","Compare two consecutive coefficients.","Replace the rate three by negative two."
  ]),
  fp1ProofReciprocalRate:lab("fp1ProofReciprocalRate","Separate the factorial and rate",[["order",0,7,1],["Double the inner slope",0,1,1],["View",0,2,1]],[
    "Read the current exponent.","Find the new multiplier from the power and chain rules.","Follow the signs from order zero."
  ]),
  fp1ProofTrigWheel:lab("fp1ProofTrigWheel","Follow the quarter turns",[["order",0,8,1],["Start with cosine",0,1,1],["View",0,2,1]],[
    "Follow one arrow per differentiation.","Check the sign in the highlighted node.","Track the outside power separately."
  ]),
  fp1ProofProductSlope:lab("fp1ProofProductSlope","Recover the missing product term",[["order",0,8,1],["Omit the linear derivative",0,1,1],["View",0,2,1]],[
    "Evaluate the derivative at zero.","Compare the full product rule with a candidate.","Find the contribution lost at every step."
  ]),
  fp1ProofEvenOrder:lab("fp1ProofEvenOrder","Jump by a pair of derivatives",[["index",0,6,1],["Differentiate only once",0,1,1],["View",0,2,1]],[
    "Start from an even order.","Compare the trial order to the next target.","Look at the function as well as the multiplier."
  ])
};
export const isFP1InductionDerivativesModel=(key:string):key is FP1InductionDerivativesModel=>Object.hasOwn(fp1InductionDerivativesLabs,key);
