import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
import {ratio,minus,fraction,exactSum} from "./public-fp1-series";
export type FP1SeriesMixedModel="fp1SeriesProductIndex"|"fp1SeriesReuse"|"fp1SeriesShiftedLimit"|"fp1SeriesConstantLimit"|"fp1SeriesLastTerm";
export function seriesMixedTrial(model:FP1SeriesMixedModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1SeriesProductIndex"||model==="fp1SeriesReuse"){
    const range=model==="fp1SeriesReuse",n=range?2*i:i,cut=range?i-j:0;
    const indices=listFrom(1,n),values=indices.map(r=>r*(3*r-1+(range?0:j)));
    const total=values.slice(cut).reduce((a,b)=>a+b);
    return {title:range?"Reuse a polynomial sum":"A product with two patterns",
      formula:range?"\\sum_{r="+(cut+1)+"}^{"+n+"}r(3r-1)":j?"\\sum_{r=1}^n r(3r)":"\\sum_{r=1}^n r(3r-1)",
      caption:range?"n = "+i+" · full upper limit = "+n:"n = "+i+" · final product highlighted",
      guide:range?"The dashed columns form the prefix to remove. Keep every solid column. Compare starting just after n with starting at n.":
        "The first factor is the index below each bar. The second begins at two and increases by three. Compare with a second factor that starts at three.",
      hint:range?"The full sum to m is the square of m times its successor. Evaluate at twice n and subtract the prefix ending immediately before the first retained term.":
        "Increasing the second factor by one adds the first factor to each term. The total therefore increases by a triangular number.",
      bridge:range?(j?"F(2n)-F(n-1)":"F(2n)-F(n)"):j?"3\\sum_{r=1}^n r^2":"3\\sum_{r=1}^n r^2-\\sum_{r=1}^n r",
      report:"Indices = "+(n-cut)+". Last = "+values.at(-1)+". Total = "+total+".",
      panel:range?{kind:"range",first:1,cut,values}:{kind:"bars",values,labels:indices.map(String),mark:n-1,summary:"Total = "+total},
      table:valuesTable("Inspect the products",["Index","Product",range?"Action":"Second factor"],
        indices.map((r,h)=>[String(r),String(values[h]),range?(h<cut?"Remove":"Keep"):String(3*r-1+j)]))};
  }
  if(model==="fp1SeriesShiftedLimit"){
    const a=1+j,b=a+i-1;
    const parts=listFrom(a,b+3).map(r=>ratio(1,r+1));
    const sum=exactSum(listFrom(0,i-1).map(h=>minus(parts[h],parts[h+3]))),limit=exactSum(parts.slice(0,3));
    const terms=parts.map(fraction);
    return {title:"Three surviving initial values",formula:"\\sum_{r="+a+"}^{"+b+"}\\frac3{(r+1)(r+4)}",
      caption:"n = "+b+" · upper index",
      guide:"Use the top row with positive signs and the bottom row with negative signs. For three or more terms, track the first three entries and the last three entries.",
      hint:"When the upper index increases, each final reciprocal tends to zero. For short sums a repeated boundary value on both sides cancels algebraically.",
      bridge:"\\frac3{(r+1)(r+4)}=\\frac1{r+1}-\\frac1{r+4}",
      report:"Sum = "+fraction(sum)+". Limit = "+fraction(limit)+". Tail = "+fraction(minus(limit,sum))+".",
      panel:{kind:"cancel",terms,shift:3,cross:true},
      table:valuesTable("Boundary check",["Index","Add","Subtract"],listFrom(a,b).map((r,h)=>[String(r),terms[h],terms[h+3]]))};
  }
  if(model==="fp1SeriesConstantLimit"){
    const start=1-j,L=ratio(i,2*(2*start+1)),target=ratio(5,2),fit=5*(2*start+1);
    return {title:"Choose the constant",formula:"\\sum_{r="+start+"}^{\\infty}\\frac{c}{(2r+1)(2r+3)}=\\frac52",
      caption:"c = "+i+" · first index "+start,
      guide:"The target is fixed at five halves. Adjust the numerator c and inspect the first four finite sums. Compare their limiting value with the target.",
      hint:"Splitting the fractions gives a factor of one half times c. The first surviving denominator changes with the starting index.",
      bridge:"\\frac c2\\left(\\frac1{"+(2*start+1)+"}-\\frac1{2n+3}\\right)",
      report:"Numerator = "+i+". Limit = "+fraction(L)+". Target minus limit = "+fraction(minus(target,L))+".",
      panel:{kind:"compare",left:["Limit",fraction(L),"c = "+i],right:["Target","5/2","fixed"],match:i===fit,verdict:i===fit?"Exact match":i<fit?"Increase c":"Decrease c"},
      table:valuesTable("First four partial sums",["Upper index","Sum","Tail"],listFrom(start,start+3).map(n=>{
        const R=ratio(i,2*(2*n+3));return [String(n),fraction(minus(L,R)),fraction(R)];
      }))};
  }
  const tail=(n:number)=>fraction(ratio(15,2*(2*n+3)));
  const ok=(n:number)=>j?15<=2*n+3:15<2*n+3;
  return {title:"From the tail to an index",formula:"R_n=\\frac{15}{2(2n+3)}"+(j?"\\le":"<")+"\\frac12",
    caption:"n = "+i+" · first index 1",
    guide:"The series starts at one. Compare its exact remaining tail with the target. Try the previous integer before accepting a minimum.",
    hint:"All denominators are positive. Multiplying through leaves a comparison of fifteen with twice the index plus three.",
    bridge:j?"15\\le 2n+3":"15<2n+3",
    report:"Tail = "+tail(i)+". "+(ok(i)?ok(i-1)?"Passes after the minimum.":"First passing index.":"Fails the bound."),
    panel:{kind:"compare",left:["Tail",tail(i),"index "+i],right:["Target","1/2",j?"at most":"less than"],match:ok(i),verdict:ok(i)?ok(i-1)?"Passes":"First passing index":"Fails the bound"},
    table:valuesTable("Exact tail test",["Index","Tail","Passes"],listFrom(1,10).map(n=>[String(n),tail(n),ok(n)?"Yes":"No"]))};
}
function lab(key:FP1SeriesMixedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>seriesMixedTrial(key,v).report};
}
export const fp1SeriesMixedLabs:Record<FP1SeriesMixedModel,Activity>={
  fp1SeriesProductIndex:lab("fp1SeriesProductIndex","Recover the product pattern",[["terms",1,8,1],["Add one to each second factor",0,1,1],["View",0,2,1]],[
    "Track each position and its second factor.","Expand one product.","Compare how the change is repeated across the sum."
  ]),
  fp1SeriesReuse:lab("fp1SeriesReuse","Apply the previous formula twice",[["index",1,6,1],["Retain the term at n",0,1,1],["View",0,2,1]],[
    "Inspect the full sum through twice n.","Remove the initial block.","Find the effect of including n."
  ]),
  fp1SeriesShiftedLimit:lab("fp1SeriesShiftedLimit","Read a limiting sum from its boundaries",[["terms",1,6,1],["Move the start to two",0,1,1],["View",0,2,1]],[
    "Locate the three uncancelled initial fractions for a long sum.","Inspect the subtracted fractions.","Predict the limit at the selected starting index."
  ]),
  fp1SeriesConstantLimit:lab("fp1SeriesConstantLimit","Determine the numerator",[["numerator",1,18,1],["Start the series at zero",0,1,1],["View",0,2,1]],[
    "Find the first boundary denominator.","Compare the limiting sum with the target.","Find the new numerator when the lower limit changes."
  ]),
  fp1SeriesLastTerm:lab("fp1SeriesLastTerm","Translate an accuracy target",[["index",1,10,1],["Allow an error of exactly one half",0,1,1],["View",0,2,1]],[
    "Keep the numerator at fifteen.","Compare the tail to one half.","Check the integer before the first acceptable index."
  ])
};
export const isFP1SeriesMixedModel=(key:string):key is FP1SeriesMixedModel=>Object.hasOwn(fp1SeriesMixedLabs,key);
