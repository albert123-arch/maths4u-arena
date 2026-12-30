import assert from "node:assert/strict";
import test from "node:test";
import {fp1DeterminantsDeck as deck} from "../src/lib/public-fp1-determinants-singularity-deck";
import {determinantTrial,fp1DeterminantsLabs,type FP1DeterminantsModel} from "../src/lib/public-fp1-determinants-singularity-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {determinant} from "../src/lib/public-fp1-matrix";
import katex from "katex";


test("9231 FP1 4.2 · Determinants and singularity",()=>{
  checkAdvancedHour(deck,"fp1","fp1_matrices_determinants",21,[
    -3,0,18,2,"It has an inverse",-18,-6,[10,-10],4,-11,
    1,39,[3,0,36],-25,-19,-6,14,6,8,-40,
    [-2,2],3,4,"~(t+1)^2+3~",[-1,0,3],1,-10,7,-18,-10
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"20/2","-20/2")&&ok(27,"-20/2"));
  assert(!ok(1,"3")&&!ok(7,"6")&&!ok(12,"-39")&&!ok(20,"-10")&&!ok(21,"2","-2")&&!ok(26,"2"));
});
function det(m:number[][]){
  const [[a,b,c],[d,e,f]]=m;
  if(m.length===2)return a*e-b*d;
  const [g,h,i]=m[2];
  return a*e*i+b*f*g+c*d*h-c*e*g-b*d*i-a*f*h;
}
test("Reject non-square arrays before determinant expansion",()=>{
  assert.throws(()=>determinant([[0,1]]),RangeError);
  assert.equal(determinant([[3]]),3);
});
test("9231 FP1 4.2 · test each signed minor, expansion and elementary row change against an independent determinant",()=>{
  for(const key of Object.keys(fp1DeterminantsLabs) as FP1DeterminantsModel[]){
    const lab=fp1DeterminantsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof determinantTrial>=determinantTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      if(key==="fp1DetCross"||key==="fp1DetFamily"){
        assert.deepEqual(A,B);
        assert.equal(P[0][0]+P[0][1],det(A));
        assert.equal(report.startsWith("Singular."),det(A)===0);
        if(key==="fp1DetFamily")assert.equal(det(A),j?(i-1)**2+4:i*i-4);
      }
      if(key==="fp1DetDelete"){
        const r=Math.floor((i-1)/3),c=(i-1)%3;
        assert.deepEqual(B,A.filter((_,k)=>k!==r).map(row=>row.filter((_,k)=>k!==c)));
        assert(Math.abs(P[r][c]-(-1)**(r+c)*det(B))<1e-9);
        for(let n=0;n<3;n++)assert.equal(A[n].reduce((s,v,k)=>s+v*P[n][k],0),det(A));
      }
      if(key==="fp1DetExpand"){
        assert.equal(det(A),39);assert.equal(P[0].reduce((s,v)=>s+v),det(A));
        A.forEach((_,n)=>{
          const r=j?n:i-1,c=j?i-1:n;
          assert.equal(P[0][n],A[r][c]*B[r][c]);
        });
      }
      if(key==="fp1DetRows"){
        assert.equal(det(A),det(B));assert.equal(det(P),j?-det(B):det(B));
        assert.deepEqual(B[1],A[1].map((v,k)=>v+i*A[0][k]));
      }
    }
  }
});
