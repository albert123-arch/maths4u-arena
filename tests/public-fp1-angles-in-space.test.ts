import assert from "node:assert/strict";
import test from "node:test";
import {fp1SpaceAnglesDeck as deck} from "../src/lib/public-fp1-angles-in-space-deck";
import {angleTrial,fp1SpaceAnglesLabs,type FP1SpaceAnglesModel} from "../src/lib/public-fp1-angles-in-space-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {cross as product} from "../src/lib/public-fp1-space";
import {dot,length3} from "../src/lib/public-p3-space";

test("9231 FP1 6.6 · directed angle, smaller angle, inclination and inverse constraints",()=>{
  checkAdvancedHour(deck,"fp1","fp1_vectors_angles",21,[
    45,135,"8/9",60,"Their directions are perpendicular","63.4",62,"2/3","sin θ","26.4",
    45,120,-1,0,"63.6",0,0,90,"Undefined",-1,[-2,2],-1,3,[-2,2],-4,"1/2",-2,23,90,[-5,5]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"16/18")&&ok(8,"4/6")&&ok(21,"2","-2")&&ok(24,"2","-2")&&ok(26,"2/4")&&ok(30,"5","-5"));
  assert(!ok(1,"135")&&!ok(2,"45")&&!ok(3,"-8/9")&&!ok(4,"30")&&!ok(6,"26.6")&&!ok(6,"63.43"));
  assert(!ok(7,"28")&&!ok(8,"-2/3")&&!ok(10,"63.6")&&!ok(11,"135")&&!ok(12,"60")&&!ok(13,"1"));
  assert(!ok(14,"180")&&!ok(15,"26.4")&&!ok(16,"1")&&!ok(17,"90")&&!ok(18,"0")&&!ok(20,"1"));
  assert(!ok(21,"2")&&!ok(22,"1")&&!ok(23,"-3")&&!ok(24,"2","2")&&!ok(25,"4")&&!ok(26,"-1/2"));
  assert(!ok(27,"2")&&!ok(28,"67")&&!ok(29,"0")&&!ok(30,"5"));
});

test("9231 FP1 6.6 · normal and inclination complement one another, with radians independent of the view",()=>{
  const near=(a:number,b=0)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(fp1SpaceAnglesLabs) as FP1SpaceAnglesModel[]){
    for(let k=-3;k<=3;k++)for(const i of [0,1]){
      const t=angleTrial(key,[0,k,i,2]),{a,b,angle,mixed,scene,projection}=t;
      const other=angleTrial(key,[7,k,1-i,2]);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      for(let j=0;j<=12;j++)assert.equal(fp1SpaceAnglesLabs[key].result([j,k,i,2]),t.report);
      const r=angle*Math.PI/180;
      assert(angle>=0&&angle<=90);
      const sine=length3(product(a,b))/(length3(a)*length3(b));
      near(mixed?Math.cos(r):Math.sin(r),sine);
      if(mixed){
        near(angle+t.acute,90);near(dot(projection,b));near(Math.cos(r),length3(projection)/length3(a));
      }
      if(t.lines||t.planes||key==="fp1LineIncline"){
        near(angle,other.angle);near(t.directed+other.directed,180);
      }
      if(key==="fp1AngleLimits")near(angle+other.angle,90);
      if(key==="fp1AngleSolve")assert.equal(Math.abs(angle-45)<1e-7,Math.abs(k)===(i?1:2));
      const arc=scene.segments.filter(s=>s[2]==="line");
      assert.equal(arc.length,angle===0?0:12);
      if(arc.length){
        const p=arc[0][0],q=arc.at(-1)![1];
        near(dot(p,q),.36*Math.cos(r));
      }
    }
  }
});
