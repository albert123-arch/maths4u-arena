import type {Activity} from "./public-activities";
import {block,board,combine,multiply,power,productBoard,scale,shape,type Matrix} from "./public-fp1-matrix";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1MatrixOperationsModel="fp1MatrixOrders"|"fp1MatrixEntries"|"fp1MatrixMultiply"|"fp1MatrixOrderSwap"|"fp1MatrixPower";
const A=[[2,0,-1],[-3,1,2]],B=[[1,3],[-2,4],[2,-1]];
function dot(P:Matrix,Q:Matrix,index:number,names:[string,string,string]){
  const w=Q[0].length,r=Math.floor(index/w),c=index%w,vals=P[r].map((a,k)=>a*Q[k][c]);
  const position="("+(r+1)+", "+(c+1)+")";
  return {panel:productBoard(P,Q,index,names),
    report:names[2]+" "+position+" = "+vals.reduce((a,b)=>a+b,0)+". Products "+vals.join(", ")+".",
    caption:"Entry "+position+" · "+vals.length+" products",
    table:valuesTable("Row times column",["Pair","Factors","Product"],vals.map((v,i)=>[String(i+1),P[r][i]+" × "+Q[i][c],String(v)]))};
}
export function matrixOperationTrial(model:FP1MatrixOperationsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1MatrixOrders"){
    const M=B.slice(0,i).map(row=>row.slice(0,2-j)),P=i===3?multiply(A,M):null;
    return {title:"Do the inner sizes agree?",formula:"(2\\times3)("+i+"\\times"+(2-j)+")",
      guide:"A has three columns. Add rows to B until every entry in a row of A has a partner in a column of B. Switch to a column vector and check again.",
      caption:"Inner dimensions 3 and "+i,hint:"The product exists precisely when the number of columns of A equals the number of rows of B. Its rows come from A and its columns from B.",
      bridge:"(m\\times n)(n\\times p)\\longrightarrow m\\times p",
      report:P?"Product defined. Order "+shape(P)+".":"No product. Need "+(3-i)+" more "+(i===2?"row.":"rows."),
      panel:board(block("A",A,[0,1,2]),"×",block("B",M,M.map((_,n)=>n*(2-j))),P?block("AB",P,[0]):null,
        P?"Three pairs per entry":"Three columns but "+i+(i===1?" row":" rows")),
      table:valuesTable("Try each row count",["Rows in B","Pairs","AB"],[1,2,3].map(n=>[String(n),"3 and "+n,n<3?"No product":"2 × "+(2-j)]))};
  }
  if(model==="fp1MatrixEntries"){
    const C=[[1,-2,4],[3,0,-1]],D=scale(2,A),E=combine(D,C,j?-1:1),r=Math.floor((i-1)/3),c=(i-1)%3;
    const sign=j?"−":"+",label="2A "+sign+" B";
    return {title:"Read across the two arrays",formula:"2A"+(j?"-":"+")+"B",
      guide:"The two arrays have equal order. Count slots from the top left, reading across each row. The same slot is marked in all three arrays.",
      caption:"Row "+(r+1)+" · column "+(c+1),hint:"The first array already shows twice A. Use the indicated operation on the two marked values.",
      bridge:"(2A"+(j?"-":"+")+"B)_{ij}=2a_{ij}"+(j?"-":"+")+"b_{ij}",
      report:"Entry "+i+" = "+E[r][c]+". First contribution = "+D[r][c]+".",
      panel:board(block("2A",D,[i-1]),sign,block("B",C,[i-1]),block(label,E,[i-1]),D[r][c]+" "+sign+" ("+C[r][c]+") = "+E[r][c]),
      table:valuesTable("Selected row",["Column","2A","Result"],E[r].map((v,k)=>[String(k+1),String(D[r][k]),String(v)]))};
  }
  if(model==="fp1MatrixMultiply"){
    const M=B.map((row,k)=>row.map(v=>j&&k===1?-v:v));
    return {title:"One entry at a time",formula:"C=AB,\\quad C\\text{ is }2\\times2",
      guide:"The green row in A meets the orange column of B. Follow each of the three products in order. The selected output is highlighted below.",
      hint:"Negating row two of B changes the second product only. Check for a zero multiplier before predicting a change in the total.",
      bridge:"c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+a_{i3}b_{3j}",
      ...dot(A,M,i-1,["A","B","C"])};
  }
  if(model==="fp1MatrixOrderSwap"){
    const X=[[1,2],[0,1]],Y=[[1,0],[-1,1]];
    return {title:"Does order change the entry?",formula:j?"BA":"AB",
      guide:"Compare the same output position before and after reversing the factors. Check all four entries before deciding whether the two products are equal.",
      hint:"Some corresponding entries can agree while the whole products differ. One unequal entry is enough to disprove equality.",
      bridge:"(AB)_{ij}=\\sum_{k=1}^2 a_{ik}b_{kj}",
      ...(j?dot(Y,X,i-1,["B","A","BA"]):dot(X,Y,i-1,["A","B","AB"]))};
  }
  const M=j?[[0,-1],[1,-1]]:[[0,-1],[1,0]],P=power(M,i-1),d=j?3:4;
  return {title:"Count powers until I returns",formula:"M^{"+i+"}=M^{"+(i-1)+"}M",
    guide:"The left array is the previous power and the right one is M. The output highlights the first entry. Inspect both columns to check for the identity.",
    caption:"Power "+i+" · remainder "+i%d,
    hint:"Begin with the identity at exponent zero. Once a positive power is the identity, remove complete cycles from any larger exponent.",
    bridge:"M^{"+d+"}=I,\\quad M^{"+i+"}=M^{"+i%d+"}",
    report:(i%d===0?"Identity.":"Non-identity.")+" Period "+d+". Remainder "+i%d+".",
    panel:productBoard(P,M,0,["Power "+(i-1),"M","Power "+i]),
    table:valuesTable("Cycle from the identity",["Power","Column 1","Column 2"],Array.from({length:d+1},(_,n)=>{
      const C=power(M,n);return [String(n),C.map(row=>row[0]).join(", "),C.map(row=>row[1]).join(", ")];
    }))};
}
function lab(key:FP1MatrixOperationsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>matrixOperationTrial(key,v).report};
}
export const fp1MatrixOperationsLabs:Record<FP1MatrixOperationsModel,Activity>={
  fp1MatrixOrders:lab("fp1MatrixOrders","Choose compatible orders",[["rows",1,3,1],["Use a column vector",0,1,1],["View",0,2,1]],[
    "Check the number of columns of A.","Adjust the row count of B.","Predict the shape of the product."
  ]),
  fp1MatrixEntries:lab("fp1MatrixEntries","Combine matching entries",[["entry",1,6,1],["Subtract the second array",0,1,1],["View",0,2,1]],[
    "Follow the highlighted entry.","Double its value in A.","Check the sign of the contribution from B."
  ]),
  fp1MatrixMultiply:lab("fp1MatrixMultiply","Build a rectangular product",[["entry",1,4,1],["Negate the middle row of B",0,1,1],["View",0,2,1]],[
    "Locate the output slot.","Multiply the matching pairs.","Change one row and predict which terms change."
  ]),
  fp1MatrixOrderSwap:lab("fp1MatrixOrderSwap","Compare two products",[["entry",1,4,1],["Reverse the product",0,1,1],["View",0,2,1]],[
    "Start at the top left.","Check the matching entry when the order changes.","Repeat for the diagonal."
  ]),
  fp1MatrixPower:lab("fp1MatrixPower","Find a repeating power",[["exponent",1,12,1],["Use a period-three matrix",0,1,1],["View",0,2,1]],[
    "Follow the first column.","Look for the identity.","Find a smaller equivalent power."
  ])
};
export const isFP1MatrixOperationsModel=(key:string):key is FP1MatrixOperationsModel=>Object.hasOwn(fp1MatrixOperationsLabs,key);
