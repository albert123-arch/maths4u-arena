import assert from "node:assert/strict";
import test from "node:test";
import {fp1StretchesShearsDeck as deck} from "../src/lib/public-fp1-stretches-shears-deck";
import {scaleShearTrial,fp1StretchesShearsLabs,type FP1StretchesShearsModel} from "../src/lib/public-fp1-stretches-shears-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 4.6 · Enlargements, stretches and shears",()=>{
  checkAdvancedHour(deck,"fp1","fp1_matrices_stretches_shears",21,[
    [3,-6],"7/2",-2,"Rotation through 180° about O","-3/2,3/2",[-6,4],"1,3/2","Horizontal stretch by 2 then reflection in the y-axis",18,"The y-axis",
    [-1,-1],[2,-1],-2,"-5/2",17,[1,1],1,[4,-1],1,"1/2",
    3,6,"1/2","-1/2,3/2","-1/2",9,"Every triangle keeps its area","1/4",-2,-2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"-6/4","6/4")&&ok(20,"2/4")&&ok(28,"2/8"));
  assert(!ok(1,"-6","3")&&!ok(3,"2")&&!ok(11,"3","-1")&&!ok(22,"-6")&&!ok(24,"3/2","-1/2")&&!ok(30,"6"));
});

test("9231 FP1 4.6 · track axial and oblique shear displacements and compare signed area changes",()=>{
  for(const key of Object.keys(fp1StretchesShearsLabs) as FP1StretchesShearsModel[]){
    const lab=fp1StretchesShearsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof scaleShearTrial>=scaleShearTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const k=i/2;
      if(key==="fp1ScaleTriangle")near(det,k*k);
      if(key==="fp1StretchAxis")near(det,k);
      if(key==="fp1ScaleAbsolute")near(det,(j?-1:1)*(2*k-1));
      if(key==="fp1ShearSigned"||key==="fp1ShearSlope")near(det,1);
      for(const [n,[x,y]] of before.entries()){
        const [u,v]=after[n];
        if(key==="fp1ScaleTriangle")near(Math.hypot(u,v),Math.abs(k)*Math.hypot(x,y));
        if(key==="fp1StretchAxis"){near(j?u:v,j?x:y);near(j?v:u,k*(j?y:x))}
        if(key==="fp1ShearSigned"){near(j?u:v,j?x:y);near(j?v-y:u-x,i*(j?x:y))}
        if(key==="fp1ShearSlope"){
          const s=j?-1:1;
          near(v-y,s*(u-x));
          near(Math.hypot(u-x,v-y),Math.abs(i*(y-s*x))/Math.sqrt(2));
        }
      }
      if(before.length===3)assert.equal(report.includes("Collapsed."),det===0);
    }
  }
});
