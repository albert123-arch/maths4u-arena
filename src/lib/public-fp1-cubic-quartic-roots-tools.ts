import type {Activity} from "./public-activities";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
import {fromRoots,polynomialTex,realGraph,rootProducts} from "./public-fp1-roots";
export type FP1RootsCubicQuarticModel="fp1RootCubic"|"fp1RootPairPositions"|"fp1RootTriplePositions"|"fp1RootEvenQuartic"|"fp1RootMultiply";
export function cubicTrial(model:FP1RootsCubicQuarticModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RootPairPositions"||model==="fp1RootTriplePositions"){
    const pair=model==="fp1RootPairPositions",roots=[-2,1,3,j?1:4];
    const {parts,total}=rootProducts(roots,pair?2:3),{chosen,value,label}=parts[i-1];
    return {title:pair?"Six pairs in a quartic":"Four triples in a quartic",
      formula:polynomialTex(fromRoots(roots))+"=0",caption:"Selected positions "+label,
      guide:"A, B, C and D label the four root positions. "+(pair?"A segment joins the two chosen positions.":"A triangle joins the three chosen positions.")+" Change D to match B and count by position.",
      hint:pair?"The six products use each unordered pair exactly once. Their sum is the coefficient of the squared term in a monic quartic.":
        "Each triple omits one root position. In a monic quartic the linear coefficient is the negative of the total.",
      bridge:pair?"AB+AC+AD+BC+BD+CD":"ABC+ABD+ACD+BCD",
      report:"Positions "+label+". Product = "+value+". Total = "+total+". Coefficient = "+(pair?total:-total)+".",
      panel:{kind:"selection",roots,chosen,value,total},
      table:valuesTable("All "+(pair?"pairs":"triples"),["Positions","Factors","Product"],
        parts.map(part=>[part.label,part.chosen.map(k=>roots[k]<0?"("+roots[k]+")":roots[k]).join(" × "),String(part.value)]))};
  }
  const cubic=model==="fp1RootCubic",quartic=model==="fp1RootEvenQuartic";
  const roots=cubic?[-2,1,i]:quartic?[-i,-1,1,i]:[i,i,j?0:3];
  const a=cubic?1+j:quartic?1+2*j:1;
  const coefficients=fromRoots(roots,a),sums=roots.map((_,k)=>rootProducts(roots,k+1).total);
  const title=cubic?"Three coefficient comparisons":quartic?"Opposite pairs":"Repeated root positions";
  const guide=cubic?"The first two roots are negative two and one. The graph is scaled to show all the zeros. Compare the changing coefficients with the sums of products.":
    quartic?"The roots are one and negative one together with another opposite pair. At distance one the positions coincide in pairs. Rings mark repeated zeros.":
    "Two positions share the moving root. The remaining root starts at three. A ring marks a repeated zero, including a triple zero. Inspect the product list to check multiplicity.";
  const hint=cubic?"For cubic coefficients a, b, c, d in descending order, S is the sum of roots, P the sum of pairs and T the product of all three.":
    quartic?"Let h be the outer distance. Pair the opposite roots before multiplying. The two quadratic factors contain only even powers.":
    "For the repeated root t and remaining root u, the pair products are t squared and two copies of the product of t and u.";
  return {title,formula:polynomialTex(coefficients)+"=0",guide,hint,
    caption:"Roots · "+roots.join(", "),
    bridge:cubic?"S=-b/a,\\quad P=c/a,\\quad T=-d/a":quartic?"(x^2-1)(x^2-h^2)":"(x-t)^2(x-u)",
    report:"Sum = "+sums[0]+". Pairs = "+sums[1]+". Triples = "+sums[2]+". "+(quartic?"Product = "+sums[3]+". ":"")+"Leading coefficient = "+a+".",
    panel:realGraph(coefficients,roots),
    table:valuesTable("Coefficient comparisons",["Group","Sum","Coefficient"],
      sums.map((v,h)=>[["Singles","Pairs","Triples","All four"][h],String(v),String(coefficients[h+1])]))};
}
function lab(key:FP1RootsCubicQuarticModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>cubicTrial(key,v).report};
}
export const fp1RootsCubicQuarticLabs:Record<FP1RootsCubicQuarticModel,Activity>={
  fp1RootCubic:lab("fp1RootCubic","Scale a cubic equation",[["third root",-4,6,1],["Use leading coefficient two",0,1,1],["View",0,2,1]],[
    "Move one root and inspect the signs.","Compare all three quantities with the coefficients.","Double the polynomial and check the ratios."
  ]),
  fp1RootPairPositions:lab("fp1RootPairPositions","Count six pairs",[["pair",1,6,1],["Repeat the root at B",0,1,1],["View",0,2,1]],[
    "Step through the six connections.","Read each pair product by position.","Repeat a value and keep all six pairs."
  ]),
  fp1RootTriplePositions:lab("fp1RootTriplePositions","Count four triples",[["triple",1,4,1],["Repeat the root at B",0,1,1],["View",0,2,1]],[
    "Omit one position at a time.","Add the four signed products.","Use the opposite sign for the linear coefficient."
  ]),
  fp1RootEvenQuartic:lab("fp1RootEvenQuartic","Cancel the odd powers",[["outer distance",1,6,1],["Scale the quartic by three",0,1,1],["View",0,2,1]],[
    "Observe both opposite pairs.","Check the missing odd powers.","Move to a repeated pair at unit distance."
  ]),
  fp1RootMultiply:lab("fp1RootMultiply","Track a repeated cubic root",[["repeated root",-4,6,1],["Replace the single root by zero",0,1,1],["View",0,2,1]],[
    "Count the repeated value twice.","Check the graph at the double root.","Identify when all three positions coincide."
  ])
};
export const isFP1RootsCubicQuarticModel=(key:string):key is FP1RootsCubicQuarticModel=>Object.hasOwn(fp1RootsCubicQuarticLabs,key);
