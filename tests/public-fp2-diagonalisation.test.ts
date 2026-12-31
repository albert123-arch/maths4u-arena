import assert from "node:assert/strict";
import test from "node:test";
import {fp2DiagonalisationDeck as deck} from "../src/lib/public-fp2-diagonalisation-deck";
import {diagonalTrial,fp2DiagonalisationLabs,type FP2DiagonalisationModel} from "../src/lib/public-fp2-diagonalisation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 2.7 · Diagonalisation of matrices",()=>{
  checkAdvancedHour(deck,"fp2","fp2_matrices2_reconstruct",21,[
    "6,3",-4,"It scales its columns by 2 and 5","1/2","-1,0","1,6","2,1","1,-2","1,6","7,-3,2",
    -3,"Q is singular",-6,"6,7","-1,2","Multiply both sides on the right by the inverse of Q","3,4",-1,"-1,5","3,2",
    "2,3,5","2,6,6",3,"2,5,3","5,15,15","1,3,0",3,-3,0,"4,2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"2/4")&&ok(22,"4/2","6","6")&&ok(10,"7","-3","2"));
  assert(!ok(6,"6","1")&&!ok(9,"6","1")&&!ok(14,"6","-21"));
  assert(!ok(3,"It scales its rows by 2 and 5")&&!ok(24,"5","3","2")&&!ok(29,"6"));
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

test("9231 FP2 2.7 · check both column products, determinant conditions and reconstructions",()=>{
  for(const key of Object.keys(fp2DiagonalisationLabs) as FP2DiagonalisationModel[]){
    const lab=fp2DiagonalisationLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof diagonalTrial>=diagonalTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const base=[[4,-2],[1,1]],Q=[[1,2],[1,1]];
      if(key.endsWith("Rebuild")){
        const expected=j?[[1,2],[-1,4]]:base;
        checkEqual(P,expected);
        checkEqual(product(B,Q),[[1,0],[0,1]]);
        const r=Math.floor((i-1)/2);
        assert.deepEqual(table.rows.map(row=>row.slice(1).map(Number)),expected[r].map((v,c)=>[v,base[r][c]]));
        assert.deepEqual(p.result?.highlight,[i-1]);
        continue;
      }
      const scale=key.endsWith("Scale"),order=key.endsWith("Order"),spatial=key.endsWith("Three");
      const coeff=spatial?[[2,1,0],[0,3,2],[0,0,5]]:base;
      const vectors=spatial?[[1,1,1],[0,1,3],[0,0,3]]:scale?[[1,j?i:2*i],[1,i]]:order?[[2,1],[1,1]]:Q;
      const factors=spatial?(j?[3,5,2]:[2,3,5]):order&&j?[3,2]:[2,3];
      const actual=product(coeff,vectors),target=vectors.map(row=>row.map((v,k)=>v*factors[k]));
      const c=scale?1:i-1;
      checkEqual(P,key.endsWith("Columns")&&j?target:actual);
      checkEqual(table.rows.map(row=>row.slice(1).map(Number)),actual.map((row,r)=>[row[c],target[r][c]]));
      const det=spatial?3:vectors[0][0]*vectors[1][1]-vectors[0][1]*vectors[1][0];
      assert.equal(report.includes("No inverse"),!det);
      assert.equal(report.includes(" matches."),actual.every((row,r)=>row[c]===target[r][c]));
      assert(report.includes("det Q = "+det+"."));
    }
  }
});
