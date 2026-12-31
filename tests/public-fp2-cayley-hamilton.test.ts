import assert from "node:assert/strict";
import test from "node:test";
import {fp2CayleyHamiltonDeck as deck} from "../src/lib/public-fp2-cayley-hamilton-deck";
import {cayleyTrial,fp2CayleyHamiltonLabs,type FP2CayleyHamiltonModel} from "../src/lib/public-fp2-cayley-hamilton-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 2.9 · Characteristic equations and the Cayley-Hamilton theorem",()=>{
  checkAdvancedHour(deck,"fp2","fp2_matrices2_cayley",21,[
    "-7,10","~A^2=5A-4I~",1,4,18,"3,2","5,3",22,"19,-30","-1,3",
    "1/2,-1/2","-1/10,7/10","2,3","The matrix A is singular","7/10","2,1,-2","5,0,-4","10,1,-10","-4,0,5","3,-1,-2",
    "-1/2,1,1/2","1/6,-1,11/6",-2,"1/2,1,-1/2","2,2,3",-1,"-1,2,1","40,-39","-1/3","10,0,-9"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(12,"-2/20","14/20")&&ok(21,"-3/6","1","3/6")&&ok(29,"-2/6"));
  assert(!ok(1,"7","10")&&!ok(2,"~A^2=5A+4I~")&&!ok(11,"-1/2","1/2"));
  assert(!ok(17,"5","-4","0")&&!ok(23,"2")&&!ok(30,"10","-9","0"));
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

test("9231 FP2 2.9 · test polynomial reductions and both inverse products against independent multiplication",()=>{
  for(const key of Object.keys(fp2CayleyHamiltonLabs) as FP2CayleyHamiltonModel[]){
    const lab=fp2CayleyHamiltonLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof cayleyTrial>=cayleyTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const identity:number[][]=P.map((r,a)=>r.map((_,b)=>a===b?1:0));
      const repeat=(m:number[][],n:number)=>{
        let r=identity;
        for(let h=0;h<n;h++)r=product(m,r);
        return r;
      };
      let target=identity,cell=i-1;
      if(key.endsWith("Identity")){
        checkEqual(P,[[3,2],[1,2]]);
        target=j?[[3,4],[3,2]]:[[3,2],[1,2]];
      }else if(key.endsWith("Reduce")){
        target=repeat([[1,j?1:2],[1,0]],i);cell=1;
        checkEqual(P,target);
      }else if(key.endsWith("Reciprocal")){
        checkEqual(P,j?[[2,0],[0,2]]:identity);
      }else if(key.endsWith("Cubic")){
        const C=[[0,1,0],[0,0,1],[-2,1,2]],prev=repeat(C,i-1);
        target=repeat(C,i).map((r,x)=>r.map((v,y)=>v-j*prev[x][y]));
        checkEqual(P,target);cell=2;
      }else{
        checkEqual(j?B:A,[[0,1,0],[0,0,1],[-2,1,2]]);
        checkEqual(j?A:B,[[0.5,1,-0.5],[1,0,0],[0,1,0]]);
        checkEqual(P,identity);
      }
      assert.deepEqual(p.result?.highlight,[cell]);
      const row=Math.floor(cell/P.length);
      checkEqual(table.rows.map(r=>r.slice(1).map(Number)),P[row].map((v,c)=>[v,target[row][c]]));
      assert.equal(report.includes("Every entry agrees."),!j||!(key.endsWith("Identity")||key.endsWith("Reciprocal")));
    }
  }
});
