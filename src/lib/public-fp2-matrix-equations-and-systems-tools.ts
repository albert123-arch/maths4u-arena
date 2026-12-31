import type {Activity} from "./public-activities";
import {entry,inverse,multiply,productBoard,type Matrix} from "./public-fp1-matrix";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2MatrixSystemsModel="fp2MatrixSystemsOrder"|"fp2MatrixSystemsCheck"|"fp2MatrixSystemsReduce"|"fp2MatrixSystemsUndo"|"fp2MatrixSystemsPrice";

type Experiment={
  title:string;formula:string;bridge:string;guide:string;hint:string;
  matrix:Matrix;column:Matrix;target:Matrix;row:number;
  names:[string,string,string];caption:string;
};
function inspect(d:Experiment):ProofTrial{
  const {matrix,column,row,target}=d,p=multiply(matrix,column);
  const bad=p.findIndex(([v],k)=>Math.abs(v-target[k][0])>1e-9);
  return {title:d.title,formula:d.formula,bridge:d.bridge,guide:d.guide,hint:d.hint,
    panel:productBoard(matrix,column,row-1,d.names),caption:d.caption,
    report:"Row "+row+" gives "+entry(p[row-1][0])+". "+(bad<0?"All three match.":"First mismatch in row "+(bad+1)+"."),
    table:valuesTable("Product against target",["Row","Product","Target"],
      p.map(([v],k)=>[String(k+1),entry(v),entry(target[k][0])]))};
}
const A=[[1,1,1],[2,3,1],[1,0,3]],solution=[[2],[-1],[3]],b=[[4],[4],[11]];
const prices=[[1,1,0],[0,1,1],[1,0,1]];
export function systemTrial(model:FP2MatrixSystemsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2MatrixSystemsOrder"){
    const cycle=([x,y,z]:number[])=>[z,x,y];
    return inspect({title:"Keep coefficients aligned",formula:"(x,y,z)=(2,-1,3)",bridge:j?"A'(z,x,y)^T=b":"A(x,y,z)^T=b",
      matrix:j?A.map(cycle):A,column:j?cycle(solution.flat()).map(v=>[v]):solution,row:i,target:b,
      names:["Coefficients",j?"z, x, y":"x, y, z","Totals"],caption:"Equation "+i,
      guide:"Read the highlighted row as one equation. Change the variable order. Track the zero and check that the total stays fixed.",
      hint:"Reordering the variables also reorders the columns. Equation three contains no y term."});
  }
  if(model==="fp2MatrixSystemsCheck"){
    return inspect({title:"Test every equation",formula:"b=(4,4,11)^T",bridge:"A\\mathbf{x}=b",
      matrix:A,column:[[2],[j?-1:1],[3]],row:i,target:b,names:["A","Candidate","Actual totals"],
      caption:"Check equation "+i,guide:"Test the sign of y. Start with row three, then check the other two rows.",
      hint:"A row with zero coefficient of y cannot detect a wrong y value. The table compares all three products with b."});
  }
  if(model==="fp2MatrixSystemsReduce"){
    const M=A.map((r,k)=>[...r,b[k][0]]);
    const moves=[[1,0,-2],[2,0,-1],[2,1,1]];
    for(const [r,s,m] of moves.slice(0,i))M[r]=M[r].map((v,k)=>v+m*M[s][k]);
    const row=i?moves[i-1][0]+1:1;
    return inspect({title:"An equivalent system",formula:["A\\mathbf{x}=b","R_2\\gets R_2-2R_1","R_3\\gets R_3-R_1","R_3\\gets R_3+R_2"][i],
      bridge:"(x,y,z)=(2,-1,3)",matrix:M.map(r=>r.slice(0,3)),column:solution,row,
      target:j?b:M.map(r=>[r[3]]),names:["New rows","Solution","New totals"],caption:i?"After step "+i:"Initial system",
      guide:"Move through the row operations. The lower column shows the product. Compare it with the target in the table. Freeze the right side to model a mistake.",
      hint:"Each row is an entire equation. Apply every addition or subtraction to its constant too."});
  }
  if(model==="fp2MatrixSystemsUndo"){
    return inspect({title:"Undo and verify",formula:"b=(4,4,11)^T",bridge:j?"A\\mathbf{x}=b":"\\mathbf{x}=A^{-1}b",
      matrix:j?A:inverse(A)!,column:j?solution:b,row:i,target:j?b:solution,
      names:j?["A","Solution","Totals"]:["Inverse of A","Totals","Solution"],caption:"Read output "+i,
      guide:"First apply the inverse to the totals. Multiply back using A and the recovered solution.",
      hint:"Matrix multiplication acts on the left of a column. The product check must return the original right side."});
  }
  const totals=[[11+i],[14],[13]],q=multiply(inverse(prices)!,totals);
  return inspect({title:"Three bundle prices",formula:"b=("+[11+i,14,13].join(",")+")^T",bridge:j?"A\\mathbf{x}=b":"\\mathbf{x}=A^{-1}b",
    matrix:j?prices:inverse(prices)!,column:j?q:totals,row:3,target:j?totals:q,
    names:j?["Bundles","Unit prices","Totals"]:["Inverse","Totals","Unit prices"],caption:"First total = "+(11+i),
    guide:"The bundles contain items one and two, two and three, then one and three. Change only the first total. Multiply back to check.",
    hint:"Both prices in the first pair rise equally. The third falls by the same amount so the other two totals stay fixed."});
}
function lab(key:FP2MatrixSystemsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>systemTrial(key,v).report};
}
export const fp2MatrixSystemsLabs:Record<FP2MatrixSystemsModel,Activity>={
  fp2MatrixSystemsOrder:lab("fp2MatrixSystemsOrder","Lock the variable order",[["row",1,3,1],["Order by z, x, y",0,1,1],["View",0,2,1]],[
    "Select a row.","Predict the output.","Compare every entry with its target."
  ]),
  fp2MatrixSystemsCheck:lab("fp2MatrixSystemsCheck","Verify a proposed triple",[["row",1,3,1],["Correct the sign",0,1,1],["View",0,2,1]],[
    "Select a row.","Predict the output.","Compare every entry with its target."
  ]),
  fp2MatrixSystemsReduce:lab("fp2MatrixSystemsReduce","Eliminate in three moves",[["stage",0,3,1],["Freeze the constants",0,1,1],["View",0,2,1]],[
    "Select a stage.","Apply the same operation on both sides.","Try freezing the constants. Locate the first error."
  ]),
  fp2MatrixSystemsUndo:lab("fp2MatrixSystemsUndo","Solve and check",[["row",1,3,1],["Multiply back",0,1,1],["View",0,2,1]],[
    "Select a row.","Predict the output.","Compare every entry with its target."
  ]),
  fp2MatrixSystemsPrice:lab("fp2MatrixSystemsPrice","Change one bundle price",[["extra units",0,6,1],["Check the prices",0,1,1],["View",0,2,1]],[
    "Add to the price of the first bundle.","Predict which item gets cheaper.","Rebuild all three totals."
  ])
};
export const isFP2MatrixSystemsModel=(key:string):key is FP2MatrixSystemsModel=>Object.hasOwn(fp2MatrixSystemsLabs,key);
