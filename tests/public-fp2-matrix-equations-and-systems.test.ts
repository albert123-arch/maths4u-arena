import assert from "node:assert/strict";
import test from "node:test";
import {fp2MatrixSystemsDeck as deck} from "../src/lib/public-fp2-matrix-equations-and-systems-deck";
import {systemTrial,fp2MatrixSystemsLabs,type FP2MatrixSystemsModel} from "../src/lib/public-fp2-matrix-equations-and-systems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 2.1 · Matrix equations and systems of three equations",()=>{
  checkAdvancedHour(deck,"fp2","fp2_matrices2_systems",21,[
    "-2,0,5","2,-4,-1","~x+3z=11~","2,0,-4","2,-1,4",3,"2,-1,0","y",-3,-2,
    "4,-7,-13",4,3,"2,-1,4","1,2,3","~A^{-1}\\mathbf b~",4,"0,1,0","-4,3,5",1,
    "~(0,1,1)~",22,"7,10,5","1/2,1/2,-1/2",-2,16,"1/2,-1/2,1/2","-3,0,4","3,2,3",1
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(24,"2/4","3/6","-2/4")&&ok(27,"5/10","-5/10","4/8"));
  assert(!ok(1,"5","-2","0")&&!ok(5,"-1","4","2")&&!ok(7,"-2","1","0"));
  assert(!ok(11,"4","-7","2")&&!ok(14,"4","-1","2")&&!ok(25,"2")&&!ok(30,"0"));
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

test("9231 FP2 2.1 · verify row products, reversible elimination, inverse recovery and bundle responses",()=>{
  for(const key of Object.keys(fp2MatrixSystemsLabs) as FP2MatrixSystemsModel[]){
    const lab=fp2MatrixSystemsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof systemTrial>=systemTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      checkEqual(product(A,B),P);
      const coeff=[[1,1,1],[2,3,1],[1,0,3]],b=[[4],[4],[11]],x=[[2],[-1],[3]];
      const sums=[[1,1,0],[0,1,1],[1,0,1]];
      if(key.endsWith("Order")){
        checkEqual(P,b);
        checkEqual(B,j?[[3],[2],[-1]]:x);
        checkEqual(A,j?coeff.map(([u,v,w])=>[w,u,v]):coeff);
      }else if(key.endsWith("Check")){
        checkEqual(A,coeff);checkEqual(P,j?b:[[6],[10],[11]]);
      }else if(key.endsWith("Reduce")){
        checkEqual(A,[coeff[0],i?[0,1,-1]:coeff[1],i<2?coeff[2]:i===2?[0,-1,2]:[0,0,1]]);
        checkEqual(P,[[4],[i?-4:4],[[11,11,7,3][i]]]);
      }else if(key.endsWith("Undo")){
        if(!j)checkEqual(product(A,coeff),[[1,0,0],[0,1,0],[0,0,1]]);
        checkEqual(P,j?b:x);
      }else{
        checkEqual(product(sums,j?B:P),[[11+i],[14],[13]]);
        checkEqual(j?B:P,[[5+i/2],[6+i/2],[8-i/2]]);
      }
      const missed=(key.endsWith("Check")&&!j)||(key.endsWith("Reduce")&&j&&i>0);
      assert.equal(report.includes("First mismatch"),Boolean(missed));
      assert.equal(table.rows.length,3);
      for(const [h,r] of table.rows.entries()){
        const [n,d=1]=r[1].split("/").map(Number);
        assert.equal(n/d,P[h][0]);
        if(!missed)assert.equal(r[1],r[2]);
      }
    }
  }
});
