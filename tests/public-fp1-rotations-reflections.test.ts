import assert from "node:assert/strict";
import test from "node:test";
import {fp1PlaneMapsDeck as deck} from "../src/lib/public-fp1-rotations-reflections-deck";
import {planeMapTrial,fp1PlaneMapsLabs,type FP1PlaneMapsModel} from "../src/lib/public-fp1-rotations-reflections-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 4.5 · Rotations and reflections",()=>{
  checkAdvancedHour(deck,"fp1","fp1_matrices_plane_maps",21,[
    [0,1],[0,1],[-2,3],"Translation by (2, 1)",-7,[-1,3],[1,-3],[3,1],"Rotation 120° anticlockwise about O",1,
    [3,-1],45,[2,-1],22.5,-1,[2,1],"1/2",4,[-2,1],"14/5,2/5",
    [-2,1],[1,1,2],[-2,-1],1,2,"Reflection in a line through O",270,[1,-1],"-1/2",67.5
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(14,"45/2")&&ok(20,"28/10","2/5")&&ok(29,"-2/4"));
  assert(!ok(1,"1","0")&&!ok(7,"-1","3")&&!ok(12,"90")&&!ok(15,"1")&&!ok(22,"2","1","1")&&!ok(27,"-90"));
});

test("9231 FP1 4.5 · preserve lengths, test perpendicular bisectors and distinguish orientation",()=>{
  for(const key of Object.keys(fp1PlaneMapsLabs) as FP1PlaneMapsModel[]){
    const lab=fp1PlaneMapsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof planeMapTrial>=planeMapTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const reflection=["fp1MapRational","fp1MapMirror"].includes(key)||key!=="fp1MapSpin"&&!!j;
      near(det,reflection?-1:1);
      for(const [k,[x,y]] of before.entries()){
        const [u,v]=after[k];
        near(u*u+v*v,x*x+y*y);
        if(reflection){
          const [[a,b],[c,d]]=guides[0];
          near((x+u)*(d-b)-(y+v)*(c-a),0);
          near((x-u)*(c-a)+(y-v)*(d-b),0);
          near(M[0][0]*u+M[0][1]*v,x);
          near(M[1][0]*u+M[1][1]*v,y);
        }
      }
      if(key==="fp1MapRational")assert.equal(report.startsWith("On the mirror"),i===(j?4:1));
      if(key==="fp1MapSpin"){
        const angle=(j?-1:1)*i*Math.PI/6;
        near(3*after[0][0]+after[0][1],10*Math.cos(angle));
        near(3*after[0][1]-after[0][0],10*Math.sin(angle));
      }
      if(key==="fp1MapTriangle")assert.equal(report.startsWith("Clockwise."),!!j);
    }
  }
});
