import type {Activity} from "./public-activities";
import {type GraphTrial} from "./public-fs-graph";
import {binomialCells,poissonCells} from "./public-fs-discrete";
import {coefficientPlot,pgfTotal,probabilityText as fmt} from "./public-fs-pgf";
export type FSPgfExtractModel="fsPgfShiftPick"|"fsPgfSquaredPick"|"fsPgfExpPick"|"fsPgfSplitPick"|"fsPgfOddPick";
export function extractTrial(model:FSPgfExtractModel,values:number[]):GraphTrial{
  const [i,j]=values;
  function diagram(title:string,formula:string,a:number[],hint:string,parts:string):GraphTrial{
    const cumulative=model!=="fsPgfOddPick"&&j===1;
    const selected=Array.from({length:cumulative?i+1:1},(_,k)=>cumulative?k:i);
    const left=1-pgfTotal(a);
    return {title,formula,caption:"Select X "+(cumulative?"≤ ":"= ")+i,
      guide:"Solid caps show the chosen powers from zero through eight. "+(model==="fsPgfShiftPick"?"The whole law fits here.":"Higher terms continue beyond the chart."),
      hint,report:parts+" Coefficient = "+fmt(a[i])+". "+(model==="fsPgfOddPick"?"Through "+i+" = "+fmt(pgfTotal(a.slice(0,i+1))):"Selected = "+fmt(pgfTotal(selected.map(k=>a[k]))))+". Beyond 8 = "+fmt(left<1e-12?0:left)+".",
      ...coefficientPlot(a,selected)};
  }
  const powers=Array.from({length:9},(_,k)=>k);
  if(model==="fsPgfShiftPick"){
    return diagram("Remove the first two powers","G(t)=t^2\\left(\\frac{2+t}{3}\\right)^5",
      [0,0,...binomialCells(5,1/3),0],"Take two off the target power before choosing terms from the five brackets. Outside indices zero to five the binomial contributes nothing.",
      i<2||i>7?"Outside support.":"Binomial index = "+(i-2)+".");
  }
  if(model==="fsPgfSquaredPick"){
    return diagram("Two identical denominators","G(t)=\\frac{4}{(3-t)^2}",
      powers.map(k=>4*(k+1)/3**(k+2)),"Squaring the geometric series gives k + 1 ways to reach power k. Keep the factor four ninths from the denominator.",
      "Pairs of indices = "+(i+1)+".");
  }
  if(model==="fsPgfExpPick"){
    const base=poissonCells(2,9),u=(k:number)=>base[k]/3,v=(k:number)=>k>0?2*base[k-1]/3:0;
    return diagram("Two paths to the same power","G(t)=\\frac{1+2t}{3}e^{2(t-1)}",
      powers.map(k=>u(k)+v(k)),"The constant uses the exponential term at the selected power. The linear factor uses the preceding term, which is absent at zero.",
      "Parts ≈ "+fmt(u(i))+" and "+fmt(v(i))+".");
  }
  if(model==="fsPgfSplitPick"){
    const f=(k:number)=>1/2**k,g=(k:number)=>2/3**(k+1);
    return diagram("Combine like powers first","G(t)=\\frac{2}{(2-t)(3-t)}",
      powers.map(k=>f(k)-g(k)),"Write the fraction as two over (2 − t) minus two over (3 − t). The separate series are intermediate calculations. Only their difference is a probability here.",
      "Subtract "+fmt(g(i))+" from "+fmt(f(i))+".");
  }
  if(j)return diagram("The dispenser releases pairs","H(t)=\\frac{t^2}{2-t^2}",
    powers.map(k=>k>0&&k%2===0?2**(-k/2):0),"Start at power two. Each extra pair of items halves the probability. Check how the cumulative total changes at each even power.",
    i>0&&i%2===0?"Positive even term.":"Outside support.");
  return diagram("Only odd powers survive","G(t)=\\frac{t(3+t^2)}{8-4t^2}",
    powers.map(k=>k%2===0?0:k===1?3/8:5/2**((k+5)/2)),"The denominator gives a series in even powers. Multiplying by each odd term in the numerator leads to odd powers. From the third power onward both terms contribute.",
    i%2===0?"No even term.":i===1?"One contribution.":"Two contributions.");
}
function lab(key:FSPgfExtractModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>extractTrial(key,v).report};
}
export const fsPgfExtractLabs:Record<FSPgfExtractModel,Activity>={
  fsPgfShiftPick:lab("fsPgfShiftPick","Locate the term after a shift",[["power",0,8,1],["Add all earlier terms",0,1,1],["View",0,2,1]],[
    "Remove the starting power.","Select the required binomial term.","Sum only the requested outcomes."
  ]),
  fsPgfSquaredPick:lab("fsPgfSquaredPick","Expand a squared denominator",[["power",0,8,1],["Add all earlier terms",0,1,1],["View",0,2,1]],[
    "Factor out the constant.","Include the multiplier one more than the index.","Compare one coefficient with the partial sum."
  ]),
  fsPgfExpPick:lab("fsPgfExpPick","Collect matching powers",[["power",0,8,1],["Add all earlier terms",0,1,1],["View",0,2,1]],[
    "Expand the exponential.","Pair each multiplier with its matching power.","Add both contributions before accumulating."
  ]),
  fsPgfSplitPick:lab("fsPgfSplitPick","Subtract two geometric series",[["power",0,8,1],["Add all earlier terms",0,1,1],["View",0,2,1]],[
    "Separate the simple fractions.","Expand each with its own ratio.","Combine like powers before checking their signs."
  ]),
  fsPgfOddPick:lab("fsPgfOddPick","Follow gaps in a series",[["power",0,8,1],["Use the even dispenser count",0,1,1],["View",0,2,1]],[
    "Observe which powers can occur.","Check the first term separately.","Compare totals, then change to the dispenser model."
  ])
};
export const isFSPgfExtractModel=(key:string):key is FSPgfExtractModel=>Object.hasOwn(fsPgfExtractLabs,key);
