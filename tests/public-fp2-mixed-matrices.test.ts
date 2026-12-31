import assert from "node:assert/strict";
import test from "node:test";
import {fp2MatrixProblemsDeck as deck} from "../src/lib/public-fp2-mixed-matrices-deck";
import {matrixProblem,fp2MatrixProblemsLabs,type FP2MatrixProblemsModel} from "../src/lib/public-fp2-mixed-matrices-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 2.10 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fp2","fp2_matrices2_mixed",21,[
    "1,2,3",1,11,"4,1,3","-1,1,-1","-1,1,3","3,-3,0",-4,"3,-1,1",2,
    "2,3,4","57,51,-4","~(3^n-1)/2~","2,-2,-5",83,"3,1,-3","-1/3,1,1/3","-2/3","3,2,4","1/9",
    "1,3","No solution","1,6","-6,-6","-5,5","1/9",-7,11,"8,10,1","1,-2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(17,"-2/6","1","2/6")&&ok(20,"3/27")&&ok(26,"2/18"));
  assert(!ok(5,"1","-1","1")&&!ok(9,"-1","1","3")&&!ok(13,"~(3^n+1)/2~"));
  assert(!ok(18,"2/3")&&!ok(22,"A line of solutions")&&!ok(25,"5","-5"));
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

test("9231 FP2 2.10 · independently verify consistency, eigenpairs, iterates and exceptional shifts",()=>{
  for(const key of Object.keys(fp2MatrixProblemsLabs) as FP2MatrixProblemsModel[]){
    const lab=fp2MatrixProblemsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof matrixProblem>=matrixProblem(key,[i,j,2]),{panel:p,table,report}=trial;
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
      let target:number[][];
      if(key.endsWith("Totals")){
        assert.deepEqual(B,[[5-i],[i],[4-i]]);
        checkEqual(P,[[5],[4],[9]]);
        target=[[5],[4],[9+j]];
        assert.equal(report.includes("No solution"),!!j);
      }else if(key.endsWith("Pair")){
        const roots=[-1,1,3];
        checkEqual(P,B.map(([x])=>[x*roots[(i-1+j)%3]]));
        target=B.map(([x])=>[x*roots[i-1]]);
        assert.equal(report.includes("Wrong pairing"),!!j);
      }else if(key.endsWith("Power")){
        const k=3**i,m=(k+1)/2,n=(k-1)/2;
        checkEqual(A,[[m,n,0],[n,m,0],[0,0,(-1)**i]]);
        target=[[k+1-2*j],[k-1+2*j],[(-1)**i]];
        assert(report.includes("Sum "+2*k+", difference "+(2-4*j)));
      }else if(key.endsWith("Identity")){
        target=[[1,0,0],[0,1,0],[0,0,1]];
        checkEqual(P,target.map((r,h)=>r.map((v,k)=>v-j*A[h][k]/3)));
        assert.deepEqual(p.result?.highlight,[i-1]);
      }else{
        target=[[1],[1-2*j]];
        const det=(2-i)**2-1,consistent=i!==(j?1:3);
        assert(report.includes(det?"Unique solution":consistent?"Infinitely many solutions":"Inconsistent totals"));
        if(consistent)checkEqual(P,target);
        else checkEqual(P,[[0],[0]]);
      }
      const number=(s:string)=>{const [a,b=1]=s.split("/").map(Number);return a/b};
      const col=key.endsWith("Identity")?(i-1)%3:0;
      checkEqual(table.rows.map(r=>r.slice(1).map(number)),P.map((row,h)=>[row[col],target[h][col]]));
      const fail=P.findIndex((row,h)=>row.some((x,k)=>Math.abs(x-target[h][k])>1e-9));
      assert(report.startsWith(fail<0?"All rows agree.":"First mismatch in row "+(fail+1)+"."));
    }
  }
});
