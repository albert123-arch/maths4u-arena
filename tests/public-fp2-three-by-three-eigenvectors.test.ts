import assert from "node:assert/strict";
import test from "node:test";
import {fp2SpatialEigenvectorsDeck as deck} from "../src/lib/public-fp2-three-by-three-eigenvectors-deck";
import {spatialTrial,fp2SpatialEigenvectorsLabs,type FP2SpatialEigenvectorsModel} from "../src/lib/public-fp2-three-by-three-eigenvectors-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 2.5 · Eigenvalues and eigenvectors of three-by-three matrices",()=>{
  checkAdvancedHour(deck,"fp2","fp2_matrices2_eigen3",21,[
    "-2,1,4",-1,0,"-2,-4,-4","1,-1,1",-2,"0,4,5","2,2,0",-3,"-3,1,3",
    "1,-5,6","-1,2,3","1,2,4",27,"-2,2",-4,1,-1,"2,2,-4","-4,-4,8",
    0,"3,-3,0","Nothing about whether six is an eigenvalue",5,"~0,2,4~",0,1,"-6,0",-6,"10,10,10"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"-4/2","-8/2","-4")&&ok(20,"-4","-4","16/2"));
  assert(!ok(1,"4","-2","1")&&!ok(2,"1")&&!ok(3,"1")&&!ok(12,"1","2","3"));
  assert(!ok(15,"-2","-2")&&!ok(22,"0","0","0")&&!ok(29,"6"));
});

test("9231 FP2 2.5 · verify every characteristic root, vector image and change of direction",()=>{
  for(const key of Object.keys(fp2SpatialEigenvectorsLabs) as FP2SpatialEigenvectorsModel[]){
    const lab=fp2SpatialEigenvectorsLabs[key];
    for(let i=1;i<=3;i++)for(let j=0;j<=1;j++){
      const t=spatialTrial(key,[0,i,j,2]),{scene,A,v,w,value}=t;
      const [a,b,c]=A.map((row,index)=>row.map((x,h)=>index===h?x-value:x));
      const det=a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
      assert(Math.abs(det)<1e-8);
      const expected=A.map(row=>row.reduce((s,x,h)=>s+x*v[h],0));
      for(let h=0;h<3;h++)assert(Math.abs(w[h]-expected[h])<1e-8);
      const pair=v.some(x=>x!==0)&&expected.every((x,h)=>Math.abs(x-value*v[h])<1e-8);
      assert.equal(t.report.startsWith("Eigenpair"),pair);
      assert(scene.points.every(([,p])=>p.every(Number.isFinite)));
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      for(let turn=0;turn<=12;turn++){
        assert.equal(lab.result([turn,i,j,2]),t.report);
        assert.deepEqual(spatialTrial(key,[turn,i,j,0]).scene,scene);
      }
      assert.equal(pair,!j||key.endsWith("Symmetric"));
      assert(scene.points.some(([name,p])=>name==="V"&&p===v));
      const roots=[1,2,3].map(n=>spatialTrial(key,[0,n,j,0]).value);
      assert.equal(new Set(roots).size,3);
      assert.equal(roots.reduce((a,b)=>a+b,0),A[0][0]+A[1][1]+A[2][2]);
    }
  }
});
