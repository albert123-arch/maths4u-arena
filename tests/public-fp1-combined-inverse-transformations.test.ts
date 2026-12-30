import assert from "node:assert/strict";
import test from "node:test";
import {fp1CompositionsDeck as deck} from "../src/lib/public-fp1-combined-inverse-transformations-deck";
import {compositionTrial,fp1CompositionsLabs,type FP1CompositionsModel} from "../src/lib/public-fp1-combined-inverse-transformations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 4.7 · Combined and inverse transformations",()=>{
  checkAdvancedHour(deck,"fp1","fp1_matrices_composition",21,[
    "~DR~",[-2,1],[-1,2],[0,-4],1,[-1,3],[1,-3],135,135,[-1,-1],
    -2,[2,1],[2,0],"Infinitely many",0,[4,1],[2,1],"1/2,-1/2",-2,"~A^{-1}B^{-1}C^{-1}~",
    2,"-1/4","4/3",[2,-2],"Anticlockwise",4,7,[-3,0],[1,1],[4,-1]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(18,"2/4","-3/6")&&ok(23,"8/6"));
  assert(!ok(1,"~RD~")&&!ok(3,"-2","1")&&!ok(8,"67.5")&&!ok(14,"Exactly one")&&!ok(22,"1/4")&&!ok(27,"14"));
});

test("9231 FP1 4.7 · check ordered compositions by applying their component maps independently",()=>{
  for(const key of Object.keys(fp1CompositionsLabs) as FP1CompositionsModel[]){
    const lab=fp1CompositionsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof compositionTrial>=compositionTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      for(const [n,[x,y]] of before.entries()){
        const [u,v]=after[n];
        if(key==="fp1ComposeSides"){
          near(u,j?-y:-i*y);near(v,j?i*x:x);near(det,i);
        }
        if(key==="fp1ComposeMirrors"){
          const a=i*Math.PI*(j?-1:1)/4;
          near(u,x*Math.cos(a)-y*Math.sin(a));
          near(v,x*Math.sin(a)+y*Math.cos(a));near(det,1);
        }
        if(key==="fp1ComposeRecover"){
          near(u,n===0?2:j?4:i);near(v,n===0?1:j?2:1);
          const [a,b]=before;near(a[0]*b[1]-a[1]*b[0],j?0:-2);
          near(M[0][0],j?i:1+i/2);
        }
        if(key==="fp1ComposeUndo"){
          near(j?x:u,j?2*u+i*v:2*x+i*y);near(v,y);near(det,j?0.5:2);
        }
        if(key==="fp1ComposeArea"){
          near(i*u+v,x);near(j?-v:v,y);near(det,(j?-1:1)/i);
        }
      }
    }
  }
});
