import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
import {ratio,minus,exactSum,fraction} from "./public-fp1-series";
export type FP1SeriesAdvancedDifferencesModel="fp1SeriesMiddleFactor"|"fp1SeriesSpaced"|"fp1SeriesThreeParts"|"fp1SeriesRadical"|"fp1SeriesFourFactors";
function radical(k:number){return Number.isInteger(Math.sqrt(k))?String(Math.sqrt(k)):"√"+k}
export function advancedTrial(model:FP1SeriesAdvancedDifferencesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1SeriesThreeParts"){
    const den=listFrom(1,i+3);
    const rows=[0,1,3].map((shift,h)=>den.map(k=>k>shift&&k<=i+shift?[2,-3,1-j][h]:0));
    const totals=den.map((_,h)=>rows[0][h]+rows[1][h]+rows[2][h]);
    const sum=exactSum(totals.map((v,h)=>ratio(v,h+1)));
    const target=exactSum(listFrom(1,i).map(r=>ratio(6,r*(r+1)*(r+3))));
    return {title:"Three partial fractions",formula:"\\sum_{r=1}^n\\frac{6}{r(r+1)(r+3)}",
      caption:"n = "+i+" · "+(j?"third part omitted":"all parts included"),
      guide:"Each row gives the numerators for one partial fraction. Read across the top for the denominators. The bottom row adds each column. Blank cells contribute zero.",
      hint:"At an interior denominator the coefficients two, negative three and one add to zero. Omitting the third fraction changes the sum even when only one term is present.",
      bridge:j?"\\text{Trial: }\\frac2r-\\frac3{r+1}":"\\frac2r-\\frac3{r+1}+\\frac1{r+3}",
      report:"Original = "+fraction(target)+". Trial = "+fraction(sum)+". Missing = "+fraction(minus(target,sum))+".",
      panel:{kind:"coefficients",rows,totals},
      table:valuesTable("Combined fractions",["Denominator","Net numerator","Value"],den.map((k,h)=>[String(k),String(totals[h]),fraction(ratio(totals[h],k))]))};
  }
  if(model==="fp1SeriesRadical"){
    const a=j?4:1,b=a+i;
    const terms=listFrom(a,b).reverse().map(radical),last=terms.at(-1)!;
    return {title:"After rationalising",formula:"\\sum_{r="+a+"}^{"+(b-1)+"}\\frac{1}{\\sqrt{r+1}+\\sqrt r}",
      caption:i+" "+(i===1?"term":"terms")+" · largest index on the left",
      guide:"Read from right to left as the index increases. Add the roots in the top row and subtract those below. Each opposite pair disappears.",
      hint:"The product of the denominator with its conjugate is one. The boundary difference is exact even when a root is irrational.",
      bridge:"\\frac1{\\sqrt{r+1}+\\sqrt r}=\\sqrt{r+1}-\\sqrt r",
      report:"Add "+terms[0]+". Subtract "+last+". Sum ≈ "+Number((Math.sqrt(b)-Math.sqrt(a)).toFixed(5))+".",
      panel:{kind:"cancel",terms,shift:1,cross:true},
      table:valuesTable("After using the conjugate",["Index","Add","Subtract"],listFrom(a,b-1).map(r=>[String(r),radical(r+1),radical(r)]))};
  }
  const spaced=model==="fp1SeriesSpaced",four=model==="fp1SeriesFourFactors",half=!spaced&&!four&&j===1;
  const start=half?1:1+j,step=spaced?2:1,upper=start+i-1;
  const parts=listFrom(start,upper+step).map(r=>ratio(1,spaced?r*(r+2):four?r*(r+1)*(r+2):(half?2:1)*r*(r+1)));
  const terms=parts.map(fraction),sum=exactSum(listFrom(0,i-1).map(h=>minus(parts[h],parts[h+step])));
  const term=spaced?"\\frac4{r(r+2)(r+4)}":four?"\\frac3{r(r+1)(r+2)(r+3)}":"\\frac{"+(half?1:2)+"}{r(r+1)(r+2)}";
  return {title:spaced?"Factors two apart":four?"From four factors to three":"The shared middle factor",
    formula:"\\sum_{r="+start+"}^{"+upper+"}"+term,caption:"Indices "+start+" to "+upper+" · sum = "+fraction(sum),
    guide:"The top row contains the positive parts. Subtract the bottom row. Each aligned pair represents equal products in the denominators, so these entries cancel.",
    hint:spaced?"The shift is two. For at least two terms, retain the two initial and two final fractions.":
      four?"After taking a common denominator, the two shared factors leave a difference of three in the numerator.":
      "The unscaled difference has numerator two. To get numerator one, double both denominators in the difference.",
    bridge:spaced?"\\frac1{r(r+2)}-\\frac1{(r+2)(r+4)}":four?"\\frac1{r(r+1)(r+2)}-\\frac1{(r+1)(r+2)(r+3)}":
      half?"\\frac1{2r(r+1)}-\\frac1{2(r+1)(r+2)}":"\\frac1{r(r+1)}-\\frac1{(r+1)(r+2)}",
    report:"First = "+terms[0]+". Last subtracted = "+terms.at(-1)+". Sum = "+fraction(sum)+".",
    panel:{kind:"cancel",terms,shift:step,cross:true},
    table:valuesTable("Differences of products",["Index","Add","Subtract"],listFrom(0,i-1).map(h=>[String(start+h),terms[h],terms[h+step]]))};
}
function lab(key:FP1SeriesAdvancedDifferencesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>advancedTrial(key,v).report};
}
export const fp1SeriesAdvancedDifferencesLabs:Record<FP1SeriesAdvancedDifferencesModel,Activity>={
  fp1SeriesMiddleFactor:lab("fp1SeriesMiddleFactor","Cancel products of two neighbours",[["terms",1,6,1],["Use numerator one",0,1,1],["View",0,2,1]],[
    "Identify the shared middle factor.","Recombine one difference.","Compare the full and halved totals."
  ]),
  fp1SeriesSpaced:lab("fp1SeriesSpaced","Skip a column between products",[["terms",1,6,1],["Start at two",0,1,1],["View",0,2,1]],[
    "Track bases two index positions apart.","Locate both surviving products at each end.","Change the first index and check again."
  ]),
  fp1SeriesThreeParts:lab("fp1SeriesThreeParts","Add coefficients by denominator",[["terms",1,6,1],["Omit the third fraction",0,1,1],["View",0,2,1]],[
    "Match columns by the denominator.","Add signed numerators vertically.","Remove the final row and identify the lost cancellation."
  ]),
  fp1SeriesRadical:lab("fp1SeriesRadical","Uncover a radical difference",[["terms",1,6,1],["Start at four",0,1,1],["View",0,2,1]],[
    "Multiply by the conjugate.","Read the paired rows from right to left.","Find when both surviving roots are integers."
  ]),
  fp1SeriesFourFactors:lab("fp1SeriesFourFactors","Shorten a product of four factors",[["terms",1,6,1],["Move the start to two",0,1,1],["View",0,2,1]],[
    "Identify the shared two factors.","Cancel equal triple products.","Check the first and last products."
  ])
};
export const isFP1SeriesAdvancedDifferencesModel=(key:string):key is FP1SeriesAdvancedDifferencesModel=>Object.hasOwn(fp1SeriesAdvancedDifferencesLabs,key);
