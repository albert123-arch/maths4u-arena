import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1InductionSumsModel="fp1ProofNewTerm"|"fp1ProofLower"|"fp1ProofCollect"|"fp1ProofFactorial"|"fp1ProofFractions";
const factorial=(n:number)=>listFrom(1,n).reduce((a,b)=>a*b,1);
export function sumProofTrial(model:FP1InductionSumsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1ProofNewTerm"){
    const s=i*(2*i+1),term=4*(i+1-j)-1,total=s+term,target=(i+1)*(2*i+3);
    return {title:"One new term",formula:"\\sum_{r=1}^{n}(4r-1)=n(2n+1)",
      caption:"k = "+i+" · added term = "+term,
      guide:"Start with the assumed total at k. The next term is calculated from the summand. Try repeating the last term to see the effect.",
      bridge:"k(2k+1)+4k+3=(k+1)(2k+3)",
      hint:"The term at k + 1 is four times the whole new index minus one. Expanding the target gives the same quadratic as the correct update.",
      report:"Old sum = "+s+". New sum = "+total+". Target = "+target+".",
      panel:{kind:"compare",left:["Updated sum",String(total),s+" + "+term],right:["Target",String(target),(i+1)+" × "+(2*i+3)],match:!j,verdict:j?"A shortfall of four":"The next case agrees"},
      table:valuesTable("Apply the summand",["Index","Term used","Required"],[[String(i),String(4*i-1),String(4*i-1)],[String(i+1),String(term),String(4*i+3)]])};
  }
  if(model==="fp1ProofLower"){
    const n=listFrom(3,9),actual=n.map(v=>listFrom(3,v).reduce((a,b)=>a+b,0)),claim=n.map(v=>v*(v+1)/2-3+3*j);
    return {title:"Where the sum begins",formula:j?"\\sum_{r=3}^n r\\stackrel{?}{=}\\frac{n(n+1)}2":"\\sum_{r=3}^n r=\\frac{n(n+1)}2-3",
      caption:"n = "+i+" · sum "+actual[i-3]+" · claim "+claim[i-3],
      guide:"The circles give sums starting at three. The squares give the proposed formula. An unchanged difference can survive every forward step.",
      hint:"Both expressions rise by the same next term. Checking the case n = 3 reveals whether the starting value was correct.",
      bridge:"1+2=3,\\quad S_3=3",
      report:"Index "+i+". Claim minus sum = "+(claim[i-3]-actual[i-3])+". "+(j?"Base fails.":"Base agrees."),
      panel:{kind:"plot",actual,claim,first:3,focus:i},
      table:valuesTable("Partial sums from three",["Index","Sum","Claim"],n.map((v,k)=>[String(v),String(actual[k]),String(claim[k])]))};
  }
  if(model==="fp1ProofCollect"){
    const factor=(i+1)*(i+2),bracket=i+(j?1:3),target=i+3;
    return {title:"Compare the brackets",formula:"\\sum_{r=1}^n r(r+1)=\\frac{n(n+1)(n+2)}3",
      caption:"k = "+i+" · common factor = "+factor+"/3",
      guide:"Take out (k + 1)(k + 2) divided by three. Compare the remaining bracket with the one needed for the next case.",
      hint:"The new term contains the whole product, so dividing by the common factor leaves three. The old sum supplies k.",
      bridge:"\\frac{(k+1)(k+2)}3\\,(k+3)",
      report:"Old bracket = "+i+". Addition = "+(j?1:3)+". New bracket = "+bracket+". Target = "+target+".",
      panel:{kind:"compare",left:["Bracket",String(bracket),i+" + "+(j?1:3)],right:["Required",String(target),"k + 3"],match:!j,verdict:j?"Denominator mismatch":"Common factors agree"},
      table:valuesTable("Multipliers of the common factor",["Part","Used","Required"],[["Old",String(i),String(i)],["New",j?"1":"3","3"],["Total",String(bracket),String(target)]])};
  }
  if(model==="fp1ProofFactorial"){
    const n=listFrom(1,7),actual=n.map(k=>factorial(k+2)-1),claim=n.map(k=>factorial(k+1)-1+(k+1)*factorial(k+1-j));
    return {title:"Raise both indices",formula:"\\sum_{r=1}^n r\\,r!=(n+1)!-1",
      caption:"k = "+i+" · new term "+(i+1)+" × "+(i+1-j)+"!",
      guide:"At each k the circle is the required sum through k + 1. The square is the result of the proposed step. Compare the exact totals in Check values.",
      hint:"The next term changes both the multiplier and the factorial. Use the common factorial before combining coefficients.",
      bridge:"(k+1)!+(k+1)(k+1)!=(k+2)!",
      report:"Step to "+(i+1)+". Updated = "+claim[i-1]+". Target = "+actual[i-1]+".",
      panel:{kind:"plot",actual,claim,first:1,focus:i},
      table:valuesTable("Update the sum through k",["k","Required","Updated"],n.map((v,k)=>[String(v),String(actual[k]),String(claim[k])]))};
  }
  const den=2*(i+2)*(i+3),lhs=i*(i+3)+2-j,rhs=(i+1)*(i+2);
  return {title:"Compare the numerators",formula:"\\sum_{r=1}^n\\frac1{(r+1)(r+2)}=\\frac{n}{2(n+2)}",
    caption:"k = "+i+" · denominator = "+den,
    guide:"Use the same denominator for the assumed sum, the next term and the new target. Only the numerators are compared in the boxes.",
    hint:"The new term has no factor two in its denominator, so its numerator doubles. The combined numerator then factors and a common factor cancels.",
    bridge:"k(k+3)+2=(k+1)(k+2)",
    report:"New numerator = "+lhs+". Required = "+rhs+". Common denominator = "+den+".",
    panel:{kind:"compare",left:["Combined",String(lhs),i*(i+3)+" + "+(2-j)],right:["Required",String(rhs),(i+1)+" × "+(i+2)],match:!j,verdict:j?"Missing one numerator unit":"Ready to cancel k + 2"},
    table:valuesTable("All terms over "+den,["Part","Used","Required"],[["Old",String(i*(i+3)),String(i*(i+3))],["New",String(2-j),"2"],["Total",String(lhs),String(rhs)]])};
}
function lab(key:FP1InductionSumsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>sumProofTrial(key,v).report};
}
export const fp1InductionSumsLabs:Record<FP1InductionSumsModel,Activity>={
  fp1ProofNewTerm:lab("fp1ProofNewTerm","Compare a term with the new total",[["index",1,8,1],["Use the previous term again",0,1,1],["View",0,2,1]],[
    "Read the old sum.","Apply the term rule to the next index.","Compare the updated sum with its target."
  ]),
  fp1ProofLower:lab("fp1ProofLower","Set a lower limit of three",[["upper limit",3,9,1],["Omit the lower-limit correction",0,1,1],["View",0,2,1]],[
    "Start the sum at three.","Trace the gap caused by an omitted correction.","Check the first allowed case directly."
  ]),
  fp1ProofCollect:lab("fp1ProofCollect","Factor a sum of products",[["index",1,8,1],["Miss the factor of three",0,1,1],["View",0,2,1]],[
    "Take out the common factors.","Restore the denominator in the new term.","Check the bracket needed for the next result."
  ]),
  fp1ProofFactorial:lab("fp1ProofFactorial","Identify the next factorial",[["index",1,7,1],["Keep the old factorial",0,1,1],["View",0,2,1]],[
    "Separate the new term.","Pull out the larger factorial.","Check when the first wrong step appears."
  ]),
  fp1ProofFractions:lab("fp1ProofFractions","Build a common denominator",[["index",1,8,1],["Forget to double the new numerator",0,1,1],["View",0,2,1]],[
    "Choose the next pair of factors.","Combine the numerators.","Compare the reduced result with the target."
  ])
};
export const isFP1InductionSumsModel=(key:string):key is FP1InductionSumsModel=>Object.hasOwn(fp1InductionSumsLabs,key);
