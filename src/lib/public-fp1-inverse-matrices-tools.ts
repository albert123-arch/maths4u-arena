import type {Activity} from "./public-activities";
import {block,board,cofactors,determinant,entry,identity,inverse,multiply,productBoard,transpose,type Matrix} from "./public-fp1-matrix";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1InverseMatricesModel="fp1InvTwo"|"fp1InvTranspose"|"fp1InvParameter"|"fp1InvEliminate"|"fp1InvCheck";
const K=[[1,2,0],[0,1,1],[1,0,2]];
const name=(p:number)=>"("+(Math.floor(p/3)+1)+", "+(p%3+1)+")";
const mismatch=(A:Matrix,B:Matrix)=>A.flat().filter((v,k)=>Math.abs(v-B.flat()[k])>1e-9).length;
function formula(A:Matrix){
  const d=determinant(A),H=transpose(cofactors(A)),P=inverse(A);
  return {panel:board(block("A",A),"→",block("Adjugate",H),P?block("Inverse",P):null,
    d?"Divide each entry by "+d:"Zero determinant"),
    report:"Determinant = "+d+". "+(P?"Inverse exists.":"Singular. No inverse."),
    table:valuesTable("First row of the inverse",["Column","Adjugate","Inverse"],H[0].map((v,c)=>[String(c+1),entry(v),P?entry(P[0][c]):"None"]))};
}
const base=[[1,2,1],[1,3,2],[0,1,2]];
const ops=[[1,0,1],[2,1,1],[1,2,1],[0,2,1],[0,1,2]];
const descriptions=["Start","R2 − R1","R3 − R2","R2 − R3","R1 − R3","R1 − 2R2"];
function reduce(A:Matrix,n:number,skip=false){
  const M=A.map(row=>row.slice());
  for(let k=skip?1:0;k<n;k++){
    const [r,c,v]=ops[k];
    M[r]=M[r].map((x,i)=>x-v*M[c][i]);
  }
  return M;
}
export function inverseTrial(model:FP1InverseMatricesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1InvTwo"){
    const A=[[i,2],[j?-1:1,1]];
    return {title:"Swap, change signs and scale",formula:"A=\\begin{pmatrix} k & 2 \\\\ "+(j?"-1":"1")+" & 1 \\end{pmatrix}",
      caption:"k = "+i+" · det A = "+determinant(A),
      guide:"Compare the original array with its adjugate. The diagonal entries trade places. The other entries change sign. Check the determinant before moving to the final array.",
      hint:"The adjugate exists even when the determinant vanishes. Dividing by zero is impossible, so the inverse then disappears.",
      bridge:"A^{-1}=\\frac{\\operatorname{adj} A}{\\det A},\\quad \\det A\\ne0",...formula(A)};
  }
  if(model==="fp1InvTranspose"){
    const A=j?transpose(K):K,C=cofactors(A),u=i-1,v=(u%3)*3+Math.floor(u/3),P=inverse(A)!;
    const c=C.flat()[u],p=P.flat()[v];
    return {title:"From cofactor to inverse",formula:j?"A=\\begin{pmatrix}1&0&1\\\\2&1&0\\\\0&1&2\\end{pmatrix}":"A=\\begin{pmatrix}1&2&0\\\\0&1&1\\\\1&0&2\\end{pmatrix}",
      guide:"Read the top left array across each row. A highlighted cofactor moves across the main diagonal in the adjugate. Follow its new position into the inverse.",
      caption:"C "+name(u)+" → inverse "+name(v),
      hint:"Transposing swaps the two indices. The determinant here is four. Check the bottom position against the cofactor with its indices in the opposite order.",
      bridge:"(A^{-1})_{ji}=C_{ij}/4",
      report:"Cofactor = "+c+". Inverse entry = "+entry(p)+".",
      panel:board(block("Cofactors",C,[u]),"→",block("Adjugate",transpose(C),[v]),block("Inverse",P,[v]),c+" ÷ 4 = "+entry(p)),
      table:valuesTable("Selected cofactor row",["Column","Cofactor","Scaled"],C[Math.floor(u/3)].map((n,k)=>[String(k+1),entry(n),entry(n/4)]))};
  }
  if(model==="fp1InvParameter"){
    const F=[[1,1,0],[0,i,1],[0,0,2]],A=j?[F[1],F[0],F[2]]:F;
    return {title:"When does the inverse exist?",formula:"\\det A="+(j?"-":"")+"2k",
      caption:"k = "+i+" · det A = "+determinant(A),
      guide:"Start from the upper triangular family with middle diagonal entry k. Switching the rows reverses the determinant sign. Compare the first two columns of the two inverses.",
      hint:"A swap is its own inverse. Swapping rows multiplies on the left, so the inverse changes by a column swap on the right. The excluded parameter stays the same.",
      bridge:"(SA)^{-1}=A^{-1}S,\\quad S^2=I",...formula(A)};
  }
  if(model==="fp1InvEliminate"){
    const L=reduce(base,i),R=reduce(identity(3),i,!!j),C=multiply(R,base),bad=mismatch(L,C);
    const row=i?ops[i-1][0]:0,hot=i?[3*row,3*row+1,3*row+2]:[];
    return {title:"One operation on both halves",formula:"[A\\mid I]\\longrightarrow [L\\mid R]",
      caption:"Step "+i+" · "+descriptions[i],
      guide:"The top arrays are the two halves after the step shown. Replace the first row named in each instruction by the difference shown. The lower array multiplies the current right half by the original A.",
      hint:"If both halves receive identical operations, the right half contains the matrix of those operations. Its product with A must equal the current left half. At the end the left half is I.",
      bridge:"L=RA\\quad\\Longrightarrow\\quad R=A^{-1}\\text{ when }L=I",
      report:(bad?"Check failed.":i===5?"Inverse verified.":"Halves agree.")+" Mismatched entries = "+bad+".",
      panel:board(block("Left L",L,hot),"│",block("Right R",R,hot),block("Test RA",C,[0,1,2,3,4,5,6,7,8].filter(k=>C.flat()[k]!==L.flat()[k])),bad?"RA differs from L":"RA equals L"),
      table:valuesTable("Track the first column",["Step","Left","Right"],descriptions.map((_,k)=>[String(k),reduce(base,k).map(r=>r[0]).join(", "),reduce(identity(3),k,!!j).map(r=>r[0]).join(", ")]))};
  }
  const N=inverse(K)!;
  if(j)N[1][2]*=-1;
  const P=multiply(K,N),bad=mismatch(P,identity(3));
  return {title:"Does the product equal I?",formula:"AB\\stackrel{?}{=}I",
    guide:"The proposed inverse B has a switchable sign in row two, column three. Inspect every entry of the product. A single correct diagonal entry cannot verify an inverse.",
    caption:"Entry "+name(i-1)+" · value "+entry(P.flat()[i-1]),
    hint:"Only column three of B changes. Only rows of A with a non-zero second entry will register that change in the product.",
    bridge:"(AB)_{ij}=\\sum_{k=1}^3 a_{ik}b_{kj}",
    report:(bad?"Incorrect inverse.":"Inverse verified.")+" Errors = "+bad+".",
    panel:productBoard(K,N,i-1,["A","Candidate B","AB"]),
    table:valuesTable("Last product column",["Row","Actual","Target"],P.map((r,k)=>[String(k+1),entry(r[2]),String(Number(k===2))]))};
}
function lab(key:FP1InverseMatricesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>inverseTrial(key,v).report};
}
export const fp1InverseMatricesLabs:Record<FP1InverseMatricesModel,Activity>={
  fp1InvTwo:lab("fp1InvTwo","Test the inverse formula",[["parameter",-3,4,1],["Reverse the lower left sign",0,1,1],["View",0,2,1]],[
    "Find the determinant.","Look for the missing inverse.","Check every sign when the determinant is negative."
  ]),
  fp1InvTranspose:lab("fp1InvTranspose","Track a cofactor",[["position",1,9,1],["Start with the transposed matrix",0,1,1],["View",0,2,1]],[
    "Follow the selected cofactor.","Read its new position in the adjugate.","Divide by the determinant."
  ]),
  fp1InvParameter:lab("fp1InvParameter","Invert a family",[["parameter",-3,3,1],["Interchange the first two rows",0,1,1],["View",0,2,1]],[
    "Make the middle pivot zero.","Check a negative pivot.","Swap the rows and compare the inverse columns."
  ]),
  fp1InvEliminate:lab("fp1InvEliminate","Reduce both halves",[["step",0,5,1],["Skip the first change on the right",0,1,1],["View",0,2,1]],[
    "Read the two halves at step zero.","Follow the highlighted row through each step.","Test a missed operation against the original matrix."
  ]),
  fp1InvCheck:lab("fp1InvCheck","Check all nine entries",[["entry",1,9,1],["Introduce a sign error",0,1,1],["View",0,2,1]],[
    "Check the first diagonal entry.","Change a sign in the proposed inverse.","Find every failed entry in the product."
  ])
};
export const isFP1InverseMatricesModel=(key:string):key is FP1InverseMatricesModel=>Object.hasOwn(fp1InverseMatricesLabs,key);
