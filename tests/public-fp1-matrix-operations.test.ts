import assert from "node:assert/strict";
import test from "node:test";
import {fp1MatrixOperationsDeck as deck} from "../src/lib/public-fp1-matrix-operations-deck";
import {matrixOperationTrial,fp1MatrixOperationsLabs,type FP1MatrixOperationsModel} from "../src/lib/public-fp1-matrix-operations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {combine,entry,multiply,power} from "../src/lib/public-fp1-matrix";
import katex from "katex";


test("9231 FP1 4.1 · Matrix operations",()=>{
  checkAdvancedHour(deck,"fp1","fp1_matrices_operations",21,[
    [2,3],-3,3,[4,9],"~CD~","5,-2,2",5,"-7/2",[3,-1],-6,
    7,[-1,-7],-15,3,71,[-1,2],[1,-1],[2,3],0,"~A^2+AB+BA+B^2~",
    -1,4,[0,1],3,[3,-2],0,[-2,-1],3,3,[1,1]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"-14/4")&&ok(25,"6/2","-4/2"));
  assert(!ok(1,"3","2")&&!ok(5,"~DC~")&&!ok(12,"-7","-1")&&!ok(15,"48")&&!ok(20,"~A^2+2AB+B^2~")&&!ok(22,"2"));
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
test("Matrix board rejects incompatible inputs and keeps small fractions exact",()=>{
  assert.throws(()=>power([[1,2]],2),RangeError);
  assert.throws(()=>combine([[1]],[[1],[2]]),RangeError);
  assert.throws(()=>power([[1]],-1),RangeError);
  assert.equal(entry(-7/12),"-7/12");
});
test("9231 FP1 4.1 · verify conformability, row-column highlights and minimal cycles",()=>{
  for(const key of Object.keys(fp1MatrixOperationsLabs) as FP1MatrixOperationsModel[]){
    const lab=fp1MatrixOperationsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof matrixOperationTrial>=matrixOperationTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      if(key==="fp1MatrixOrders"&&i<3){
        assert.equal(p.result,null);assert.equal(B.length,i);
        assert.throws(()=>multiply(A,B),RangeError);
        continue;
      }
      assert(P);
      if(key==="fp1MatrixEntries"){
        checkEqual(P,A.map((row,r)=>row.map((v,c)=>v+(j?-1:1)*B[r][c])));
        assert.deepEqual(p.left.highlight,[i-1]);assert.deepEqual(p.right.highlight,[i-1]);
      }else{
        checkEqual(P,product(A,B));
        const v=p.result!.highlight[0],w=P[0].length;
        assert.deepEqual(p.left.highlight,A[0].map((_,z)=>Math.floor(v/w)*A[0].length+z));
        assert.deepEqual(p.right.highlight,B.map((_,z)=>v%w+z*w));
        if(key==="fp1MatrixPower"){
          const isIdentity=P[0][0]===1&&P[1][1]===1&&P[1][0]===0&&P[0][1]===0;
          assert.equal(isIdentity,i%(j?3:4)===0);
          assert.equal(report.startsWith("Identity."),isIdentity);
        }
      }
    }
  }
});
