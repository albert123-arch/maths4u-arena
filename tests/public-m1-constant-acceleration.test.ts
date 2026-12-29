import assert from "node:assert/strict";
import test from "node:test";
import {m1ConstantAccelerationDeck as deck} from "../src/lib/public-m1-constant-acceleration-deck";
import {accelerationTrial,m1ConstantAccelerationLabs,type M1ConstantAccelerationModel} from "../src/lib/public-m1-constant-acceleration-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 2.3 · signed quantities, braking, maximum height and roots in context",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_kin_constant",21,[
    10,17,[2,6],"Speed rises as velocity falls",-2,45,18,-60,54,[0,8],24,12,"-5/2","9/4",-6,
    [2,20],[0,-10],[-40,10],25,[3,30],[1,5],7,"16/5",[5,-20],1,40,8,"11,-3/2",[4,2],[4,25]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(13,"-2.5")&&ok(14,"2.25")&&ok(21,"5","1")&&ok(23,"3.2")&&ok(28,"11","-1.5"));
  assert(!ok(1,"6")&&!ok(2,"-7")&&!ok(3,"2","-6")&&!ok(5,"-1.5")&&!ok(6,"25"));
  assert(!ok(7,"24")&&!ok(8,"60")&&!ok(9,"-18")&&!ok(10,"0","0")&&!ok(11,"48"));
  assert(!ok(12,"-12")&&!ok(13,"2.5")&&!ok(14,"1.5")&&!ok(15,"6")&&!ok(16,"2","40"));
  assert(!ok(17,"0","0")&&!ok(18,"40","-10")&&!ok(19,"15")&&!ok(20,"-3","30"));
  assert(!ok(21,"1")&&!ok(22,"-1")&&!ok(23,"4")&&!ok(24,"1","20")&&!ok(25,"2"));
  assert(!ok(26,"20")&&!ok(27,"32")&&!ok(28,"11","1.5")&&!ok(29,"4","32")&&!ok(30,"4","-25"));
});

test("9709 M1 2.3 · check the trapezium rule for linear velocity and the two launch conventions",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(m1ConstantAccelerationLabs) as M1ConstantAccelerationModel[]){
    for(let n=0;n<=12;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=accelerationTrial(key,values);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1ConstantAccelerationLabs[key].result(values),d.report);
      near((d.u+d.v)*d.t/2,d.s);
      near(d.v**2-(d.u**2),2*d.a*d.s);
      if(d.vertical){
        near(d.height(d.end),0);
        near(d.vel(d.peak),0);
        near(d.height(d.peak),d.top);
        near(d.height(d.t),d.h0+d.u**2/20-d.v**2/20);
        assert(d.height(d.t)>=-1e-8&&d.height(d.t)<=d.top+1e-8);
        if(d.flight){
          const reversed=accelerationTrial(key,[n,i,1-j,2]);
          near(d.v,-reversed.v);near(d.s,-reversed.s);
          near(d.height(d.t),reversed.height(d.t));
        }else{
          assert.equal(d.valid.length,i?1:2);
          for(const time of d.candidates)near(d.height(time),d.goal);
          if(i)assert(d.candidates[0]<0&&d.report.includes("Reject"));
          else near(d.valid[0]+d.valid[1],2*d.peak);
        }
      }else{
        assert(d.position>=d.left&&d.position<=d.right);
        assert(d.trace(d.t)>=d.low&&d.trace(d.t)<=d.high);
        if(d.displace)near(d.s-d.second!(d.t),d.a*d.t*d.t/2);
        if(d.brake){
          near(d.vel(d.end),0);assert(d.v>=0);
          near(d.pos(d.end),-(d.u**2)/(2*d.a));
        }
      }
    }
  }
});
