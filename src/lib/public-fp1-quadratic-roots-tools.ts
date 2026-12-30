import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
import {ratio,fraction} from "./public-fp1-series";
import {fromRoots,polynomialTex,realGraph} from "./public-fp1-roots";
export type FP1RootsQuadraticModel="fp1RootFactors"|"fp1RootSigns"|"fp1RootSeparation"|"fp1RootRatio"|"fp1RootConjugate";
export function quadraticTrial(model:FP1RootsQuadraticModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RootSigns"){
    const b=j?-i:i,sum=fraction(ratio(-b,2)),coefficients=[2,b,-3];
    return {title:"A leading coefficient of two",formula:polynomialTex(coefficients)+"=0",
      caption:"Linear coefficient b = "+b,
      guide:"Read the two ratios for a quadratic with coefficients a, b and c in descending order. Reverse the sign of the linear term and inspect both panels.",
      hint:"The negative sign belongs in the sum formula. Divide both the negative linear coefficient and the constant by the leading coefficient.",
      bridge:"\\alpha+\\beta=-\\frac b a,\\qquad \\alpha\\beta=\\frac c a",
      report:"Sum = "+sum+". Product = -3/2. Discriminant = "+(b*b+24)+".",
      panel:{kind:"compare",left:["Root sum",sum,"−b over a"],right:["Product","-3/2","c over a"],match:true,verdict:"Opposite signs for the roots"},
      table:valuesTable("From coefficients to ratios",["Quantity","Source","Value"],[["Sum","−b / a",sum],["Product","c / a","-3/2"],["Discriminant","b² − 4ac",String(b*b+24)]])};
  }
  if(model==="fp1RootRatio"){
    const multiplier=2+j,second=multiplier*i,sum=i+second;
    return {title:"Match the root sum",formula:"\\alpha=t,\\quad \\beta="+multiplier+"t,\\quad \\alpha+\\beta=12",
      caption:"First root "+i+" · second root "+second,
      guide:"Vary the first positive root. The second is a fixed multiple of it. The required sum is twelve in both cases.",
      hint:"Use the sum to determine the first root, then multiply the two roots to find the constant in the monic equation.",
      bridge:"(1+"+multiplier+")t=12,\\qquad \\alpha\\beta="+multiplier+"t^2",
      report:"Roots = "+i+", "+second+". Sum = "+sum+". Product = "+i*second+".",
      panel:{kind:"compare",left:["Trial sum",String(sum),"two roots"],right:["Target","12","fixed"],match:sum===12,verdict:sum===12?"Root sum matches":sum<12?"Increase the first root":"Decrease the first root"},
      table:valuesTable("Try possible first roots",["First root","Sum","Product"],listFrom(1,6).map(t=>[String(t),String(t*(1+multiplier)),String(multiplier*t*t)]))};
  }
  const factors=model==="fp1RootFactors",gap=model==="fp1RootSeparation",imaginary=!factors&&!gap&&!!j;
  const centre=gap?(j?0:3):2,lead=factors?1+j:1;
  const roots=factors?[-2,i]:[centre-i,centre+i];
  const coefficients=imaginary?[1,-4,4+i*i]:fromRoots(roots,lead);
  const [a,b,c]=coefficients,sum=-b/a,product=c/a,D=b*b-4*a*c;
  const title=factors?"Move one root":gap?"Equal distances from the midpoint":"Offsets from two";
  const guide=factors?"The curve is the left side of the equation. Read the zeros below the graph. A ring marks a repeated root. The vertical scale adjusts to the coefficients.":
    gap?"Separate the two real roots while preserving their midpoint. A ring marks a repeated root. The graph rescales as the roots move.":
    imaginary?"Multiply the offset h by the imaginary unit i. The two roots are conjugates. At zero offset both roots are two.":
    "Read the real roots at equal distances h from two. Switch to imaginary displacements and compare the discriminant.";
  const hint=factors?"Multiplying every coefficient by the same non-zero factor leaves both root ratios unchanged.":
    gap?"A midpoint m and half gap h give roots m minus h and m plus h. Their sum is twice m, and their product is the difference of two squares.":
    "The two offsets cancel in the sum. In the product an imaginary offset contributes a positive square because the imaginary unit squares to negative one.";
  const bridge=factors?"a(x-\\alpha)(x-\\beta)=ax^2-a(\\alpha+\\beta)x+a\\alpha\\beta":gap?"(m-h)(m+h)=m^2-h^2":
    imaginary?"(2-hi)(2+hi)=4+h^2":"(2-h)(2+h)=4-h^2";
  const offset=i===0?"":i===1?"i":i+"i";
  return {title,formula:polynomialTex(coefficients)+"=0",guide,hint,bridge,
    caption:"Sum = "+sum+" · product = "+product,
    report:"Coefficients = "+coefficients.join(", ")+". Sum = "+sum+". Product = "+product+". Discriminant = "+D+".",
    panel:imaginary?{kind:"compare",left:["First root",offset?"2−"+offset:"2","real part 2"],right:["Second root",offset?"2+"+offset:"2","real part 2"],match:i===0,verdict:i?"No real roots":"A repeated real root"}:realGraph(coefficients,roots),
    table:valuesTable("Read the coefficients",["Power","Coefficient","Value"],[["2","a",String(a)],["1","b",String(b)],["0","c",String(c)]])};
}
function lab(key:FP1RootsQuadraticModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>quadraticTrial(key,v).report};
}
export const fp1RootsQuadraticLabs:Record<FP1RootsQuadraticModel,Activity>={
  fp1RootFactors:lab("fp1RootFactors","Build a quadratic from its factors",[["moving root",-4,6,1],["Double the leading coefficient",0,1,1],["View",0,2,1]],[
    "Hold one zero at negative two.","Move the other zero through the first.","Compare all three coefficients after rescaling."
  ]),
  fp1RootSigns:lab("fp1RootSigns","Read the two coefficient ratios",[["linear coefficient",0,8,1],["Reverse the linear sign",0,1,1],["View",0,2,1]],[
    "Use the leading coefficient two.","Find the negative of the linear coefficient.","Explain why the product stays fixed."
  ]),
  fp1RootSeparation:lab("fp1RootSeparation","Keep the midpoint fixed",[["half gap",0,6,1],["Centre the roots at zero",0,1,1],["View",0,2,1]],[
    "Separate the roots equally about their midpoint.","Compare their sum with their product.","Collapse the gap to get a double root."
  ]),
  fp1RootRatio:lab("fp1RootRatio","Choose roots in a given ratio",[["first root",1,6,1],["Triple the first root instead",0,1,1],["View",0,2,1]],[
    "Keep the required sum at twelve.","Move the smaller root to meet the target.","Recover the product from the two roots."
  ]),
  fp1RootConjugate:lab("fp1RootConjugate","Compare real and imaginary offsets",[["offset",0,6,1],["Use an imaginary offset",0,1,1],["View",0,2,1]],[
    "Start from a repeated root at two.","Compare opposite real and imaginary displacements.","Check the sign of the discriminant."
  ])
};
export const isFP1RootsQuadraticModel=(key:string):key is FP1RootsQuadraticModel=>Object.hasOwn(fp1RootsQuadraticLabs,key);
