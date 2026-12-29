import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1InductionDivisibilityModel="fp1ProofRemainders"|"fp1ProofCubic"|"fp1ProofSinglePower"|"fp1ProofTwoPowers"|"fp1ProofBaseTrap";
export function divisibilityTrial(model:FP1InductionDivisibilityModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1ProofRemainders"||model==="fp1ProofBaseTrap"){
    const product=model==="fp1ProofRemainders",first=product?1:0,divisor=product?2+2*j:3;
    const values=listFrom(first,first+8).map(n=>product?n*(n+1):4**n+2-j),z=values[i-first],r=z%divisor;
    return {title:product?"Two consecutive integers":"Can a correct step rescue the base?",
      formula:product?"f(n)=n(n+1)":j?"f(n)=4^n+1":"f(n)=4^n+2",
      caption:"n = "+i+" · "+z+" = "+divisor+" × "+Math.floor(z/divisor)+" + "+r,
      guide:"A circle on the zero line means the divisor fits exactly. A diamond indicates a non-zero remainder. Select a column and check the division.",
      hint:product?"One of two consecutive integers is even. It may supply only a single factor of two.":"Adding a multiple of three does not change a remainder. Check the first value before arguing about the step.",
      bridge:product?"f(k+1)-f(k)=2(k+1)":"f(k+1)-f(k)=3\\cdot4^k",
      report:"At "+i+" the remainder is "+r+". Base remainder = "+values[0]%divisor+". "+(product?"Divisor = "+divisor+".":"Every increment is divisible by three."),
      panel:{kind:"residues",first,focus:i,divisor,values},
      table:valuesTable("Remainders",["Index","Value","Remainder"],values.map((v,k)=>[String(k+first),String(v),String(v%divisor)]))};
  }
  if(model==="fp1ProofCubic"){
    const cube=(i+1)**3-i**3,diff=cube-1+j,expected=3*i*(i+1);
    return {title:"Where the constant goes",formula:"f(n)=n^3-n",
      caption:"k = "+i+" · cubic change = "+cube,
      guide:"Compare the change in the full expression with three times the product of two neighbours. Check what happens if only the cube is updated.",
      hint:"The increase of one in the subtracted linear term cancels the constant from expanding the next cube. The consecutive factors provide a factor of two.",
      bridge:"f(k+1)-f(k)=3k(k+1)",
      report:"Difference used = "+diff+". Remainder on division by 6 = "+diff%6+".",
      panel:{kind:"compare",left:["Change used",String(diff),cube+" − "+(1-j)],right:["Required",String(expected),"3 × "+i+" × "+(i+1)],match:!j,verdict:j?"One too large":"A multiple of six"},
      table:valuesTable("Changes in the two terms",["Part","Used","Required"],[["Cube",String(cube),String(cube)],["Subtract",String(1-j),"1"],["Difference",String(diff),String(expected)]])};
  }
  const single=model==="fp1ProofSinglePower",scale=single?(j?1:5):(j?2:7),div=single?4:5;
  const f=(n:number)=>single?5**n-1:7**n-2**n;
  const old=f(i),target=f(i+1),extra=target-scale*old;
  return {title:single?"One power and a constant":"Eliminate one of two powers",
    formula:single?"f(n)=5^n-1":"f(n)=7^n-2^n",
    caption:"k = "+i+" · subtract "+scale+" copies",
    guide:"Compare the next expression with a multiple of the current expression. The right box shows what is left after subtraction. Each side must be divisible by the proposed divisor.",
    hint:single?"Subtracting five copies cancels the next power of five. Subtracting one copy also works but leaves a power of five.":"To eliminate a power, multiply the preceding expression by its base. Either choice works if the remaining term is a multiple of five.",
    bridge:single?(j?"f(k+1)-f(k)=4\\cdot5^k":"f(k+1)-5f(k)=4"):
      (j?"f(k+1)-2f(k)=5\\cdot7^k":"f(k+1)-7f(k)=5\\cdot2^k"),
    report:"Scale = "+scale+". Difference = "+extra+". Difference / "+div+" = "+extra/div+".",
    panel:{kind:"compare",left:["Known part",String(scale*old),scale+" × "+old],right:["Extra part",String(extra),div+" × "+extra/div],match:true,verdict:"Together = "+target},
    table:valuesTable("Reconstruct the next value",["Part","Value","Divide by "+div],[["Scaled",String(scale*old),String(scale*old/div)],["Extra",String(extra),String(extra/div)],["Next",String(target),String(target/div)]])};
}
function lab(key:FP1InductionDivisibilityModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>divisibilityTrial(key,v).report};
}
export const fp1InductionDivisibilityLabs:Record<FP1InductionDivisibilityModel,Activity>={
  fp1ProofRemainders:lab("fp1ProofRemainders","Change the proposed divisor",[["index",1,9,1],["Test divisibility by four",0,1,1],["View",0,2,1]],[
    "Select a product of neighbours.","Inspect its quotient and remainder.","Find an index that rules out the stronger claim."
  ]),
  fp1ProofCubic:lab("fp1ProofCubic","Test a polynomial difference",[["index",1,8,1],["Omit the linear subtraction",0,1,1],["View",0,2,1]],[
    "Compute the increment of the cubic.","Remove the change in the linear term.","Check the difference against the required multiple."
  ]),
  fp1ProofSinglePower:lab("fp1ProofSinglePower","Subtract a multiple of the hypothesis",[["index",0,7,1],["Subtract just one copy",0,1,1],["View",0,2,1]],[
    "Find the old expression.","Compare direct and scaled subtraction.","Identify the integer multiplying four in each case."
  ]),
  fp1ProofTwoPowers:lab("fp1ProofTwoPowers","Cancel either exponential",[["index",1,7,1],["Cancel the powers of two",0,1,1],["View",0,2,1]],[
    "Choose which power to cancel.","Read the remaining multiple of five.","Reconstruct the next expression."
  ]),
  fp1ProofBaseTrap:lab("fp1ProofBaseTrap","Separate the base from the step",[["index",0,8,1],["Change plus two to plus one",0,1,1],["View",0,2,1]],[
    "Read the remainder at zero.","Check the change between consecutive terms.","Decide whether the starting case is valid."
  ])
};
export const isFP1InductionDivisibilityModel=(key:string):key is FP1InductionDivisibilityModel=>Object.hasOwn(fp1InductionDivisibilityLabs,key);
