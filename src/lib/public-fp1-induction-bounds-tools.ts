import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1InductionBoundsModel="fp1ProofApproach"|"fp1ProofInterval"|"fp1ProofMonotone"|"fp1ProofOscillate"|"fp1ProofExponent";
const show=(x:number)=>String(Number(x.toFixed(6)));
const update=(x:number)=>(3*x+2)/(x+2);
export function boundsTrial(model:FP1InductionBoundsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1ProofInterval"){
    const x=i/4+j/2,den=x+2,gap=2-x,y=update(x);
    return {title:"An interval under a rational rule",formula:"F(x)=\\frac{3x+2}{x+2}",
      caption:"x = "+x+" · F(x) ≈ "+show(y),
      guide:"Use inputs from zero to two, then move past the upper endpoint. The right box shows the numerator of the gap between two and the new value.",
      hint:"The denominator is positive for every displayed input. The gap has the sign of two minus the input. A zero gap is not a strict upper bound.",
      bridge:"2-F(x)=\\frac{2-x}{x+2}",
      report:"Denominator = "+den+". Gap ≈ "+show(2-y)+". "+(gap>0?"Below two.":gap===0?"At two.":"Above two."),
      panel:{kind:"compare",left:["Denominator",String(den),"x + 2"],right:["Gap numerator",String(gap),"2 − x"],match:gap>0,verdict:gap>0?"Strictly below two":gap===0?"Equality at two":"Greater than two"},
      table:valuesTable("Signs after substitution",["Part","Value","Sign"],[["Input",String(x),x?"Positive":"Zero"],["Divisor",String(den),"Positive"],["Gap",show(2-y),gap>0?"Positive":gap<0?"Negative":"Zero"]])};
  }
  if(model==="fp1ProofExponent"){
    const lower=2*i*i,target=(i+1)**2,used=j?2**(i+1):lower;
    return {title:"Check the next inequality",formula:"2^n\\ge n^2\\quad(n\\ge4)",
      caption:"k = "+i+" · next index = "+(i+1),
      guide:"Some inputs lie outside the stated range. Compare twice the assumed square with the next square. Then inspect the actual power instead.",
      bridge:"2k^2-(k+1)^2=(k-1)^2-2",
      hint:"The estimate needs the old inequality to hold. At three the estimate looks large enough, but the old inequality is false. At four the starting case is true.",
      report:"Base at "+i+" is "+(2**i>=i*i?"true":"false")+". Compared = "+used+". Next square = "+target+".",
      panel:{kind:"compare",left:[j?"Actual power":"Lower estimate",String(used),j?"2 to power "+(i+1):"2 × "+i+"²"],right:["Next square",String(target),(i+1)+"²"],match:used>=target,verdict:used>=target?"Comparison succeeds":"Comparison falls short"},
      table:valuesTable("Old and new inequalities",["Index","Power","Square"],[[String(i),String(2**i),String(i*i)],[String(i+1),String(2**(i+1)),String(target)]])};
  }
  const average=model==="fp1ProofApproach",rational=model==="fp1ProofMonotone";
  const a=[average?(j?10:2):rational?3*j:2*j];
  for(let h=0;h<9;h++){
    const v=a[h];
    a.push(average?(v+6)/2:rational?update(v):3-v/2);
  }
  const diff=(n:number)=>a[n+1]-a[n],upper=average?6:rational?2:3;
  const rule=average?"Start at two or ten and average each term with six.":rational?"Begin at zero or three and apply the rational rule.":"Begin at zero or two. Subtract half the old term from three.";
  return {title:average?"Distance from six":rational?"Which way do the terms move?":"A bounded alternating sequence",
    formula:average?"u_{n+1}=(u_n+6)/2":rational?"u_{n+1}=\\frac{3u_n+2}{u_n+2}":"u_{n+1}=3-u_n/2",
    caption:"n = "+i+" · term ≈ "+show(a[i]),
    guide:rule+" The shaded interval runs from zero to "+upper+". Values in the table are rounded to six decimal places where needed.",
    bridge:average?"u_{k+1}-u_k=(6-u_k)/2":rational?"u_{k+1}-u_k=\\frac{(2-u_k)(u_k+1)}{u_k+2}":"u_{k+1}-2=-(u_k-2)/2",
    hint:average?"The signed distance from six halves each time. The side on which you start determines the direction.":rational?"For non-negative inputs the last two factors u + 1 and u + 2 are positive. The sign depends on two minus the old term.":"The signed deviation from two changes by a factor of minus one half. Starting at the fixed point makes every change zero.",
    report:"Current ≈ "+show(a[i])+". Next ≈ "+show(a[i+1])+". Change ≈ "+show(diff(i))+". "+(diff(i)>0?"Rises.":diff(i)<0?"Falls.":"Unchanged."),
    panel:{kind:"bounds",first:0,focus:i,lower:0,upper,values:a.slice(0,9)},
    table:valuesTable("Forward differences",["Index","Term","Change"],listFrom(0,8).map(n=>[String(n),show(a[n]),show(diff(n))]))};
}
function lab(key:FP1InductionBoundsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>boundsTrial(key,v).report};
}
export const fp1InductionBoundsLabs:Record<FP1InductionBoundsModel,Activity>={
  fp1ProofApproach:lab("fp1ProofApproach","Approach six from either side",[["index",0,8,1],["Start at ten instead of two",0,1,1],["View",0,2,1]],[
    "Check the first term.","Follow the distance from six.","Compare the signs of successive changes."
  ]),
  fp1ProofInterval:lab("fp1ProofInterval","Test a rational update",[["quarter units",0,8,1],["Increase the input by one half",0,1,1],["View",0,2,1]],[
    "Choose an input between zero and two.","Check the sign of the denominator.","Inspect the gap from two after updating."
  ]),
  fp1ProofMonotone:lab("fp1ProofMonotone","Use the bound to sign a difference",[["index",0,8,1],["Start above the fixed point",0,1,1],["View",0,2,1]],[
    "Watch the iterates relative to two.","Check the numerator of the difference.","Decide which bound implies growth."
  ]),
  fp1ProofOscillate:lab("fp1ProofOscillate","Check bounded oscillations",[["index",0,8,1],["Start at the fixed point",0,1,1],["View",0,2,1]],[
    "Observe the band.","Check two consecutive changes.","Distinguish a constant sequence from strict growth."
  ]),
  fp1ProofExponent:lab("fp1ProofExponent","Prove a power exceeds a square",[["index",1,9,1],["Compare the actual next power",0,1,1],["View",0,2,1]],[
    "Find where the proposed base fails.","Compare the lower estimate with the next square.","Explain the role of the induction hypothesis."
  ])
};
export const isFP1InductionBoundsModel=(key:string):key is FP1InductionBoundsModel=>Object.hasOwn(fp1InductionBoundsLabs,key);
