import assert from "node:assert/strict";
import test from "node:test";
import {fp1InverseMatricesDeck as deck} from "../src/lib/public-fp1-inverse-matrices-deck";
import {inverseTrial,fp1InverseMatricesLabs,type FP1InverseMatricesModel} from "../src/lib/public-fp1-inverse-matrices-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {identity,inverse} from "../src/lib/public-fp1-matrix";
import katex from "katex";


test("9231 FP1 4.3 · Inverse matrices",()=>{
  checkAdvancedHour(deck,"fp1","fp1_matrices_inverses",21,[
    "1/2",[1,-2],[1,-1],2,"1/4,1/2",4,1,-1,"1/2,-1/4,1/4",4,
    0,"1/4,-1/4,1/2","1/2",3,"Swap columns one and two",
    [-1,1,0],[1,-1,1],[-2,2,-1],[4,-3,1],"~RA=L~",
    1,1,"-1/4",2,2,"1/4","Both AB and BA equal I","-2/5","-3/2","1/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(9,"2/4","-1/4","1/4")&&ok(28,"-4/10"));
  assert(!ok(1,"2")&&!ok(3,"-1","1")&&!ok(8,"1/4")&&!ok(15,"Swap the same rows")&&!ok(20,"~AR=L~")&&!ok(23,"1/4"));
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
function det(m:number[][]){
  const [[a,b,c],[d,e,f]]=m;
  if(m.length===2)return a*e-b*d;
  const [g,h,i]=m[2];
  return a*e*i+b*f*g+c*d*h-c*e*g-b*d*i-a*f*h;
}
test("Keep singular matrices out of the inverse formula",()=>{
  assert.equal(inverse([[2,3],[4,6]]),null);
  assert.deepEqual(inverse([[4]]),[[.25]]);
});
test("9231 FP1 4.3 · follow the adjugate and independently multiply both ways after row operations",()=>{
  for(const key of Object.keys(fp1InverseMatricesLabs) as FP1InverseMatricesModel[]){
    const lab=fp1InverseMatricesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof inverseTrial>=inverseTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const I=identity(A.length);
      if(key==="fp1InvTwo"||key==="fp1InvParameter"){
        checkEqual(product(A,B),I.map(row=>row.map(v=>v*det(A))));
        assert.equal(!P,det(A)===0);
        if(P){checkEqual(product(A,P),I);checkEqual(product(P,A),I)}
      }
      if(key==="fp1InvTranspose"){
        const K=[[1,2,0],[0,1,1],[1,0,2]];
        const M=j?K[0].map((_,k)=>K.map(row=>row[k])):K;
        assert(P);checkEqual(product(P,M),I);checkEqual(product(M,P),I);
        checkEqual(B,A[0].map((_,k)=>A.map(row=>row[k])));
        assert.equal(p.result!.highlight[0],3*((i-1)%3)+Math.floor((i-1)/3));
      }
      if(key==="fp1InvEliminate"){
        assert(P);
        checkEqual(P,product(B,[[1,2,1],[1,3,2],[0,1,2]]));
        assert.equal(report.startsWith("Check failed."),!!j&&i>0);
        if(i===5)checkEqual(A,I);
        if(!j||!i)checkEqual(A,P);else assert.notDeepEqual(A,P);
      }
      if(key==="fp1InvCheck"){
        assert(P);checkEqual(P,product(A,B));
        if(!j)checkEqual(product(B,A),I);
        assert.equal(P.flat().filter((v,k)=>v!==I.flat()[k]).length,j*2);
      }
    }
  }
});
