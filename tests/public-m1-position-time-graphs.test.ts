import assert from "node:assert/strict";
import test from "node:test";
import {m1PositionGraphsDeck as deck} from "../src/lib/public-m1-position-time-graphs-deck";
import {positionTrial,m1PositionGraphsLabs,type M1PositionGraphsModel} from "../src/lib/public-m1-position-time-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 2.1 · origins, turns, stops, averages, tangents and chords",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_kin_motion",21,[
    2,-14,-5,[-23,23],11,[0,16],[-4,20],18,13,[18,28],2,3,3,5,"There is no single gradient",
    "1/2,3/2","9/2",[0,2],-6,"~-30~|~0~|~18~",-2,0,"7/2","The particle is instantaneously at rest without reversing",
    "13/2","5/2",[2,5],[-6,18],-3,[1,2]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(16,"0.5","1.5")&&ok(17,"4.5")&&ok(25,"6.5"));
  assert(!ok(1,"5")&&!ok(2,"14")&&!ok(3,"29")&&!ok(4,"23","-23")&&!ok(5,"-19"));
  assert(!ok(6,"0","0")&&!ok(7,"-4","12")&&!ok(8,"6")&&!ok(9,"17")&&!ok(10,"28","18"));
  assert(!ok(11,"4")&&!ok(12,"6")&&!ok(13,"-3")&&!ok(14,"3")&&!ok(16,"1.5",".5"));
  assert(!ok(17,"6")&&!ok(18,"2","0")&&!ok(19,"-20")&&!ok(21,"2")&&!ok(22,"4")&&!ok(23,"-3.5"));
  assert(!ok(25,"2.5")&&!ok(26,"-2.5")&&!ok(27,"5","5")&&!ok(28,"6","18")&&!ok(29,"-1.5")&&!ok(30,"1","1.5"));
});

test("9709 M1 2.1 · trace every journey, including corners and stationary points without a turn",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-6);
  for(const key of Object.keys(m1PositionGraphsLabs) as M1PositionGraphsModel[]){
    const lab=m1PositionGraphsLabs[key];
    for(let n=0;n<=8;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],d=positionTrial(key,seed);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),d.report);
      const p=d.trace;
      assert(d.position>=Math.min(d.left,d.right)&&d.position<=Math.max(d.left,d.right));
      assert(d.position>=d.low&&d.position<=d.high);
      assert(d.distance>=Math.abs(d.displacement));
      let distance=0;
      for(let k=1;k<=20*n;k++)distance+=Math.abs(p(k/20)-p((k-1)/20));
      near(d.distance,distance);
      if(n){near(d.mean!*n,p(n)-p(0));near(d.speed!*n,distance)}
      else{assert.equal(d.mean,null);assert.equal(d.speed,null)}
      if(d.origin)near((p(n)-d.left)/(d.right-d.left),(n+1)/10);
      const dt=1e-5;
      if(d.velocity!==null)near(d.velocity,(p(n+dt)-p(n-dt))/(2*dt));
      else assert(Math.abs(p(n+dt)+p(n-dt)-2*p(n))>dt/2);
      if(d.curve&&n===4){
        near(d.velocity!,0);
        assert.equal((p(5)-p(4))*(p(4)-p(3))>0,!!j);
      }
    }
  }
});
