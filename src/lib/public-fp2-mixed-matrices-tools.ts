import type {Activity} from "./public-activities";
import {combine,entry,identity,multiply,power,productBoard,scale,type Matrix} from "./public-fp1-matrix";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2MatrixProblemsModel="fp2MatrixProblemsTotals"|"fp2MatrixProblemsPair"|"fp2MatrixProblemsPower"|"fp2MatrixProblemsIdentity"|"fp2MatrixProblemsParameter";

const T=[[2,1,0],[1,2,0],[0,0,-1]];
function probe(L:Matrix,R:Matrix,target:Matrix,cell:number,names:[string,string,string],title:string,formula:string,bridge:string,guide:string,hint:string,conclusion:string):ProofTrial{
  const actual=multiply(L,R),cols=actual[0].length,c=cell%cols;
  const fail=actual.findIndex((row,i)=>row.some((v,k)=>Math.abs(v-target[i][k])>1e-9));
  return {title,formula,bridge,guide,hint,panel:productBoard(L,R,cell,names),caption:"Check column "+(c+1),
    report:(fail<0?"All rows agree.":"First mismatch in row "+(fail+1)+".")+" "+conclusion,
    table:valuesTable("Column "+(c+1),["Row","Product","Target"],
      actual.map((row,i)=>[String(i+1),entry(row[c]),entry(target[i][c])]))};
}
export function matrixProblem(model:FP2MatrixProblemsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2MatrixProblemsTotals"){
    return probe([[1,1,0],[0,1,1],[1,2,1]],[[5-i],[i],[4-i]],[[5],[4],[9+j]],2,["Rows","Trial","Totals"],
      "A dependent row","x+y=5,\\quad y+z=4","x+2y+z="+(9+j),
      "Choose y and compare the last total with "+(9+j)+". Can changing y alter that total?",
      "The last row is the sum of the other two. This relation must hold for the totals as well.",
      j?"No solution.":"One free parameter.");
  }
  if(model==="fp2MatrixProblemsPair"){
    const vectors=[[[0],[0],[1]],[[1],[-1],[0]],[[1],[1],[0]]],v=vectors[(i-1+j)%3],k=[-1,1,3][i-1];
    return probe(T,v,scale(k,v),i===1?2:0,["T","Vector","Image"],
      "Keep the pair together","\\lambda="+k,"T\\mathbf v=\\lambda\\mathbf v",
      "Predict the scale on the selected column. Move the vector without changing the claimed eigenvalue. Check every row.",
      "The last axis is separate. The other two vectors have either opposite or equal top entries.",
      j?"Wrong pairing.":"Pair verified.");
  }
  if(model==="fp2MatrixProblemsPower"){
    const sign=j?-1:1,a=3**i,c=(-1)**i;
    return probe(power(T,i),[[1+sign],[1-sign],[1]],[[a+sign],[a-sign],[c]],0,["Power","Input","Image"],
      "Combine three directions","n="+i+",\\quad s="+sign,"T^n(1+s,1-s,1)^T",
      "T sends (x, y, z) to (2x + y, x + 2y, −z). Predict the sum and difference of the first two entries after n steps. Switch the sign of s.",
      "The direction (1, 1, 0) grows by 3 each time. The direction (1, −1, 0) is fixed and the last coordinate alternates.",
      "Sum "+(2*a)+", difference "+(2*sign)+".");
  }
  if(model==="fp2MatrixProblemsIdentity"){
    const I=identity(3),X=scale(1/3,combine(combine(scale(3,T),power(T,2),-1),scale(1-j,I)));
    return probe(T,X,I,i-1,["T","Candidate","Product"],
      "Verify a polynomial inverse",j?"X=(3T-T^2)/3":"X=(3T+I-T^2)/3","T^3-3T^2-T+3I=O",
      "Compare the product with I, then remove the identity from the numerator. Test more than one position.",
      "The cubic identity gives T(3T + I − T²) = 3I. Omitting I from the numerator subtracts T divided by 3 from the product.",
      j?"Candidate fails.":"Inverse verified.");
  }
  const M=[[2-i,1],[1,2-i]],v=[[1],[j?-1:1]],k=(j?1:3)-i;
  const trial=k?scale(1/k,v):[[0],[0]];
  return probe(M,trial,v,0,["Shifted","Trial","Image"],
    "Solve after a shift","(B-"+i+"I)\\mathbf x=\\mathbf b","B=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}",
    "The target b is (1, "+(j?"−1":"1")+"). At a zero scale the trial is zero. Inspect the two rows to decide whether any solution exists.",
    "At shift 1 both left sides are equal. At shift 3 they are opposites. For other shifts the two rows are independent.",
    k===0?"Inconsistent totals.":i===1||i===3?"Infinitely many solutions.":"Unique solution.");
}
function lab(key:FP2MatrixProblemsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>matrixProblem(key,v).report};
}
export const fp2MatrixProblemsLabs:Record<FP2MatrixProblemsModel,Activity>={
  fp2MatrixProblemsTotals:lab("fp2MatrixProblemsTotals","Predict a third total",[["free value",0,5,1],["Raise the final total",0,1,1],["View",0,2,1]],[
    "Change the free entry.","Compare three totals.","Decide whether row three can hold."
  ]),
  fp2MatrixProblemsPair:lab("fp2MatrixProblemsPair","Check three claims",[["pair number",1,3,1],["Cycle the vector only",0,1,1],["View",0,2,1]],[
    "Select an eigenpair.","Change just the vector.","Find an entry that disproves the claim."
  ]),
  fp2MatrixProblemsPower:lab("fp2MatrixProblemsPower","Choose a fast route",[["exponent",1,4,1],["Use the opposite sign",0,1,1],["View",0,2,1]],[
    "Split the input into eigenvectors.","Reverse one coefficient.","Test a prediction by multiplication."
  ]),
  fp2MatrixProblemsIdentity:lab("fp2MatrixProblemsIdentity","Isolate the inverse",[["entry",1,9,1],["Omit the identity term",0,1,1],["View",0,2,1]],[
    "Choose a diagonal or off-diagonal test.","Change one term.","Identify a failure in the product."
  ]),
  fp2MatrixProblemsParameter:lab("fp2MatrixProblemsParameter","Test the exceptional values",[["shift",0,4,1],["Use opposite totals",0,1,1],["View",0,2,1]],[
    "Choose equal or opposite totals.","Change the diagonal shift.","Check a solution or test the missing direction."
  ])
};
export const isFP2MatrixProblemsModel=(key:string):key is FP2MatrixProblemsModel=>Object.hasOwn(fp2MatrixProblemsLabs,key);
