import assert from "node:assert/strict";
import test from "node:test";
import {fp1MatrixEquationsDeck as deck} from "../src/lib/public-fp1-matrix-equations-deck";
import {matrixEquationTrial,fp1MatrixEquationsLabs,type FP1MatrixEquationsModel} from "../src/lib/public-fp1-matrix-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 4.4 · Matrix algebra and equations",()=>{
  checkAdvancedHour(deck,"fp1","fp1_matrices_equations",21,[
    "~A^{-1}C~",[1,0],[3,-2],[1,0],-1,"~C^{-1}B^{-1}A^{-1}~",[-1,3],7,"~BA^{-1}~","~B~",
    "~A^{-1}CB^{-1}~",[1,2],[-1,2],5,6,4,"-1/4",[-4,0],"-1/2,1/2","1/6,-1/3,1/6",
    2,0,0,"First column",0,6,0,-2,"5/2","1/7,3/7"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(17,"-2/8")&&ok(19,"-2/4","2/4")&&ok(29,"15/6"));
  assert(!ok(1,"~CA^{-1}~")&&!ok(6,"~A^{-1}B^{-1}C^{-1}~")&&!ok(11,"~B^{-1}CA^{-1}~")&&!ok(17,"1/4")&&!ok(19,"-1/2","3/4")&&!ok(24,"First row"));
});
function product(A:number[][],B:number[][]){
  const C=Array.from({length:A.length},()=>Array(B[0].length).fill(0) as number[]);
  for(let i=0;i<C.length;i++)for(let k=0;k<B.length;k++)for(let j=0;j<C[i].length;j++)C[i][j]+=A[i][k]*B[k][j];
  return C;
}
function checkEqual(A:number[][],B:number[][]){
  assert.equal(A.length,B.length);
  for(const [r,row] of A.entries()){
    assert.equal(row.length,B[r].length);
    for(const [c,v] of row.entries())assert(Math.abs(v-B[r][c])<1e-8);
  }
}

test("9231 FP1 4.4 · substitute one-sided and two-sided solutions and check singular cancellation",()=>{
  for(const key of Object.keys(fp1MatrixEquationsLabs) as FP1MatrixEquationsModel[]){
    const lab=fp1MatrixEquationsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof matrixEquationTrial>=matrixEquationTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="matrixBoard");
      for(const block of [p.left,p.right,p.result]){
        if(!block)continue;
        const rows=block.data.length,cols=block.data[0].length;
        assert(rows>=1&&rows<=3&&cols>=1&&cols<=3);
        for(const row of block.data)assert(row.length===cols&&row.every(Number.isFinite));
        assert(block.highlight.every(k=>Number.isInteger(k)&&k>=0&&k<rows*cols));
      }
      const A=p.left.data,B=p.right.data,P=p.result?.data;
      assert(P);
      const U=[[1,2],[0,1]],V=[[1,0],[1,1]],C=[[3,4],[1,2]];
      if(key==="fp1EqCancel"){
        checkEqual(P,[[0,0],[i*j,0]]);
        assert.equal(report.includes("Same products."),!i||!j);
        assert.equal(report.includes("Same inputs."),!i);
        continue;
      }
      checkEqual(product(A,B),P);
      if(key==="fp1EqSide")checkEqual(j?product(P,U):product(U,P),C);
      if(key==="fp1EqReverse"){
        checkEqual(A,product(U,V));
        checkEqual(P,j?[[7,-4],[2,-1]]:[[1,0],[0,1]]);
      }
      if(key==="fp1EqSandwich"){
        const X=[[i-2,0],[-1,2]],T=[[i,4],[1,2]];
        checkEqual(product(U,product(X,V)),T);
        checkEqual(P,j?T:X);
      }
      if(key==="fp1EqPolynomial"){
        assert.equal(P[0][1],j?5-i:i-5);
        assert.equal(report.startsWith("Multiple of I."),i===5);
        if(i===5)checkEqual(P,j?[[-4,0],[0,-4]]:[[4,0],[0,4]]);
      }
    }
  }
});
