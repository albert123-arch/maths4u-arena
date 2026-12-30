import assert from "node:assert/strict";
import test from "node:test";
import {fp1InvariantLinesDeck as deck} from "../src/lib/public-fp1-invariant-lines-deck";
import {invariantLineTrial,fp1InvariantLinesLabs,type FP1InvariantLinesModel} from "../src/lib/public-fp1-invariant-lines-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 4.9 · Invariant lines",()=>{
  checkAdvancedHour(deck,"fp1","fp1_matrices_invariants",21,[
    [9,9],[-1,1],"5/4",0,"The whole line is invariant and only O is fixed on it",
    -3,7,-2,1,0,1,2,[3,6],3,0,[3,5],[-2,-2],-5,"~b=0~ only",8,
    2,-1,1,6,0,[-2,1],"3/2",[-2,3],-1,2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"10/8")&&ok(27,"6/4")&&ok(29,"-2/2"));
  assert(!ok(1,"3","3")&&!ok(2,"1","-1")&&!ok(4,"1")&&!ok(12,"1")&&!ok(15,"1")&&!ok(19,"All real b")&&!ok(26,"1","-2"));
});

test("9231 FP1 4.9 · check line images, missing verticals, clipped endpoints and genuine collapse",()=>{
  for(const key of Object.keys(fp1InvariantLinesLabs) as FP1InvariantLinesModel[]){
    const lab=fp1InvariantLinesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof invariantLineTrial>=invariantLineTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      assert(p.loci);
      const {source,target}=p.loci;
      const [[x,y],[u,v]]=source;
      const onLine=([a,b]:number[])=>Math.abs((b-y)*(u-x)-(a-x)*(v-y))<1e-8;
      assert(onLine(before[0]));
      for(const [a,b] of [...source,...target??[]])near(Math.max(Math.abs(a),Math.abs(b)),5);
      const dx=M[0][0]*(u-x)+M[0][1]*(v-y),dy=M[1][0]*(u-x)+M[1][1]*(v-y);
      if(target){
        assert.equal(target.length,2);
        assert(Math.hypot(dx,dy)>1e-8);
        for(const [a,b] of target)near(dx*(b-after[0][1])-dy*(a-after[0][0]),0);
        assert.equal(report.startsWith("Invariant"),target.every(onLine));
      }else{
        near(dx,0);near(dy,0);near(det,0);
        assert(report.startsWith("Collapsed"));
      }
      const invariant=key==="fp1LineSlope"?!j&&Math.abs(i)===1:
        key==="fp1LineVertical"?!j:key==="fp1LineCollapse"?i===2:key==="fp1LineOffset"?!j||i===0:i===(j?-1:2);
      assert.equal(report.startsWith("Invariant"),invariant);
      assert.equal(!target,key==="fp1LineCollapse"&&i===(j?-1:1));
    }
  }
});
