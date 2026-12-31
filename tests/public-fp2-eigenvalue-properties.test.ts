import assert from "node:assert/strict";
import test from "node:test";
import {fp2EigenPropertiesDeck as deck} from "../src/lib/public-fp2-eigenvalue-properties-deck";
import {propertyTrial,fp2EigenPropertiesLabs,type FP2EigenPropertiesModel} from "../src/lib/public-fp2-eigenvalue-properties-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 2.6 · Properties of eigenvalues and eigenvectors",()=>{
  checkAdvancedHour(deck,"fp2","fp2_matrices2_algebra",21,[
    4,-11,8,3,"Add 3 to each diagonal entry only",-243,"~4^k A\\mathbf u~","32,-16","16,-5",6,
    "-1/5","1,-2","-2/3","No, A could also have eigenvalue zero","-1/2",7,1,"-1,7",-11,"It is singular",
    1,-12,14,0,0,-18,-1,-29,"7/3",25
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(11,"-2/10")&&ok(29,"14/6")&&ok(13,"-4/6"));
  assert(!ok(8,"-16","32")&&!ok(12,"1","2")&&!ok(18,"7","-1"));
  assert(!ok(6,"243")&&!ok(14,"Yes, because 3 is positive")&&!ok(23,"6")&&!ok(30,"13"));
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

test("9231 FP2 2.6 · test power, inverse, polynomial and common vector claims against independent matrix products",()=>{
  for(const key of Object.keys(fp2EigenPropertiesLabs) as FP2EigenPropertiesModel[]){
    const lab=fp2EigenPropertiesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof propertyTrial>=propertyTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const source=[[0,-2],[-1,-1]],id=[[1,0],[0,1]];
      let expected=0;
      if(key.endsWith("Shift")){
        expected=i-2*(1+j);
        checkEqual(A,[[i,-2*(1+j)],[-1-j,i-1-j]]);
      }else if(key.endsWith("Power")||key.endsWith("Inverse")){
        const undo=key.endsWith("Inverse")&&!j;
        const fixed=key.endsWith("Power")&&j;
        expected=fixed?1:(-2)**(undo?-i:i);
        checkEqual(B,fixed?[[-2],[1]]:[[1],[1]]);
        let m=id;
        for(let k=0;k<i;k++)m=product(m,source);
        if(undo)checkEqual(product(m,A),id);
        else checkEqual(A,m);
      }else if(key.endsWith("Polynomial")){
        expected=4-2*i-2*j;
        checkEqual(A,[[2-2*j,2-2*i],[1-i,3-i-2*j]]);
      }else{
        expected=-6;
        checkEqual(A,product(source,[[3,j],[i,3-i]]));
      }
      const fails=key.endsWith("Common")&&j===1;
      checkEqual(P,B.map(([x],r)=>[x*expected-(fails?r:0)]));
      assert.equal(report.includes("fails in row 2"),fails);
      for(const [r,fields] of table.rows.entries()){
        const number=(v:string)=>{const [a,b=1]=v.split("/").map(Number);return a/b};
        assert.equal(number(fields[1]),P[r][0]);
        assert.equal(number(fields[2]),expected*B[r][0]);
      }
    }
  }
});
