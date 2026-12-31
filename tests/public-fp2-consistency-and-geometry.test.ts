import assert from "node:assert/strict";
import test from "node:test";
import {fp2SystemGeometryDeck as deck} from "../src/lib/public-fp2-consistency-and-geometry-deck";
import {consistencyTrial,fp2SystemGeometryLabs,type FP2SystemGeometryModel} from "../src/lib/public-fp2-consistency-and-geometry-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {dot,type V} from "../src/lib/public-p3-space";
import katex from "katex";


test("9231 FP2 2.2 · Consistency and geometrical interpretation",()=>{
  checkAdvancedHour(deck,"fp2","fp2_matrices2_consistency",21,[
    "3,0,-1","1,-1,0",1,3,"6,-2,-3",2,"3,3","-2,1,1","A line","-3,-1",
    2,-15,2,"2,3,-4",1,0,"A line","0,2,1",-1,"There cannot be exactly one common point",
    3,0,"0,0,1","0,-1",2,9,3,"-1,5,-1",2,2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"2/2","-2/2","0")&&ok(8,"-4/2","1","1")&&ok(26,"18/2"));
  assert(!ok(1,"3","-1","0")&&!ok(7,"-1","-1")&&!ok(10,"3","1")&&!ok(12,"15"));
  assert(!ok(16,"1")&&!ok(19,"1")&&!ok(21,"1")&&!ok(29,"1"));
});

function rank(input:number[][]){
  const a=input.map(r=>r.slice());
  let pivots=0;
  for(let c=0;c<a[0].length;c++){
    const j=a.findIndex((r,h)=>h>=pivots&&Math.abs(r[c])>1e-8);
    if(j<0)continue;
    [a[pivots],a[j]]=[a[j],a[pivots]];
    const row=a[pivots++];
    for(let h=pivots;h<a.length;h++){
      const r=a[h],f=r[c]/row[c];
      for(let l=c;l<r.length;l++)r[l]-=f*row[l];
    }
  }
  return pivots;
}

test("9231 FP2 2.2 · classify every geometric configuration independently by elimination and check every patch",()=>{
  for(const key of Object.keys(fp2SystemGeometryLabs) as FP2SystemGeometryModel[]){
    const lab=fp2SystemGeometryLabs[key];
    for(let k=-2;k<=2;k++)for(let h=0;h<=1;h++){
      const t=consistencyTrial(key,[0,k,h,2]),{scene,system:{rows,rhs},marker}=t;
      const r=rank(rows),aug=rank(rows.map((row,i)=>[...row,rhs[i]]));
      assert.equal(t.kind,r<aug?"none":r===3?"point":r===2?"line":"plane");
      assert.equal(t.det!==0,r===3);
      assert.equal(Boolean(marker),r===aug);
      const on=(p:V,i:number)=>Math.abs(dot(rows[i],p)-rhs[i])<1e-7;
      if(marker)assert(rows.every((_,i)=>on(marker,i)));
      assert(scene.faces?.length);
      for(let i=0;i<3;i++)assert(scene.faces.some(f=>f.every(p=>on(p,i))));
      for(const [a,b,type] of scene.segments){
        assert([...a,...b].every(Number.isFinite));
        if(type==="line")assert(rows.filter((_,i)=>on(a,i)&&on(b,i)).length>=2);
      }
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      for(let turn=0;turn<=12;turn++){
        assert.equal(lab.result([turn,k,h,2]),t.report);
        assert.deepEqual(consistencyTrial(key,[turn,k,h,0]).scene,scene);
      }
      if(key.endsWith("Triangle"))assert.equal(scene.segments.filter(s=>s[2]==="line").length,k?3:1);
      if(key.endsWith("Sheet"))assert.equal(scene.faces.length,1);
      if(key.endsWith("Line")&&!h)assert.deepEqual(marker,[1-k,k,1-k]);
    }
  }
});
