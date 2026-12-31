import type {Activity} from "./public-activities";
import {entry,inverse,multiply,power,productBoard,type Matrix} from "./public-fp1-matrix";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2DiagonalPowersModel="fp2DiagonalPowersCollapse"|"fp2DiagonalPowersRule"|"fp2DiagonalPowersThird"|"fp2DiagonalPowersShift"|"fp2DiagonalPowersOrbit";

const Q=[[1,1],[0,1]],A=[[2,-3],[0,-1]];
const eigenPower=(roots:number[],n:number)=>roots.map((x,i)=>roots.map((_,j)=>i===j?x**n:0));
function compare(L:Matrix,R:Matrix,target:Matrix,labels:[string,string,string],c:number,title:string,formula:string,bridge:string,guide:string,hint:string):ProofTrial{
  const product=multiply(L,R),x=product[0][c];
  const ok=product.every((row,i)=>row.every((v,j)=>Math.abs(v-target[i][j])<1e-9));
  return {title,formula,bridge,guide,hint,panel:productBoard(L,R,c,labels),caption:"Column "+(c+1),
    report:"Top entry "+entry(x)+". "+(ok?"Both methods agree.":"Check the factors."),
    table:valuesTable("Compare column "+(c+1),["Row","Product","Direct"],
      product.map((row,i)=>[String(i+1),entry(row[c]),entry(target[i][c])]))};
}
export function diagonalPowerTrial(model:FP2DiagonalPowersModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const factors=(roots:number[],n:number,basis=Q)=>multiply(basis,eigenPower(roots,n));
  const qinv=inverse(Q)!;
  const names:[string,string,string]=["Q × power","Inverse Q","Result"];
  if(model==="fp2DiagonalPowersCollapse"){
    return compare(j?power(A,i-1):factors([2,-1],i),j?A:qinv,power(A,i),j?["Previous","A","Result"]:names,1,
      "One power, two methods","A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix},\\quad n="+i,
      "A^n=QD^nQ^{-1}=A^{n-1}A",
      "Use Q with columns (1, 0) and (1, 1), with scales 2 and −1. Compare the product using the diagonal power with a final multiplication by A.",
      "The intermediate inverse and basis factors cancel in pairs. Only the two outside factors survive.");
  }
  if(model==="fp2DiagonalPowersRule"){
    const a=j?-2:2;
    return compare(factors([a,-1],i),qinv,power([[a,-1-a],[0,-1]],i),names,1,
      "Subtract the first power from the second","D=\\operatorname{diag}("+a+",-1),\\quad n="+i,
      "(A^n)_{12}=(-1)^n-("+a+")^n",
      "Use Q with columns (1, 0) and (1, 1). Start at exponent zero. Predict the upper right entry before changing the sign of the first eigenvalue.",
      "The upper right entry subtracts the first diagonal power from the second. At zero both powers are one.");
  }
  if(model==="fp2DiagonalPowersThird"){
    const e=j?0:2,S=[[1,1,1],[0,1,1],[0,0,1]],T=[[1,-2,e+1],[0,-1,e+1],[0,0,e]];
    return compare(factors([1,-1,e],i,S),inverse(S)!,power(T,i),names,2,
      "Follow the third column","D=\\operatorname{diag}(1,-1,"+e+"),\\quad n="+i,
      "Q=\\begin{pmatrix}1&1&1\\\\0&1&1\\\\0&0&1\\end{pmatrix}",
      "Use the basis with columns (1, 0, 0), (1, 1, 0) and (1, 1, 1). Compare the last two powers. What happens if one eigenvalue vanishes?",
      "The last column of the inverse is (0, −1, 1). Its product with the first row takes a difference. A zero eigenvalue prevents inversion but permits positive powers.");
  }
  if(model==="fp2DiagonalPowersShift"){
    const B=[[1,-3],[0,-2]],n=j?-i:i;
    return compare(factors([1,-2],n),qinv,power(j?inverse(B)!:B,i),names,1,
      "Translate the diagonal first","A-I=\\begin{pmatrix}1&-3\\\\0&-2\\end{pmatrix},\\quad n="+n,
      "(A-I)^n=Q(D-I)^nQ^{-1}",
      "The original eigenvalues are 2 and −1. Predict the shifted pair, then compare positive and negative powers with the same magnitude.",
      "Subtract one from each eigenvalue first. Neither becomes zero, so the new matrix has an inverse.");
  }
  const initial=[[j?1:3],[1]],M=multiply(factors([2,-1],i),qinv);
  const direct=Array.from({length:i}).reduce<Matrix>(v=>multiply(A,v),initial);
  return compare(M,initial,direct,["Power","Start","State"],0,
    "Repeated updates","A=\\begin{pmatrix}2&-3\\\\0&-1\\end{pmatrix},\\quad n="+i,
    "\\mathbf x_n=A^n\\mathbf x_0",
    "Track the first coordinate from step zero. Compare a mixed start with the eigenvector (1, 1). Does the growing term survive?",
    "Write the input as a combination of (1, 0) and (1, 1). Only the first direction grows. The second alternates in sign.");
}
function lab(key:FP2DiagonalPowersModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>diagonalPowerTrial(key,v).report};
}
export const fp2DiagonalPowersLabs:Record<FP2DiagonalPowersModel,Activity>={
  fp2DiagonalPowersCollapse:lab("fp2DiagonalPowersCollapse","Compare two calculations",[["power",1,5,1],["Multiply by A instead",0,1,1],["View",0,2,1]],[
    "Select a positive power.","Compare the two factorisations.","Check corresponding entries."
  ]),
  fp2DiagonalPowersRule:lab("fp2DiagonalPowersRule","Watch the two scales",[["exponent",0,6,1],["Change the sign of 2",0,1,1],["View",0,2,1]],[
    "Start at zero.","Follow the top right entry.","Change one sign and test parity."
  ]),
  fp2DiagonalPowersThird:lab("fp2DiagonalPowersThird","Use three eigenvalues",[["power",1,5,1],["Replace 2 by zero",0,1,1],["View",0,2,1]],[
    "Track the final column.","Make one eigenvalue zero.","Check when the matrix is singular."
  ]),
  fp2DiagonalPowersShift:lab("fp2DiagonalPowersShift","Shift before taking powers",[["power",1,3,1],["Take inverse powers",0,1,1],["View",0,2,1]],[
    "Subtract the identity.","Choose the exponent.","Undo the same number of steps."
  ]),
  fp2DiagonalPowersOrbit:lab("fp2DiagonalPowersOrbit","Evolve an initial vector",[["step",0,6,1],["Start on the second eigenvector",0,1,1],["View",0,2,1]],[
    "Predict the second coordinate.","Compare the two starts.","Check the recurrence."
  ])
};
export const isFP2DiagonalPowersModel=(key:string):key is FP2DiagonalPowersModel=>Object.hasOwn(fp2DiagonalPowersLabs,key);
