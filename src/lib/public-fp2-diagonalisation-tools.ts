import type {Activity} from "./public-activities";
import {determinant,entry,inverse,multiply,productBoard,type Matrix} from "./public-fp1-matrix";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2DiagonalisationModel="fp2DiagonalisationColumns"|"fp2DiagonalisationOrder"|"fp2DiagonalisationScale"|"fp2DiagonalisationRebuild"|"fp2DiagonalisationThree";

const base=[[4,-2],[1,1]],basis=[[1,2],[1,1]];
function diagonal(numbers:number[]){return numbers.map((v,i)=>numbers.map((_,j)=>i===j?v:0))}
function match(A:Matrix,Q:Matrix,values:number[],column:number,right:boolean,title:string,guide:string,hint:string):ProofTrial{
  const D=diagonal(values),leftProduct=multiply(A,Q),rightProduct=multiply(Q,D);
  const det=determinant(Q),c=column-1;
  const valid=leftProduct.every((r,i)=>r[c]===rightProduct[i][c]);
  const panel=right?productBoard(Q,D,c,["Q","D","QD"]):productBoard(A,Q,c,["A","Q","AQ"]);
  return {title,guide,hint,panel,formula:"D=\\operatorname{diag}("+values.join(",")+")",
    bridge:"AQ=QD\\;\\Longrightarrow\\; A=QDQ^{-1}\\quad (\\det Q\\ne0)",
    caption:"Column "+column+" of "+(right?"QD":"AQ"),
    report:"Column "+column+(valid?" matches.":" differs.")+" det Q = "+det+"."+(det?"":" No inverse."),
    table:valuesTable("Selected column",["Row","AQ","QD"],leftProduct.map((r,i)=>[String(i+1),entry(r[c]),entry(rightProduct[i][c])]))};
}
export function diagonalTrial(model:FP2DiagonalisationModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2DiagonalisationColumns"){
    return match(base,basis,[2,3],i,!!j,"The same column twice",
      "Start with AQ. Read the selected column and predict it again by scaling a column of Q. Switch to QD to test the prediction.",
      "A sends the first column to twice itself and the second to three times itself.");
  }
  if(model==="fp2DiagonalisationOrder"){
    return match(base,[[2,1],[1,1]],j?[3,2]:[2,3],i,false,"Exchange the columns",
      "The columns now have the opposite order. Compare AQ with QD. Change the order of the two diagonal entries and test again.",
      "The vector with first component 2 now comes first. It needs the scale 3.");
  }
  if(model==="fp2DiagonalisationScale"){
    return match(base,[[1,(j?1:2)*i],[1,i]],[2,3],2,false,"Can Q be inverted?",
      "Vary the second column multiplier, including zero. Then make the second column parallel to the first. Check both the equation and the determinant.",
      "A zero column passes the column equation but has no direction. Parallel columns also force a zero determinant.");
  }
  if(model==="fp2DiagonalisationRebuild"){
    const d=j?[3,2]:[2,3],L=multiply(basis,diagonal(d)),R=inverse(basis)!,image=multiply(L,R);
    const row=Math.floor((i-1)/2),col=(i-1)%2;
    return {title:"Recover the original matrix",formula:"D=\\operatorname{diag}("+d.join(",")+")",
      bridge:"Q=\\begin{pmatrix}1&2\\\\1&1\\end{pmatrix}",
      guide:"Read the entries across each row of the product. Keep Q fixed and exchange only the diagonal entries. Does the resulting matrix change?",
      hint:"The columns of Q now have different scales. The trace and determinant alone cannot detect the exchange.",
      panel:productBoard(L,R,i-1,["QD","Inverse Q","Product"]),caption:"Entry "+i+" in row order",
      report:"Entry "+i+" is "+entry(image[row][col])+". "+(j?"A changes.":"A recovered."),
      table:valuesTable("Compare the selected row",["Column","Product","A"],image[row].map((v,k)=>[String(k+1),entry(v),entry(base[row][k])]))};
  }
  return match([[2,1,0],[0,3,2],[0,0,5]],[[1,1,1],[0,1,3],[0,0,3]],j?[3,5,2]:[2,3,5],i,false,
    "Test three columns",
    "Read AQ one column at a time. Move all three diagonal entries round one place without moving the columns. Check the products again.",
    "Each column is independent of the others. Its scale must follow it through any change of order.");
}
function lab(key:FP2DiagonalisationModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>diagonalTrial(key,v).report};
}
export const fp2DiagonalisationLabs:Record<FP2DiagonalisationModel,Activity>={
  fp2DiagonalisationColumns:lab("fp2DiagonalisationColumns","Read both products",[["column",1,2,1],["Show QD",0,1,1],["View",0,2,1]],[
    "Select a column.","Switch between products.","Compare the two image columns."
  ]),
  fp2DiagonalisationOrder:lab("fp2DiagonalisationOrder","Repair the order",[["column",1,2,1],["Swap the diagonal too",0,1,1],["View",0,2,1]],[
    "Read the exchanged columns.","Match the eigenvalues.","Check each image."
  ]),
  fp2DiagonalisationScale:lab("fp2DiagonalisationScale","Choose independent columns",[["multiplier",0,4,1],["Use a parallel column",0,1,1],["View",0,2,1]],[
    "Try a zero multiple.","Try parallel vectors.","Compare the determinant and the image."
  ]),
  fp2DiagonalisationRebuild:lab("fp2DiagonalisationRebuild","Rebuild the matrix",[["entry",1,4,1],["Reverse the diagonal",0,1,1],["View",0,2,1]],[
    "Follow an entry.","Exchange just the two eigenvalues.","Test whether A changes."
  ]),
  fp2DiagonalisationThree:lab("fp2DiagonalisationThree","Arrange three eigenpairs",[["column",1,3,1],["Cycle the scales only",0,1,1],["View",0,2,1]],[
    "Test each of the three columns.","Move the scales one place.","Check where the products disagree."
  ])
};
export const isFP2DiagonalisationModel=(key:string):key is FP2DiagonalisationModel=>Object.hasOwn(fp2DiagonalisationLabs,key);
