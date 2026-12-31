import assert from "node:assert/strict";
import test from "node:test";
import {fp2DiagonalPowersDeck as deck} from "../src/lib/public-fp2-powers-by-diagonalisation-deck";
import {diagonalPowerTrial,fp2DiagonalPowersLabs,type FP2DiagonalPowersModel} from "../src/lib/public-fp2-powers-by-diagonalisation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 2.8 · Matrix powers and applications of diagonalisation",()=>{
  checkAdvancedHour(deck,"fp2","fp2_matrices2_diagonal",21,[
    "~Q^{-1}Q~","-32,243",7,-9,-32,"~(-1)^n-3^n~","64,-63",0,-160,5,
    "1,16,0","0,-1,1",33,"15,15,16",0,"1,-8","~(A-2I)^{-1}~","1/27,-1/8","1,-3/4","100,1",
    "5,2","22,2","-1,-1",4,4,"7,1","96,0",242,"1/5,1/2","33,1"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(18,"2/54","-2/16")&&ok(19,"1","-6/8")&&ok(29,"2/10","3/6"));
  assert(!ok(2,"243","-32")&&!ok(6,"~(-4)^n~")&&!ok(14,"16","15","15"));
  assert(!ok(17,"~(A-I)^{-1}~")&&!ok(19,"1","3/4")&&!ok(23,"1","1"));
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

test("9231 FP2 2.8 · verify both power methods, shifts, signed exponents and each orbit in closed form",()=>{
  for(const key of Object.keys(fp2DiagonalPowersLabs) as FP2DiagonalPowersModel[]){
    const lab=fp2DiagonalPowersLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof diagonalPowerTrial>=diagonalPowerTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const u=2**i,v=(-1)**i;
      let ref:number[][];
      if(key.endsWith("Third")){
        const z=(j?0:2)**i;
        ref=[[1,v-1,z-v],[0,v,z-v],[0,0,z]];
      }else if(key.endsWith("Shift")){
        const z=(-2)**(j?-i:i);
        ref=[[1,z-1],[0,z]];
        if(j){
          const f=(-2)**i;
          checkEqual(product(P,[[1,f-1],[0,f]]),[[1,0],[0,1]]);
        }
      }else if(key.endsWith("Orbit")){
        ref=[[(j?0:2)*u+v],[v]];
        checkEqual(B,[[j?1:3],[1]]);
      }else{
        const z=key.endsWith("Rule")&&j?(-2)**i:u;
        ref=[[z,v-z],[0,v]];
      }
      checkEqual(P,ref);
      const col=P[0].length-1;
      assert.deepEqual(p.result?.highlight,[col]);
      assert(report.endsWith("Both methods agree."));
      const number=(v:string)=>{const [a,b=1]=v.split("/").map(Number);return a/b};
      for(const [k,r] of table.rows.entries()){
        assert.equal(number(r[1]),ref[k][col]);
        assert.equal(number(r[2]),ref[k][col]);
      }
    }
  }
});
