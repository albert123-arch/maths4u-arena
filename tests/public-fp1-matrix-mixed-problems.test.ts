import assert from "node:assert/strict";
import test from "node:test";
import {fp1MixedMatricesDeck as deck} from "../src/lib/public-fp1-matrix-mixed-problems-deck";
import {mixedMatrixTrial,fp1MixedMatricesLabs,type FP1MixedMatricesModel} from "../src/lib/public-fp1-matrix-mixed-problems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 4.10 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fp1","fp1_matrices_mixed",21,[
    [5,1],13,"11/2","It is singular of order three",6,[5,2],"~3I-A~","-1/3",[1,1,2],"~C^{-1}B^{-1}A^{-1}~",
    [-3,1],[1,1],-2,-2,0,[-1,1],"Reflection in the line ~y=-x~","-2/3,-1/3",4,0,1,7,[-3,3],11,[2,5],4,1,"-1/2",[-9,-2],2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"22/4")&&ok(8,"-2/6")&&ok(18,"-4/6","-3/9")&&ok(28,"-2/4"));
  assert(!ok(2,"9")&&!ok(4,"It has no determinant")&&!ok(10,"~A^{-1}B^{-1}C^{-1}~")&&!ok(11,"1","1")&&!ok(19,"2")&&!ok(26,"1")&&!ok(27,"4")&&!ok(30,"1"));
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

test("9231 FP1 4.10 · check both algebraic products and the geometry of each transformation",()=>{
  for(const key of Object.keys(fp1MixedMatricesLabs) as FP1MixedMatricesModel[]){
    const lab=fp1MixedMatricesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof mixedMatrixTrial>=mixedMatrixTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(p.kind==="matrixBoard"){
        assert(p.result);
        const A=p.left.data,B=p.right.data,P=p.result.data;
        checkEqual(P,product(A,B));assert.deepEqual(p.result.highlight,[i]);
        const cell=P.flat()[i];assert.equal(table.rows.reduce((v,row)=>v+Number(row[2]),0),cell);
        assert(report.includes("gives "+cell+"."));
        if(key==="fp1MixRect"){
          assert.deepEqual(P,[[5,1+2*j],[2,3]]);
          assert(report.includes("det(AB) = "+(13-4*j)+"."));
        }else{
          assert.equal(key,"fp1MixInverse");
          assert.deepEqual(P,[[1+2*j,0],[0,1+2*j]]);checkEqual(product(B,A),P);
        }
        continue;
      }
      assert(p.kind==="planeMap");
      const {matrix:M,before,after}=p;
      for(const [n,[x,y]] of before.entries()){
        const image=after[n];assert(image.every(z=>Math.abs(z)<=5));
        if(key==="fp1MixOrder")checkEqual([image],[[-x+(j?1:-1)*i*y,y]]);
        if(key==="fp1MixArea")checkEqual([image],[[i*x+(1-2*j)*y,(1-2*j)*x+i*y]]);
      }
      const det=M[0][0]*M[1][1]-M[0][1]*M[1][0];
      if(key==="fp1MixFamily"){
        assert(p.loci?.target);assert.equal(det,4-i);
        for(const [x,y] of p.loci.source)assert(Math.abs(y-x-j)<1e-9);
        for(const [x,y] of p.loci.target)assert(Math.abs(3*(y-2*j)-(i+2)*(x-j))<1e-9);
        assert.equal(report.startsWith("Invariant"),i===1);
      }else{
        const area=(z:number[][])=>z.reduce((s,[x,y],n)=>s+x*z[(n+1)%3][1]-y*z[(n+1)%3][0],0)/2;
        assert(Math.abs(area(after)-det*area(before))<1e-9);
        assert.equal(det,key==="fp1MixArea"?i*i-1:-1);
        if(key==="fp1MixArea")assert(report.includes(det>0?"Preserved":det<0?"Reversed":"Collapsed"));
      }
    }
  }
});
