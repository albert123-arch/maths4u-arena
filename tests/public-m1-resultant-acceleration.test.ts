import assert from "node:assert/strict";
import test from "node:test";
import {m1ResultantAccelerationDeck as deck} from "../src/lib/public-m1-resultant-acceleration-deck";
import {resultantTrial,m1ResultantAccelerationLabs,type M1ResultantAccelerationModel} from "../src/lib/public-m1-resultant-acceleration-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 4.1 · force components, resistance, balance and the first stop",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_dyn_resultant",21,[
    80,2,4,[12,1],"3,3/2",[12,3],"-5/2",2,[-12,-3],"It increases",8,25,18,"3/2",6,
    12,42,13,"It moves in a straight line at constant velocity",8,4,[6,36],[24,108],17,16,16,8,"-5/2",-2,[11,28]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"3","1.5")&&ok(7,"-2.5")&&ok(14,"1.5")&&ok(28,"-10/4"));
  assert(!ok(1,"8")&&!ok(2,"18")&&!ok(3,"0.004")&&!ok(4,"120","0.1")&&!ok(5,"3","6"));
  assert(!ok(6,"28","7")&&!ok(7,"2.5")&&!ok(8,"40/7")&&!ok(9,"12","3")&&!ok(11,"16"));
  assert(!ok(12,"11")&&!ok(13,"-6")&&!ok(14,"6")&&!ok(15,"-6")&&!ok(16,"0"));
  assert(!ok(17,"0")&&!ok(18,"12")&&!ok(20,"64/3")&&!ok(21,"20")&&!ok(22,"6","72"));
  assert(!ok(23,"24","144")&&!ok(24,"10")&&!ok(25,"32")&&!ok(26,"7")&&!ok(27,"-8"));
  assert(!ok(28,"2.5")&&!ok(29,"2")&&!ok(30,"11","44"));
});

test("9709 M1 4.1 · check force direction under axis reversal and all feasible resistance settings",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9);
  for(const key of Object.keys(m1ResultantAccelerationLabs) as M1ResultantAccelerationModel[]){
    for(let n=0;n<=12;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=resultantTrial(key,values);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1ResultantAccelerationLabs[key].result(values),d.report);
      near(d.sign*d.a*d.m,d.P-d.R);
      assert(d.m>0&&d.P>=0);
      if(d.drive)near(d.a,-resultantTrial(key,[n,i,1-j,2]).a);
      if(d.drag){
        near(d.a,(n-6)/2);
        assert.equal(d.possible,d.a<=d.P/d.m);
        assert.equal(d.report.includes("Impossible"),!d.possible);
      }else assert(d.possible);
      if(d.cruise){
        assert(d.v>0);
        assert.equal(d.v===d.u,d.P===d.R);
      }
      if(d.clock){
        near((d.v+d.u)*d.t/2,d.position);
        near(d.m*(d.v-d.u),(d.P-d.R)*d.t);
        assert(d.position>=d.left&&d.position<=d.right&&d.v>=d.low&&d.v<=d.high);
      }
      if(d.load)near(d.m*d.a,j?12:6);
    }
  }
});
