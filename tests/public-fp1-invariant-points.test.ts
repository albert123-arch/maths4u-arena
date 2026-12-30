import assert from "node:assert/strict";
import test from "node:test";
import {fp1InvariantPointsDeck as deck} from "../src/lib/public-fp1-invariant-points-deck";
import {fixedPointTrial,fp1InvariantPointsLabs,type FP1InvariantPointsModel} from "../src/lib/public-fp1-invariant-points-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 4.8 · Invariant points",()=>{
  checkAdvancedHour(deck,"fp1","fp1_matrices_fixed_points",21,[
    [2,0],0,-1,"The x-axis",7,[-1,-1],2,1,"Every point",0,1,0,[-1,-1],0,[0,0],
    [-2,0],[0,2],1,-1,7,2,0,0,[0,3],"7/2","The line is invariant with one fixed point",3,0,3,2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(19,"-2/2")&&ok(24,"0","6/2")&&ok(25,"14/4"));
  assert(!ok(1,"4","2")&&!ok(4,"Only O")&&!ok(7,"1")&&!ok(10,"1")&&!ok(17,"2","0")&&!ok(26,"Every point is fixed"));
});

test("9231 FP1 4.8 · verify both fixed-point equations, determinant conditions and level sets",()=>{
  for(const key of Object.keys(fp1InvariantPointsLabs) as FP1InvariantPointsModel[]){
    const lab=fp1InvariantPointsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof fixedPointTrial>=fixedPointTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const fixed=before.map(([x,y],n)=>after[n][0]===x&&after[n][1]===y);
      const D=1+det-M[0][0]-M[1][1];
      assert.equal(report.includes("P fixed."),fixed[0]);assert.equal(report.includes("Q fixed."),fixed[1]);
      assert(report.includes("det(M − I) = "+D+"."));
      if(key==="fp1FixedTest")assert.deepEqual(fixed,[i===0,true]);
      if(key==="fp1FixedTurn")assert.deepEqual(fixed,[!!j||!i,!!j]);
      if(key==="fp1FixedPair")assert.deepEqual(fixed,[!j&&i===1,!j]);
      if(key==="fp1FixedParameter"){
        near(D,i*(i-2));assert.deepEqual(fixed,[i===2*j,i===2-2*j]);
      }
      if(key==="fp1FixedLevel"){
        assert.deepEqual(fixed,[!j&&!i,!j&&!i]);
        for(const p of after)near(p[1],i);
        assert.notEqual(after[0][0],after[1][0]);
      }
    }
  }
});
