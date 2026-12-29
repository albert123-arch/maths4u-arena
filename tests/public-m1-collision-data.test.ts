import assert from "node:assert/strict";
import test from "node:test";
import {m1CollisionDataDeck as deck} from "../src/lib/public-m1-collision-data-deck";
import {collisionTrial,m1CollisionDataLabs,type M1CollisionDataModel} from "../src/lib/public-m1-collision-data-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 3.4 · check both tests separately, solve paired equations and exclude equality",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_mom_compatibility",21,[
    [4,3],3,6,"It increases by 1 m each second",15,5,[3,9],"They would still be closing",
    "The immediate opening rate is zero",1,[6,-3],"Both checks pass",6,4,[4,0],[1,4],[0,6],[-2,4],
    "8/5,18/5",[-2,4],"6/5",0,"The velocity of A is below 3 m/s",-3,[0,-3],3,[-3,2],6,"Only separation passes",[-2,3]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(19,"1.6","3.6")&&ok(21,"1.2")&&ok(24,"-15/5"));
  assert(!ok(1,"3","4")&&!ok(2,"12")&&!ok(3,"3")&&!ok(5,"5")&&!ok(6,"-5")&&!ok(7,"-3","9"));
  assert(!ok(10,"9")&&!ok(11,"6","3")&&!ok(13,"-6")&&!ok(14,"0")&&!ok(15,"4000","4"));
  assert(!ok(16,"4","1")&&!ok(17,"6","0")&&!ok(18,"2","4")&&!ok(19,"1.6","2")&&!ok(20,"2","4"));
  assert(!ok(21,"6")&&!ok(22,"1")&&!ok(24,"3")&&!ok(25,"0","3")&&!ok(26,"2")&&!ok(27,"3","2"));
  assert(!ok(28,"18/7")&&!ok(30,"3","-2"));
});

test("9709 M1 3.4 · compare the gap at two instants and audit every momentum report",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  const outcomes=new Set<string>();
  for(const key of Object.keys(m1CollisionDataLabs) as M1CollisionDataModel[]){
    for(let n=0;n<=12;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=collisionTrial(key,values);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1CollisionDataLabs[key].result(values),d.report);
      assert(Math.max(Math.abs(d.A),Math.abs(d.B))*.57<6.5);
      if(d.closing){
        assert.equal(d.time!==null,d.A>d.B);
        if(d.time!==null)near(d.time*d.A,d.initial+d.time*d.B);
        else assert(d.initial+10*d.B>=d.initial+10*d.A);
        continue;
      }
      near(d.rate*2,2*d.B-2*d.A);
      const balanced=Math.abs(d.m*(d.u-d.A)-d.M*(d.B-d.U))<1e-8;
      assert.equal(d.valid,(!d.impact||balanced)&&d.A<d.B);
      if(d.reportTest)outcomes.add(d.verdict);
      if(d.bound||d.given){
        assert(balanced);
        if(d.bound)assert.equal(d.A<d.limit,d.valid);
        if(d.given)near(d.B-d.A,n);
      }
      if(d.valid&&d.impact)assert(d.B-d.A<=d.u-d.U+1e-8);
    }
  }
  assert.equal(outcomes.size,3);
});
