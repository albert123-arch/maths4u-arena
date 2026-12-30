import type {Activity} from "./public-activities";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
import {ratio,fraction,exactSum} from "./public-fp1-series";
import {rootProducts} from "./public-fp1-roots";
export type FP1RootsSymmetricModel="fp1RootsPermutation"|"fp1RootsSquareSum"|"fp1RootsCubeSum"|"fp1RootsInverseSum"|"fp1RootsOrderedRatio";
export function symmetricTrial(model:FP1RootsSymmetricModel,settings:number[]):ProofTrial{
  const [i,j]=settings;
  if(model==="fp1RootsPermutation"){
    const orders=[[-2,1,3],[-2,3,1],[1,-2,3],[1,3,-2],[3,-2,1],[3,1,-2]];
    const evalAt=([a,b,c]:number[])=>j?a-b:a*b+a*c+b*c;
    const start=evalAt(orders[0]),v=evalAt(orders[i-1]);
    return {title:"Does the order matter?",formula:j?"A-B":"AB+AC+BC",
      caption:"A, B, C = "+orders[i-1].join(", "),
      guide:"A, B and C name the three root positions. The two panels use the original order and the chosen order. Test every arrangement before drawing a conclusion about these values.",
      hint:"A single different result disproves symmetry. To justify symmetry in general, show that permuting the roots just reorders the same products.",
      bridge:j?"B-A=-(A-B)":"BA+BC+AC=AB+AC+BC",
      report:"Order "+i+". Original = "+start+". Current = "+v+". "+(v===start?"Equal here.":"Order matters."),
      panel:{kind:"compare",left:["Original",String(start),"order 1"],right:["Current",String(v),"order "+i],match:v===start,verdict:v===start?"Equal in this trial":"A counterexample"},
      table:valuesTable("All six arrangements",["Order","A, B, C","Value"],orders.map((arr,k)=>[String(k+1),arr.join(", "),String(evalAt(arr))]))};
  }
  if(model==="fp1RootsOrderedRatio"){
    const roots=[-2,1,i],values=roots.map(a=>roots.map(b=>ratio(a,b)));
    const sums=values.map((row,r)=>exactSum(row.filter((_,c)=>j||r!==c))),result=fraction(exactSum(sums));
    return {title:"Six ordered choices or nine?",formula:j?"(A+B+C)(1/A+1/B+1/C)":"\\frac AB+\\frac AC+\\frac BA+\\frac BC+\\frac CA+\\frac CB",
      caption:"Selected sum = "+result,
      guide:"Use non-zero roots A, B and C in the order shown. Each row gives the numerator and each column gives the denominator. A crossed entry is omitted.",
      hint:"Each diagonal cell uses one root divided by itself. Subtract three from the complete grid to obtain the six ordered ratios, even if two roots are equal.",
      bridge:"\\sum_{r\\ne s}\\frac{x_r}{x_s}=\\left(\\sum x_r\\right)\\left(\\sum\\frac1{x_r}\\right)-3",
      report:"Included = "+(j?9:6)+". Sum = "+result+". Full sum = "+fraction(exactSum(values.flat()))+".",
      panel:{kind:"ratios",roots,values:values.map(row=>row.map(fraction)),diagonal:!!j},
      table:valuesTable("Included entries",["Row","Numerator","Row sum"],roots.map((r,h)=>["ABC"[h],String(r),fraction(sums[h])]))};
  }
  const reciprocal=model==="fp1RootsInverseSum",roots=reciprocal&&j?[-2,1,3,i]:[-2,1,i];
  const s=rootProducts(roots,1).total,p=rootProducts(roots,2).total,t=rootProducts(roots,3).total;
  if(reciprocal){
    const top=j?t:p,product=rootProducts(roots,roots.length).total;
    const result=product?fraction(ratio(top,product)):"not defined";
    return {title:"Can every root be inverted?",formula:j?"\\frac1A+\\frac1B+\\frac1C+\\frac1D":"\\frac1A+\\frac1B+\\frac1C",
      caption:"Roots · "+roots.join(", "),
      guide:"All roots must be non-zero. Compare the full product with the sum of the products formed by omitting one position at a time.",
      hint:"Every reciprocal needs the product of all the other roots in its numerator when the common denominator is the full product.",
      bridge:j?"\\frac{BCD+ACD+ABD+ABC}{ABCD}":"\\frac{BC+AC+AB}{ABC}",
      report:"Numerator = "+top+". Product = "+product+". Reciprocal sum = "+result+".",
      panel:{kind:"compare",left:["Numerator",String(top),j?"triple sum":"pair sum"],right:["Denominator",String(product),"full product"],match:!!product,verdict:product?"Sum = "+result:"Undefined at a zero root"},
      table:valuesTable("Individual reciprocals",["Position","Value","Reciprocal"],roots.map((v,h)=>["ABCD"[h],String(v),v?fraction(ratio(1,v)):"Undefined"]))};
  }
  const cubes=model==="fp1RootsCubeSum";
  const values=cubes?[s**3,-3*s*p,j?0:3*t]:j?rootProducts(roots,2).parts.map(q=>2*q.value):roots.map(x=>x*x);
  const labels=cubes?["s³","−3sp","3t"]:j?["2AB","2AC","2BC"]:["A²","B²","C²"];
  const total=values.reduce((a,b)=>a+b,0);
  return {title:cubes?"Rebuild the cube sum":"Separate the square terms",formula:cubes?"A^3+B^3+C^3=s^3-3sp+3t":"A^2+B^2+C^2=s^2-2p",
    caption:"A, B, C = "+roots.join(", "),
    guide:"Use s for the sum of the three roots, p for the sum of their pair products and t for their product. "+(cubes?"Compare the trial bars with the actual sum of cubes.":"Switch between the three squares and the three mixed contributions."),
    hint:cubes?"The last bar must supply three times the full product. If one root is zero, omitting it accidentally gives the right result.":
      "The square of the sum contains each pair product twice. Subtract those mixed terms to recover the sum of squares.",
    bridge:"s="+s+",\\quad p="+p+",\\quad t="+t,
    report:cubes?"Actual = "+(s**3-3*s*p+3*t)+". Trial = "+total+". Correction = "+3*t+".":
      "Squares = "+(s*s-2*p)+". Mixed = "+(2*p)+". Square of sum = "+s*s+".",
    panel:{kind:"bars",labels,values,mark:2,summary:(cubes&&j?"Trial without 3t = ":"Bar total = ")+total},
    table:valuesTable("Signed contributions",["Part","Value","Running sum"],values.map((v,h)=>[labels[h],String(v),String(values.slice(0,h+1).reduce((a,b)=>a+b))]))};
}
function lab(key:FP1RootsSymmetricModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>symmetricTrial(key,v).report};
}
export const fp1RootsSymmetricLabs:Record<FP1RootsSymmetricModel,Activity>={
  fp1RootsPermutation:lab("fp1RootsPermutation","Permute three root positions",[["arrangement",1,6,1],["Compare a difference",0,1,1],["View",0,2,1]],[
    "Rearrange the roots without changing their values.","Test all six orders.","Look for a counterexample to symmetry."
  ]),
  fp1RootsSquareSum:lab("fp1RootsSquareSum","Locate the mixed terms",[["third root",-4,6,1],["Show twice the pair products",0,1,1],["View",0,2,1]],[
    "Square each root separately.","Inspect the mixed terms in the expanded square.","Explain why the two totals can differ in either direction."
  ]),
  fp1RootsCubeSum:lab("fp1RootsCubeSum","Reconstruct a sum of cubes",[["third root",-4,6,1],["Omit the triple correction",0,1,1],["View",0,2,1]],[
    "Inspect the three contributions.","Drop the triple-product term.","Find a root choice that hides the mistake."
  ]),
  fp1RootsInverseSum:lab("fp1RootsInverseSum","Check the reciprocal condition",[["last root",-3,6,1],["Use four roots",0,1,1],["View",0,2,1]],[
    "Compare the numerator and full product.","Try a zero root.","Check the new numerator when a fourth root is added."
  ]),
  fp1RootsOrderedRatio:lab("fp1RootsOrderedRatio","Count ordered ratios",[["third root",1,8,1],["Include the diagonal",0,1,1],["View",0,2,1]],[
    "Read each entry as a row value divided by a column value.","Count the six ordered choices.","Compare the sum with the complete grid."
  ])
};
export const isFP1RootsSymmetricModel=(key:string):key is FP1RootsSymmetricModel=>Object.hasOwn(fp1RootsSymmetricLabs,key);
