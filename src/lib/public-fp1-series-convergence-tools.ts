import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
import {ratio,minus,fraction} from "./public-fp1-series";
export type FP1SeriesConvergenceModel="fp1SeriesFiniteLimit"|"fp1SeriesFirstOmitted"|"fp1SeriesDivergence"|"fp1SeriesSignedError"|"fp1SeriesAccuracy";
const fmt=(x:number)=>String(Number(x.toFixed(5)));
const part=(n:number,j:number)=>minus(ratio(n,n+2),ratio(j,3));
const tail=(n:number)=>ratio(1,(n+1)*(n+2));
export function convergenceTrial(model:FP1SeriesConvergenceModel,values:number[]):ProofTrial{
  const [i,j]=values,indices=listFrom(1,8);
  if(model==="fp1SeriesFiniteLimit"){
    const L=ratio(3-j,3);
    return {title:"Do the partial sums settle?",formula:j?"S_n=\\frac n{n+2}-\\frac13":"S_n=\\frac n{n+2}",
      caption:"n = "+i+" · limit = "+fraction(L),
      guide:"Circles are partial sums at the displayed indices. Squares show the proposed limit. Remove the first term and check the effect on the gap at the same upper index.",
      hint:"Dividing numerator and denominator by n gives a limit of one before the adjustment. Removing the first term subtracts a third from the partial sums and from the limit.",
      bridge:"\\frac n{n+2}=1-\\frac2{n+2}",
      report:"Partial sum = "+fraction(part(i,j))+". Limit = "+fraction(L)+". Gap = "+fraction(minus(L,part(i,j)))+".",
      panel:{kind:"plot",first:1,focus:i,actual:indices.map(k=>k/(k+2)-j/3),claim:indices.map(()=>1-j/3)},
      table:valuesTable("Partial sums and gaps",["Index","Sum","Gap"],indices.map(k=>[String(k),fraction(part(k,j)),fraction(minus(L,part(k,j)))]))};
  }
  if(model==="fp1SeriesFirstOmitted"){
    const R=tail(i),next=tail(i+1),term=minus(R,next);
    return {title:"How much remains?",formula:"S_n=\\frac12-\\frac1{(n+1)(n+2)}",
      caption:"After "+i+" "+(i===1?"term":"terms"),
      guide:"The left value is the entire tail after n terms. Compare it with the first omitted term or with the tail after one more term.",
      hint:"Subtract successive remainders to isolate one term. The first omitted term and the following tail must add back to the original remainder.",
      bridge:"R_n=u_{n+1}+R_{n+1}",
      report:"Remainder = "+fraction(R)+". First omitted = "+fraction(term)+". Following tail = "+fraction(next)+".",
      panel:{kind:"compare",left:["Whole tail",fraction(R),"after "+i],right:[j?"Next tail":"First term",fraction(j?next:term),"index "+(i+1)],match:false,verdict:"Difference = "+fraction(j?term:next)},
      table:valuesTable("Split the tail",["After","Remainder","First omitted"],indices.map(k=>[String(k),fraction(tail(k)),fraction(minus(tail(k),tail(k+1)))]))};
  }
  if(model==="fp1SeriesDivergence"){
    const sum=(k:number)=>Math.sqrt(k+1)-1,term=(k:number)=>1/(Math.sqrt(k+1)+Math.sqrt(k));
    return {title:"Small terms, growing totals",formula:"u_r=\\frac1{\\sqrt{r+1}+\\sqrt r}",
      caption:"n = "+i+" · "+(j?"individual terms":"partial sums"),
      guide:"Circles show the selected quantity and squares mark zero. Use the same horizontal scale to compare terms and totals. Approximate values are rounded to five decimal places.",
      hint:"Rationalising gives consecutive root differences. The terms shrink towards zero, yet the remaining positive root in the partial sum grows without bound.",
      bridge:"S_n=\\sqrt{n+1}-1",
      report:"Term ≈ "+fmt(term(i))+". Sum ≈ "+fmt(sum(i))+". Showing "+(j?"terms.":"sums."),
      panel:{kind:"plot",first:1,focus:i,actual:indices.map(j?term:sum),claim:indices.map(()=>0)},
      table:valuesTable("Individual and cumulative values",["Index","Term","Sum"],indices.map(k=>[String(k),fmt(term(k)),fmt(sum(k))]))};
  }
  if(model==="fp1SeriesSignedError"){
    const R=(n:number)=>ratio((-1)**(n+1),n+1),S=(n:number)=>minus(ratio(2),R(n));
    const right=j?ratio(1,i+1):R(i);
    return {title:"Which side of the limit?",formula:"S_n=2+\\frac{(-1)^n}{n+1}",
      caption:"n = "+i+" · limit = 2",
      guide:"The left panel shows the partial sum. The right panel can show the signed remainder or its magnitude. Test a neighbouring index and compare the signs.",
      hint:"Subtract the partial sum from two in that order. An overshoot gives a negative remainder. Absolute error measures distance and is always non-negative.",
      bridge:"R_n=2-S_n,\\qquad |R_n|=\\frac1{n+1}",
      report:"Sum = "+fraction(S(i))+". Remainder = "+fraction(R(i))+". Error = "+fraction(ratio(1,i+1))+".",
      panel:{kind:"compare",left:["Partial sum",fraction(S(i)),"index "+i],right:[j?"Absolute error":"Remainder",fraction(right),j?"distance":"signed"],match:i%2===1,verdict:i%2?"Below the limit":"Above the limit"},
      table:valuesTable("Signed and absolute values",["Index","Remainder","Error"],indices.map(k=>[String(k),fraction(R(k)),fraction(ratio(1,k+1))]))};
  }
  const passes=(k:number)=>j?k+1>=10:k+1>10;
  return {title:"Is the bound strict?",formula:"R_n=\\frac1{n+1}"+(j?"\\le":"<")+"\\frac1{10}",
    caption:"n = "+i+" · "+(j?"equality allowed":"strict comparison"),
    guide:"All denominators are positive. Compare by cross multiplication and find the first index where the stated requirement holds.",
    hint:"At index nine the remainder is exactly one tenth. A strict inequality rejects equality. Check the preceding integer before reporting a minimum.",
    bridge:j?"10\\le n+1":"10<n+1",
    report:"Index "+i+". Remainder = 1/"+(i+1)+". "+(passes(i)?passes(i-1)?"Passes, but earlier indices also pass.":"First passing index.":"Does not pass."),
    panel:{kind:"compare",left:["Remainder","1/"+(i+1),"index "+i],right:["Threshold","1/10",j?"at most":"less than"],match:passes(i),verdict:passes(i)?passes(i-1)?"Passes":"First passing index":"Does not pass"},
    table:valuesTable("Exact comparisons",["Index","Remainder","Passes"],listFrom(1,12).map(k=>[String(k),"1/"+(k+1),passes(k)?"Yes":"No"]))};
}
function lab(key:FP1SeriesConvergenceModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>convergenceTrial(key,v).report};
}
export const fp1SeriesConvergenceLabs:Record<FP1SeriesConvergenceModel,Activity>={
  fp1SeriesFiniteLimit:lab("fp1SeriesFiniteLimit","Read the limit of a partial sum",[["index",1,8,1],["Remove the first term",0,1,1],["View",0,2,1]],[
    "Compare the partial sums with the proposed limit.","Subtract the first term from each total.","Check the change in the limiting value."
  ]),
  fp1SeriesFirstOmitted:lab("fp1SeriesFirstOmitted","Separate a whole tail from its first term",[["index",1,8,1],["Compare with the following tail",0,1,1],["View",0,2,1]],[
    "Keep the partial sum fixed.","Compare the remainder with its first contribution.","Check what is left after that term."
  ]),
  fp1SeriesDivergence:lab("fp1SeriesDivergence","Test the term and the partial sum",[["index",1,8,1],["Plot individual terms",0,1,1],["View",0,2,1]],[
    "Inspect the cumulative total.","Switch to the individual terms.","Explain how smaller increments can give unbounded growth."
  ]),
  fp1SeriesSignedError:lab("fp1SeriesSignedError","Track overshoots and undershoots",[["index",1,8,1],["Display absolute errors",0,1,1],["View",0,2,1]],[
    "Compare odd and even partial sums.","Decide which remainders are negative.","Separate signed remainders from error magnitudes."
  ]),
  fp1SeriesAccuracy:lab("fp1SeriesAccuracy","Locate a strict threshold",[["index",1,12,1],["Allow equality",0,1,1],["View",0,2,1]],[
    "Move through the equality case.","Compare exact fractions by cross multiplication.","Confirm the previous integer fails."
  ])
};
export const isFP1SeriesConvergenceModel=(key:string):key is FP1SeriesConvergenceModel=>Object.hasOwn(fp1SeriesConvergenceLabs,key);
