import type {Activity} from "./public-activities";
import {combine,entry,identity,multiply,power,productBoard,scale,type Matrix} from "./public-fp1-matrix";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2CayleyHamiltonModel="fp2CayleyHamiltonIdentity"|"fp2CayleyHamiltonReduce"|"fp2CayleyHamiltonReciprocal"|"fp2CayleyHamiltonCubic"|"fp2CayleyHamiltonLast";
const A=[[1,2],[1,0]],C=[[0,1,0],[0,0,1],[-2,1,2]];
const square=power(C,2);
function inspect(L:Matrix,R:Matrix,target:Matrix,cell:number,names:[string,string,string],title:string,formula:string,bridge:string,guide:string,hint:string):ProofTrial{
  const product=multiply(L,R),m=product.length,r=Math.floor(cell/m),c=cell%m;
  const ok=product.every((row,i)=>row.every((v,j)=>v===target[i][j]));
  return {title,formula,bridge,guide,hint,panel:productBoard(L,R,cell,names),
    caption:"Row "+(r+1)+", column "+(c+1),
    report:"Entry "+(cell+1)+" gives "+entry(product[r][c])+". "+(ok?"Every entry agrees.":"Mismatch in the matrix."),
    table:valuesTable("Compare row "+(r+1),["Column","Product","Target"],
      product[r].map((v,k)=>[String(k+1),entry(v),entry(target[r][k])]))};
}
export function cayleyTrial(model:FP2CayleyHamiltonModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2CayleyHamiltonIdentity"){
    const term=j?[[2,2],[2,2]]:scale(2,identity(2));
    return inspect(A,A,combine(A,term),i-1,["A","A","Square"],"Which entries receive 2?",
      "p(t)=t^2-t-2","A^2=A+2I",
      "Compare the square with A plus the proposed constant. Test an off-diagonal entry as well as a diagonal one.",
      "The constant in the polynomial multiplies I. A diagonal entry alone cannot distinguish the two proposals.");
  }
  if(model==="fp2CayleyHamiltonReduce"){
    const k=j?1:2,M=[[1,k],[1,0]];
    let a=1,b=0;
    for(let r=2;r<=i;r++)[a,b]=[a+b,k*a];
    return inspect(power(M,i-1),M,combine(scale(a,M),scale(b,identity(2))),1,["Previous","M","Power"],
      "Two coefficients suffice","M^2=M+"+(j?"":"2")+"I,\\quad n="+i,
      "M^{"+i+"}="+a+"M+"+b+"I",
      "Multiply the previous power by M. Predict the top right entry using aM + bI. Change the upper right entry of M and compare again.",
      "If the square equals M + kI, the new coefficients are a + b and ka. Start with 1 and 0 for the first power.");
  }
  if(model==="fp2CayleyHamiltonReciprocal"){
    const H=combine(A,identity(2),-1);
    return inspect(A,scale(j?1:0.5,H),identity(2),i-1,["A","Candidate","Product"],"Restore the missing factor",
      j?"X=A-I":"X=\\tfrac12(A-I)","A(A-I)=2I",
      "Test AX against I. Drop the divisor and compare a zero entry with a diagonal entry. Can one entry certify the inverse?",
      "With no division the product is twice the identity. Both off-diagonal entries still vanish.");
  }
  if(model==="fp2CayleyHamiltonCubic"){
    let a=1,b=0,c=0;
    for(let r=3;r<=i;r++){
      const prev=[a,b,c];
      [a,b,c]=[2*a+b,a+c,-2*a];
      if(j&&r===i){a-=prev[0];b-=prev[1];c-=prev[2]}
    }
    const target=combine(combine(scale(a,square),scale(b,C)),scale(c,identity(3)));
    const term=(n:number)=>n<0?String(n):"+"+n;
    return inspect(power(C,i-1),j?combine(C,identity(3),-1):C,target,2,["Previous",j?"C minus I":"C","Product"],
      "Three coefficients suffice","C^{"+i+"}"+(j?"-C^{"+(i-1)+"}":"")+"="+a+"C^2"+term(b)+"C"+term(c)+"I",
      "C^3=2C^2+C-2I",
      "Compare the top right entry of the direct product and the reduced expression. Subtract the previous power by replacing the right factor with C minus I.",
      "For the next power the coefficients of the square, first power and identity become 2a + b, a + c and −2a. Subtract the old triple only at the last step if requested.");
  }
  const X=scale(0.5,combine(combine(scale(2,C),identity(3)),square,-1));
  return inspect(j?X:C,j?C:X,identity(3),i-1,j?["Candidate","C","Product"]:["C","Candidate","Product"],
    "Check the inverse on both sides","X=\\tfrac12(2C+I-C^2)","C^3-2C^2-C+2I=O",
    "Inspect each entry of the product. Compare CX and XC with the identity, including all three diagonal positions.",
    "The cubic identity gives C(2C + I − C²) = 2I. Division by 2 gives the candidate X.");
}
function lab(key:FP2CayleyHamiltonModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>cayleyTrial(key,v).report};
}
export const fp2CayleyHamiltonLabs:Record<FP2CayleyHamiltonModel,Activity>={
  fp2CayleyHamiltonIdentity:lab("fp2CayleyHamiltonIdentity","Locate the constant term",[["entry",1,4,1],["Add 2 to every entry",0,1,1],["View",0,2,1]],[
    "Check a diagonal position.","Move to the other column.","Compare the two proposed constants."
  ]),
  fp2CayleyHamiltonReduce:lab("fp2CayleyHamiltonReduce","Reduce a high power",[["exponent",2,7,1],["Use the Fibonacci matrix",0,1,1],["View",0,2,1]],[
    "Find the trace and determinant.","Increase the exponent.","Check the new coefficients against the power."
  ]),
  fp2CayleyHamiltonReciprocal:lab("fp2CayleyHamiltonReciprocal","Recover an inverse",[["entry",1,4,1],["Omit the divisor",0,1,1],["View",0,2,1]],[
    "Isolate a multiple of I.","Multiply back by the candidate.","Use diagonal and off-diagonal tests."
  ]),
  fp2CayleyHamiltonCubic:lab("fp2CayleyHamiltonCubic","Reduce a cubic relation",[["exponent",3,6,1],["Subtract the previous power",0,1,1],["View",0,2,1]],[
    "Write the cubic identity.","Reduce the power in three terms.","Compare the difference with direct multiplication."
  ]),
  fp2CayleyHamiltonLast:lab("fp2CayleyHamiltonLast","Check a cubic inverse",[["entry",1,9,1],["Multiply in reverse order",0,1,1],["View",0,2,1]],[
    "Isolate the constant.","Build the inverse from lower powers.","Check both orders."
  ])
};
export const isFP2CayleyHamiltonModel=(key:string):key is FP2CayleyHamiltonModel=>Object.hasOwn(fp2CayleyHamiltonLabs,key);
