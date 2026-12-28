import type {Activity} from "./public-activities";
import {polyTerms} from "./public-p3-polynomial-division-tools";

export type P3PartialFractionsModel="p3TwoFractions"|"p3ThreeFractions"|"p3RepeatedFraction"|"p3QuadraticFraction"|"p3EqualDegree";
// Linear factor, second factor, target coefficients and optional third factor.
type Trial=[number[],number[],number[],number[]?];
const families:Record<P3PartialFractionsModel,Trial[]>={
  p3TwoFractions:[[[1,-1],[1,2],[2,-1]],[[2,1],[1,-2],[1,2]],[[1,0],[1,-3],[-2,1]]],
  p3ThreeFractions:[[[1,-1],[1,2],[1,-2,2],[1,-3]],[[2,1],[1,-1],[-1,2,1],[1,1]],[[1,0],[1,-1],[2,1,-1],[1,2]]],
  p3RepeatedFraction:[[[1,1],[1,-2],[2,-1,1]],[[1,-2],[2,1],[1,2,-1]],[[1,0],[1,1],[-1,1,2]]],
  p3QuadraticFraction:[[[1,-1],[1,0,2],[1,2,-1]],[[2,1],[1,0,1],[-1,2,1]],[[1,2],[2,0,3],[2,-2,1]]],
  p3EqualDegree:[[[1,-1],[1,2],[2,-1,1]],[[2,1],[1,-1],[-1,1,2]],[[1,0],[1,3],[1,2,-2]]]
};
const times=(a:number[],b:number[])=>{
  const p=Array<number>(a.length+b.length-1).fill(0);
  a.forEach((x,i)=>b.forEach((y,j)=>p[i+j]+=x*y));
  return p;
};
const grouped=(s:string)=>s==="x"?s:"("+s+")";
const fraction=(top:string,bottom:string)=>"\\frac{"+top+"}{"+bottom+"}";

export function partialFractionsTrial(model:P3PartialFractionsModel,values:number[]){
  const two=model==="p3TwoFractions",three=model==="p3ThreeFractions",repeat=model==="p3RepeatedFraction",
    quadratic=model==="p3QuadraticFraction",equal=model==="p3EqualDegree";
  const labels=two?["A","B"]:equal?["K","A","B"]:["A","B","C"];
  const n=labels.length,k=values[n],view=values[n+1],trial=values.slice(0,n);
  const [l,r,want,f=[1]]=families[model][k];
  const [L,R,F]=[l,r,f].map(polyTerms);
  const denominator=grouped(L)+grouped(R)+(three?grouped(F):repeat?"^2":"");
  const parts=quadratic?[fraction("A",L),fraction("Bx+C",R)]:
    [fraction("A",L),fraction("B",R),...three?[fraction("C",F)]:repeat?[fraction("C",grouped(R)+"^2")]:[]];
  const form=(equal?"K+":"")+parts.join("+");
  const basis=two?[r,l]:three?[times(r,f),times(l,f),times(l,r)]:
    repeat?[times(r,r),times(l,r),l]:quadratic?[r,times([1,0],l),l]:[times(l,r),r,l];
  const padded=basis.map(row=>[...Array<number>(3-row.length).fill(0),...row]);
  const rows=padded.map((row,i)=>row.map(t=>t*trial[i]));
  const combine=(v:number[])=>[0,1,2].map(j=>padded.reduce((sum,row,i)=>sum+v[i]*row[j],0));
  const target=combine(want),sum=combine(trial);
  const correct=sum.map((v,i)=>v===target[i]),matches=correct.filter(Boolean).length;
  const expression=fraction(polyTerms(target),denominator);
  const title=two?"Separate two factors":three?"Isolate three numerators":repeat?"Keep both repeated terms":
    quadratic?"Fit a linear numerator":"Find the constant part first";
  const caption=labels.map((label,i)=>label+" = "+trial[i]).join(" · ");
  const report="Combined numerator "+polyTerms(sum)+". "+matches+" of 3 columns match. "+(matches===3?"Identity verified.":"Adjust the coefficients.");
  const hint=two?"Each fraction contributes the other denominator factor to the numerator.":
    three?"At a zero of one factor only the term for that factor survives in the polynomial identity.":
    repeat?"The term with the squared denominator contributes only the other linear factor. Try the repeated zero first to isolate C.":
    quadratic?"The linear numerator gives two rows. Multiply Bx and C separately by the remaining linear factor.":
    "Only the constant part can supply the square term. Match it first, then decompose what remains.";
  const cleared=padded.map((p,i)=>labels[i]+grouped(polyTerms(p)));
  return {two,three,repeat,quadratic,equal,labels,n,k,view,trial,l,r,f,rows,target,sum,correct,matches,expression,form,
    title,caption,report,hint,cleared};
}

function lab(model:P3PartialFractionsModel,title:string,guide:Activity["guide"]):Activity{
  const fields:Activity["fields"]=[];
  if(model==="p3EqualDegree")fields.push(["K",-2,2,1]);
  fields.push(["A",-2,2,1],["B",-2,2,1]);
  if(model!=="p3EqualDegree"&&model!=="p3TwoFractions")fields.push(["C",-2,2,1]);
  fields.push(["Example",0,2,1],["View",0,2,1]);
  return {title,fields,guide,result:v=>partialFractionsTrial(model,v).report};
}
export const p3PartialFractionsLabs:Record<P3PartialFractionsModel,Activity>={
  p3TwoFractions:lab("p3TwoFractions","Rebuild a linear numerator",[
    "Change A and follow its two contributions.","Try B and compare the constant.","Match every column to the target."
  ]),
  p3ThreeFractions:lab("p3ThreeFractions","Separate three constants",[
    "Clear the common denominator.","Test each factor zero in the identity.","Set all three constants and check the columns."
  ]),
  p3RepeatedFraction:lab("p3RepeatedFraction","Track the two repeated terms",[
    "Try the repeated zero after clearing denominators.","Change C and inspect the missing square contribution.","Find A and B to complete the match."
  ]),
  p3QuadraticFraction:lab("p3QuadraticFraction","Split the linear numerator",[
    "Find A using the real linear zero.","Use B for the square term.","Use C to finish both lower powers."
  ]),
  p3EqualDegree:lab("p3EqualDegree","Separate the constant quotient",[
    "Compare leading coefficients.","Move K to match the square column.","Use the two proper fractions to match the remaining columns."
  ])
};
export const isP3PartialFractionsModel=(key:string):key is P3PartialFractionsModel=>Object.hasOwn(p3PartialFractionsLabs,key);
