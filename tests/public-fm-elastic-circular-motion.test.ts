import assert from "node:assert/strict";
import test from "node:test";
import {fmElasticOrbitDeck as deck} from "../src/lib/public-fm-elastic-circular-motion-deck";
import {elasticOrbit,fmElasticOrbitLabs,type FMElasticOrbitModel} from "../src/lib/public-fm-elastic-circular-motion-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 4.8 · Elastic circular motion",()=>{
  checkAdvancedHour(deck,"fm","fm_hooke_circular",21,[
    "~L\\sin\\theta~",20,"1,3","16/5,12/5",18,"A vertical string has zero sine",4,"2,5",5,30,
    "Weight and normal reaction","20,60","40/3","5/2",0,3,2,"10/3",-3,"2/5",
    20,"3/2,11/2","5/2",90,2,80,"40/7","12/5,50/9","4/3,4","7/2,15"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"3.2","2.4")&&ok(14,"2.5")&&ok(20,"0.4")&&ok(30,"3.5","15"));
  assert(!ok(3,"3","1")&&!ok(5,"30")&&!ok(8,"5","2")&&!ok(19,"3")&&!ok(22,"1.5","4")&&!ok(29,"4","4/3"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 4.8 · resolve three-dimensional conical geometry and both disc limits",()=>{
  for(const key of Object.keys(fmElasticOrbitLabs) as FMElasticOrbitModel[]){
    const lab=fmElasticOrbitLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=elasticOrbit(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      assert(d.T>0&&d.w>0&&d.r>0);
      close(d.T,d.k*(d.L-d.l));close(d.radial,d.m*d.r*d.w2);
      if(d.cone){
        close(d.h*d.w2,10);close(d.T*d.c,d.weight);
        close(d.T*d.s,d.radial);close(Math.hypot(d.r,d.h),d.L);
        assert(d.L>d.h&&d.k>d.m*d.w2);
      }else if(d.ring){
        close(d.T,10*d.hanger);close(d.L,d.r+d.h);assert(d.h>0);
      }else{
        close(d.r,d.L);close(Math.abs(d.radial-d.T),d.limit);
        if(d.rough)assert(i?d.radial>d.T:d.radial<d.T);
      }
      for(let n=0;n<=64;n++){
        const p=d.at(n/4);close(Math.hypot(p.x,p.z),d.r);
        close(p.angle,p.time*d.w);
        close(Math.hypot(p.z*d.w,p.x*d.w),d.r*d.w);
      }
    }
  }

});
