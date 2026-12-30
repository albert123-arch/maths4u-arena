import type {Activity} from "./public-activities";
import {block,board,cofactors,determinant,omit,transpose,type Matrix} from "./public-fp1-matrix";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1DeterminantsModel="fp1DetCross"|"fp1DetDelete"|"fp1DetExpand"|"fp1DetRows"|"fp1DetFamily";
const status=(d:number)=>d===0?"Singular":"Non-singular";
function diagonal(A:Matrix){
  const u=A[0][0]*A[1][1],v=A[0][1]*A[1][0];
  return board(block("Main diagonal",A,[0,3]),"−",block("Other diagonal",A,[1,2]),block("Signed terms",[[u,-v]]),
    u+" − ("+v+") = "+(u-v));
}
function sample(make:(k:number)=>Matrix){
  return valuesTable("Test both signs",["k","det A","Type"],[-2,-1,0,1,2].map(k=>{
    const d=determinant(make(k));
    return [String(k),String(d),status(d)];
  }));
}
export function determinantTrial(model:FP1DeterminantsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1DetCross"){
    const make=(k:number)=>[[k,3],[j?-2:2,3]],A=make(i),d=determinant(A);
    return {title:"One matrix, two products",formula:"A=\\begin{pmatrix}k&3\\\\ "+(j?"-2":"2")+"&3\\end{pmatrix}",
      guide:"Two copies of A show which entries to multiply. Subtract the orange product from the green one. The two signed terms below add to the determinant.",
      caption:"k = "+i+" · det A = "+d,hint:"The determinant is a single number. The matrix is singular exactly when the two diagonal products agree.",
      bridge:"\\det A=3k"+(j?"+":"-")+"6",report:status(d)+". Determinant = "+d+".",
      panel:diagonal(A),table:sample(make)};
  }
  if(model==="fp1DetDelete"){
    const M=[[2,0,-1],[3,1,4],[0,5,2]],A=j?transpose(M):M;
    const r=Math.floor((i-1)/3),c=(i-1)%3,small=omit(A,r,c),m=determinant(small),C=cofactors(A),neg=(r+c)%2;
    const out=Array.from({length:9},(_,n)=>n).filter(n=>Math.floor(n/3)===r||n%3===c);
    return {title:"Omit, then attach the sign",formula:"C_{ij}=(-1)^{i+j}M_{ij}",
      guide:"Count entries across each row. Remove the highlighted cross in A. The smaller array remains. Its determinant is the minor. The lower array contains every signed cofactor.",
      caption:"Row "+(r+1)+" · column "+(c+1),
      hint:"The checkerboard starts with a plus at the top left. Moving one place horizontally or vertically reverses the sign. Transposing swaps rows and columns.",
      bridge:"C_{"+(r+1)+(c+1)+"}="+(neg?"-":"")+"("+m+")",
      report:"Minor = "+m+". Cofactor = "+C[r][c]+".",
      panel:board(block("A",A,out),"→",block("Remaining",small),block("Cofactors",C,[i-1]),"Sign "+(neg?"negative":"positive")+" · cofactor "+C[r][c]),
      table:valuesTable("Cofactors in row "+(r+1),["Column","Minor","Cofactor"],C[r].map((v,k)=>[String(k+1),String(determinant(omit(A,r,k))),String(v)]))};
  }
  if(model==="fp1DetExpand"){
    const A=[[0,3,0],[1,-2,4],[3,0,-1]],C=cofactors(A),idx=A.map((_,n)=>j?3*n+i-1:3*(i-1)+n);
    const entries=idx.map(k=>A.flat()[k]),factors=idx.map(k=>C.flat()[k]),terms=entries.map((v,k)=>v*factors[k]);
    const d=terms.reduce((s,v)=>s+v,0),count=terms.filter(v=>v!==0).length;
    return {title:"Same value, different work",formula:"\\det A=\\sum_{k=1}^3 a_{"+(j?"k"+i:i+"k")+"}C_{"+(j?"k"+i:i+"k")+"}",
      guide:"Pair the entries of the highlighted "+(j?"column":"row")+" with their own cofactors. The bottom row lists the three contributions. Add them.",
      caption:(j?"Column ":"Row ")+i+" · total "+d,
      hint:"Zeros allow you to skip minor calculations. The cofactor already contains its position sign, so use each entry exactly as written.",
      bridge:"\\det A="+terms.map(v=>"("+v+")").join("+"),
      report:"Determinant = "+d+". Non-zero terms = "+count+".",
      panel:board(block("A",A,idx),"·",block("Cofactors",C,idx),block("Contributions",[terms]),"Sum = "+d),
      table:valuesTable("Signed contributions",[j?"Row":"Column","Cofactor","Term"],terms.map((v,k)=>[String(k+1),String(factors[k]),String(v)]))};
  }
  if(model==="fp1DetRows"){
    const A=[[1,2,-1],[0,3,2],[0,0,-2]],B=A.map((row,r)=>row.map((v,k)=>r===1?v+i*A[0][k]:v));
    const P=j?[B[1],B[0],B[2]]:B,d=determinant(P);
    return {title:"Which operation changes the sign?",formula:"R_2\\leftarrow R_2+kR_1",
      guide:"Read the arrays in order. Apply the row addition, then decide whether to swap the first two rows. Follow the highlighted row through the operation.",
      caption:"Multiplier k = "+i,
      hint:"Adding a multiple of a different row does not change a determinant. One interchange reverses its sign. The starting triangular matrix has determinant −6.",
      bridge:j?"\\det C=-\\det B":"\\det C=\\det B",
      report:"After addition = "+determinant(B)+". Final determinant = "+d+".",
      panel:board(block("Start A",A,[3,4,5]),"→",block("After addition B",B,[3,4,5]),
        block(j?"After swap C":"Keep B as C",P,j?[0,1,2]:[3,4,5]),"det C = "+d),
      table:valuesTable("Track each stage",["Step","Entry 1,1","Det"],[A,B,P].map((M,k)=>["ABC"[k],String(M[0][0]),String(determinant(M))]))};
  }
  const make=(k:number)=>[[k-j,2],[j?-2:2,k-j]],A=make(i),d=determinant(A);
  return {title:"Zeros or a positive minimum?",formula:j?"A=\\begin{pmatrix}k-1&2\\\\-2&k-1\\end{pmatrix}":"A=\\begin{pmatrix}k&2\\\\2&k\\end{pmatrix}",
    guide:"The arrays are two views of A. Read the diagonal products separately, then add the signed terms. Change the family and look for the smallest determinant.",
    caption:"k = "+i+" · det A = "+d,
    hint:"A finite list of trials cannot prove a statement for every real k. Factor the difference of squares or use a square plus a positive constant.",
    bridge:j?"\\det A=(k-1)^2+4":"\\det A=(k-2)(k+2)",
    report:status(d)+". Determinant = "+d+". "+(j?"Minimum 4.":"Zeros at −2 and 2."),
    panel:diagonal(A),table:sample(make)};
}
function lab(key:FP1DeterminantsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>determinantTrial(key,v).report};
}
export const fp1DeterminantsLabs:Record<FP1DeterminantsModel,Activity>={
  fp1DetCross:lab("fp1DetCross","Compare the two diagonals",[["parameter",-3,4,1],["Change the lower left sign",0,1,1],["View",0,2,1]],[
    "Calculate each highlighted product.","Subtract in order.","Find the setting that removes the inverse."
  ]),
  fp1DetDelete:lab("fp1DetDelete","Recover a cofactor",[["position",1,9,1],["Transpose the matrix",0,1,1],["View",0,2,1]],[
    "Choose a position in reading order.","Omit the highlighted row and column.","Check the sign before using the minor."
  ]),
  fp1DetExpand:lab("fp1DetExpand","Choose an expansion",[["index",1,3,1],["Expand by column",0,1,1],["View",0,2,1]],[
    "Pick a row or column.","Compare the three signed terms.","Find the calculation with the fewest non-zero terms."
  ]),
  fp1DetRows:lab("fp1DetRows","Transform one row",[["multiplier",-3,3,1],["Swap rows one and two afterwards",0,1,1],["View",0,2,1]],[
    "Add a multiple of row one.","Track the new determinant.","Swap the two rows and check the sign."
  ]),
  fp1DetFamily:lab("fp1DetFamily","Find the singular settings",[["parameter",-4,4,1],["Use a positive quadratic",0,1,1],["View",0,2,1]],[
    "Check both signs of the parameter.","Find any singular settings.","Prove what happens beyond the slider."
  ])
};
export const isFP1DeterminantsModel=(key:string):key is FP1DeterminantsModel=>Object.hasOwn(fp1DeterminantsLabs,key);
