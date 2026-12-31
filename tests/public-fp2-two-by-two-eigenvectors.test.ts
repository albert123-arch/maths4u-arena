import assert from "node:assert/strict";
import test from "node:test";
import {fp2EigenPairsDeck as deck} from "../src/lib/public-fp2-two-by-two-eigenvectors-deck";
import {pairTrial,fp2EigenPairsLabs,type FP2EigenPairsModel} from "../src/lib/public-fp2-two-by-two-eigenvectors-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 2.4 · Eigenvalues and eigenvectors of two-by-two matrices",()=>{
  checkAdvancedHour(deck,"fp2","fp2_matrices2_eigen",21,[
    1,-1,"~(2,1)^T~",-4,1,"It must send a non-zero vector to zero","-7,10","2,5",4,3,4,
    "-5,5",7,"It satisfies the equation for every scalar","-2,1",-1,0,3,4,"The input is not an eigenvector",
    2,"4,2","-1,1",-4,4,"2,2",5,"1,5","-3,3",-6
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"-8/2")&&ok(12,"-10/2","5")&&ok(29,"-6/2","9/3"));
  assert(!ok(2,"1")&&!ok(7,"7","10")&&!ok(8,"5","2")&&!ok(15,"1","-2"));
  assert(!ok(19,"-4")&&!ok(22,"2","4")&&!ok(28,"5","1")&&!ok(30,"6"));
});

test("9231 FP2 2.4 · check all vector images, characteristic roots and exclusion of zero",()=>{
  for(const key of Object.keys(fp2EigenPairsLabs) as FP2EigenPairsModel[]){
    const lab=fp2EigenPairsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof pairTrial>=pairTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="planeMap");
      const {matrix:M,before,after,guides,focus}=p;
      assert(focus>=0&&focus<before.length);
      assert.equal(after.length,before.length);
      for(const [u,v] of [...before,...after,...guides.flat()]){
        assert(Number.isFinite(u)&&Number.isFinite(v));
        assert(Math.max(Math.abs(u),Math.abs(v))<=5+1e-8,[key,i,j,u,v].join(","));
      }
      const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,[key,i,j,a,b].join(","));
      for(const [[x,y],k] of before.map((p,k)=>[p,k] as const)){
        near(after[k][0],M[0][0]*x+M[0][1]*y);
        near(after[k][1],M[1][0]*x+M[1][1]*y);
      }
      const det=M[0][0]*M[1][1]-M[0][1]*M[1][0];
      if(before.length===3){
        const area=(p:number[][])=>p.reduce((s,[x,y],k)=>s+x*p[(k+1)%3][1]-y*p[(k+1)%3][0],0);
        near(area(after),det*area(before));
      }
      const [x,y]=before[0],[a,b]=after[0],trace=M[0][0]+M[1][1];
      assert(trace**2-4*det>0);
      if(!x&&!y){
        assert.match(report,/Zero input excluded/);
        continue;
      }
      const k=key.endsWith("Root")?i:key.endsWith("Unknown")?-1:a/x;
      const cell=(r:number)=>{const [u,v=1]=table.rows[r][2].split("/").map(Number);return u/v};
      near(cell(0),k*x);
      near(cell(1),k*y);
      const match=a===k*x&&b===k*y;
      assert.equal(report.startsWith("Eigenpair"),match);
      const poly=k*k-trace*k+det;
      if(match)near(poly,0);
      assert(report.includes("Determinant = "+poly+"."));
      if(key.endsWith("Root"))assert.equal(match,i===(j?-1:2));
      if(key.endsWith("Unknown"))assert.equal(match,i===(j?2:-2));
    }
  }
});
