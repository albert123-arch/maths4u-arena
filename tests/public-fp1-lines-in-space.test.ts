import assert from "node:assert/strict";
import test from "node:test";
import {fp1SpaceLinesDeck as deck} from "../src/lib/public-fp1-lines-in-space-deck";
import {spaceLineTrial,fp1SpaceLinesLabs,type FP1SpaceLinesModel} from "../src/lib/public-fp1-lines-in-space-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {cross,linePair} from "../src/lib/public-fp1-space";
import {dot,from,length3,walk,type V} from "../src/lib/public-p3-space";

test("9231 FP1 6.3 · test point membership and keep distinct parameters for a pair",()=>{
  checkAdvancedHour(deck,"fp1","fp1_vectors_lines",21,[
    [3,0,1],[-3,6,2],5,"0 ≤ s ≤ 1",15,2,"y",1,5,"-1/2",
    "Parallel and distinct",-3,-3,-3,"The lines are parallel or coincident",
    [2,-1],[3,1,2],"1/2,1/3",3,3,1,1,3,"Skew","Skew",5,"The lines could still intersect",
    [-1,3,5],"Coincident",7
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(10,"-2/4")&&ok(18,"2/4","3/9"));
  assert(!ok(1,"2","1","-1")&&!ok(2,"3","-6","-2")&&!ok(3,"-1")&&!ok(5,"5"));
  assert(!ok(6,"-2")&&!ok(8,"4")&&!ok(9,"1")&&!ok(10,"1/2")&&!ok(12,"-2")&&!ok(13,"3")&&!ok(14,"3"));
  assert(!ok(16,"-1","2")&&!ok(17,"2","-1")&&!ok(18,"1/3","1/2")&&!ok(19,"6")&&!ok(20,"7"));
  assert(!ok(21,"-1")&&!ok(22,"2")&&!ok(23,"1")&&!ok(26,"-5")&&!ok(28,"-3","2","1")&&!ok(30,"-1"));
});

test("9231 FP1 6.3 · line classification survives a change of view and an exchange of lines",()=>{
  const near=(x:number,y=0)=>assert(Math.abs(x-y)<1e-8);
  const same=(a:V,b:V)=>near(length3(from(a,b)));
  for(const key of Object.keys(fp1SpaceLinesLabs) as FP1SpaceLinesModel[]){
    for(let n=0;n<=6;n++)for(const i of [0,1]){
      const d=spaceLineTrial(key,[0,n,i,2]),{p,q,u,v,a,b,pair}=d;
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(let turn=0;turn<=12;turn++)assert.equal(fp1SpaceLinesLabs[key].result([turn,n,i,2]),d.report);
      if(key==="fp1LineWalk"){
        same(p,spaceLineTrial(key,[0,6-n,1-i,2]).p);near(length3(from(a,p)),Math.abs(n-3)*Math.sqrt(6));
      }
      if(key==="fp1LineTest")assert.equal(d.equal,i===0&&n===5);
      if(key==="fp1LineOverlap"){
        near(length3(cross(u,v)));assert.equal(pair.kind,n===3?"coincident":"parallel");
      }
      if(key==="fp1LineMeeting"){
        assert.equal(d.equal,i===0&&n===5);assert.equal(pair.kind,"intersecting");
        near(pair.s,2);near(pair.t,-1);
      }
      if(key==="fp1LineSkew"){
        near(p[0],q[0]);near(p[1],q[1]);
        assert.equal(pair.kind,n===3+2*i?"intersecting":"skew");assert.equal(d.equal,n===3+2*i);
      }
      const other=linePair(b,v,a,u);
      assert.equal(other.kind,pair.kind);
      if(pair.p&&other.p){
        same(pair.p,other.q);same(pair.q,other.p);
        same(walk(a,u,pair.s),pair.p);same(walk(b,v,pair.t),pair.q);
        near(dot(from(pair.p,pair.q),u));near(dot(from(pair.p,pair.q),v));
      }
    }
  }
});
