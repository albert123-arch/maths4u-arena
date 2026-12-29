import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
import {ratio,minus,exactSum,fraction} from "./public-fp1-series";
export type FP1SeriesDifferencesModel="fp1SeriesAdjacentGap"|"fp1SeriesFractionScale"|"fp1SeriesDoubleGap"|"fp1SeriesTripleGap"|"fp1SeriesOddGap";
export function differenceTrial(model:FP1SeriesDifferencesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1SeriesFractionScale"){
    const target=ratio(1,i*(i+2)),a=ratio(1,(2-j)*i),b=ratio(1,(2-j)*(i+2)),trial=minus(a,b);
    return {title:"What numerator comes back?",formula:"\\frac{1}{r(r+2)}",caption:"Index r = "+i,
      guide:"Compare the original fraction with the result of subtracting the two trial fractions. Check what happens to the numerator when the denominators are combined.",
      hint:"The unscaled difference has numerator two. Both parts need the same factor of one half to obtain numerator one.",
      bridge:j?"\\frac1r-\\frac1{r+2}=\\frac{2}{r(r+2)}":"\\frac12\\left(\\frac1r-\\frac1{r+2}\\right)=\\frac{1}{r(r+2)}",
      report:"Original = "+fraction(target)+". Trial = "+fraction(trial)+". Ratio = "+(1+j)+".",
      panel:{kind:"compare",left:["Original",fraction(target),"numerator 1"],right:["Trial",fraction(trial),"factor "+(j?"1":"1/2")],match:!j,verdict:j?"Twice the required value":"Equal at this index"},
      table:valuesTable("Recombine the two parts",["Part","Denominator","Value"],[["Add",String((2-j)*i),fraction(a)],["Subtract",String((2-j)*(i+2)),fraction(b)],["Original",String(i*(i+2)),fraction(target)]])};
  }
  const adjacent=model==="fp1SeriesAdjacentGap",two=model==="fp1SeriesDoubleGap",three=model==="fp1SeriesTripleGap";
  const first=three?2+2*j:two||adjacent?1:1+j,shift=two?2:three?3:1,upper=first+i-1;
  const list=listFrom(first,upper+shift).map(k=>ratio(1,two?(1+j)*k:three||adjacent?k:2*k-1));
  const partial=listFrom(0,i-1).map(h=>minus(list[h],list[h+shift]));
  const total=fraction(exactSum(partial)),terms=list.map(fraction),pairs=Math.max(0,i-shift);
  const term=adjacent?"\\frac1{r(r+1)}":two?"\\frac{"+(2-j)+"}{r(r+2)}":three?"\\frac3{r(r+3)}":"\\frac{2}{(2r-1)(2r+1)}";
  return {title:adjacent?"One column apart":two?"Two columns apart":three?"Three columns apart":"One step between odd bases",
    formula:"\\sum_{r="+first+"}^{"+upper+"}"+term,caption:"From r = "+first+" to "+upper+" · sum = "+total,
    guide:"Use the entries in the top row with a positive sign and those below with a negative sign. Equal entries in a column cancel. "+(adjacent?"Switch on the marks to check your matches.":"Dashed boxes show the cancelled pairs."),
    hint:adjacent?"The positive term in the first column and the subtracted term in the last column survive.":
      two?"With at least two terms, keep two entries at each end. Halving the numerator halves both rows and the result.":
      three?"With at least three terms, the first and last three entries survive. For a shorter sum, count only the entries that are present.":
      "The denominator increases by two when the index increases by one. Only one entry at each end survives.",
    bridge:adjacent?"\\frac1r-\\frac1{r+1}":two?(j?"\\frac1{2r}-\\frac1{2(r+2)}":"\\frac1r-\\frac1{r+2}"):
      three?"\\frac1r-\\frac1{r+3}":"\\frac1{2r-1}-\\frac1{2r+1}",
    report:"Matching pairs = "+pairs+". First added = "+terms[0]+". Last subtracted = "+terms.at(-1)+". Sum = "+total+".",
    panel:{kind:"cancel",terms,shift,cross:!adjacent||!!j},
    table:valuesTable("Two parts of each term",["Index","Add","Subtract"],partial.map((_,h)=>[String(h+first),terms[h],terms[h+shift]]))};
}
function lab(key:FP1SeriesDifferencesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>differenceTrial(key,v).report};
}
export const fp1SeriesDifferencesLabs:Record<FP1SeriesDifferencesModel,Activity>={
  fp1SeriesAdjacentGap:lab("fp1SeriesAdjacentGap","Cancel neighbouring reciprocals",[["terms",1,6,1],["Cross out matching entries",0,1,1],["View",0,2,1]],[
    "Read each row from left to right.","Find equal entries in the same column.","Remove equal values with opposite signs."
  ]),
  fp1SeriesFractionScale:lab("fp1SeriesFractionScale","Recover the factor outside a difference",[["index",1,8,1],["Drop the factor of one half",0,1,1],["View",0,2,1]],[
    "Recombine both fractions.","Compare with the original term.","Explain why a gap of two matters."
  ]),
  fp1SeriesDoubleGap:lab("fp1SeriesDoubleGap","Track a shift of two",[["terms",1,6,1],["Halve the numerator",0,1,1],["View",0,2,1]],[
    "Try just one term first.","Track the two initial and final columns.","Scale both rows together."
  ]),
  fp1SeriesTripleGap:lab("fp1SeriesTripleGap","Move a three-place shift",[["terms",1,6,1],["Start at four",0,1,1],["View",0,2,1]],[
    "Locate the first positive term.","Keep the number of terms fixed.","Find the last denominator after the shift."
  ]),
  fp1SeriesOddGap:lab("fp1SeriesOddGap","Follow consecutive odd denominators",[["terms",1,6,1],["Start at the next odd base",0,1,1],["View",0,2,1]],[
    "Read the first two denominators.","Look for the next term with the same denominator.","Distinguish an index shift from a change in denominator."
  ])
};
export const isFP1SeriesDifferencesModel=(key:string):key is FP1SeriesDifferencesModel=>Object.hasOwn(fp1SeriesDifferencesLabs,key);
