import assert from "node:assert/strict";
import test from "node:test";
import {m1RoughInclineDeck as deck} from "../src/lib/public-m1-rough-incline-deck";
import {inclineTrial,m1RoughInclineLabs,type M1RoughInclineModel} from "../src/lib/public-m1-rough-incline-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 4.3 · resolve the normal force, reverse friction and test for a return",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_dyn_incline",21,[
    25,48,[50,120],-6,[0,70],-10,[-10,-2],"13/2",2,"3/4",2,50,20,"1/2","It decreases",
    14,[7,25],"3/2","The block loses contact","160/3","3/2",5,"It can remain at rest at the friction limit",
    30,-5,2,20,[-7,-5],"50,-25/4","3/4"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"6.5")&&ok(10,"0.75")&&ok(18,"1.5")&&ok(20,"320/6")&&ok(29,"50","-6.25"));
  assert(!ok(1,"50")&&!ok(2,"60")&&!ok(3,"120","50")&&!ok(4,"6")&&!ok(5,"70","0"));
  assert(!ok(6,"10")&&!ok(7,"-10","-10")&&!ok(8,"9.5")&&!ok(9,"-2")&&!ok(10,"4/3"));
  assert(!ok(11,"6")&&!ok(12,"30")&&!ok(13,"40")&&!ok(14,"0.625")&&!ok(16,"50")&&!ok(17,"16","16"));
  assert(!ok(18,"2")&&!ok(20,"32")&&!ok(21,"2")&&!ok(22,"10")&&!ok(24,"40")&&!ok(25,"-11"));
  assert(!ok(26,"4")&&!ok(27,"100")&&!ok(28,"-5","-7")&&!ok(29,"14","-1.75")&&!ok(30,"4/3"));
});

test("9709 M1 4.3 · reconstruct Cartesian resultants and reject tensile reactions",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(m1RoughInclineLabs) as M1RoughInclineModel[]){
    for(let n=0;n<=12;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=inclineTrial(key,values);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1RoughInclineLabs[key].result(values),d.report);
      near(Math.hypot(d.G,d.H),d.W);near(Math.hypot(d.along,d.out),d.P);
      if(!d.support){
        assert(d.angled&&d.out>d.H&&d.a===null&&d.friction===0);
        continue;
      }
      const tangent=d.along+d.friction,normal=d.out+d.R;
      near(tangent*d.cos-normal*d.sin,d.m*d.a!*d.cos);
      near(tangent*d.sin+normal*d.cos-d.W,d.m*d.a!*d.sin);
      if(d.hold){
        near(d.a!,0);assert(Math.abs(d.friction)<=d.mu*d.R);
      }else{
        near(Math.abs(d.friction),d.mu*d.R);
        if(d.friction)assert.equal(d.friction>0,d.down);
      }
      if(d.turn&&j){
        assert.equal(d.hold,d.mu>=d.sin/d.cos-1e-9);
        assert.equal(d.test.limiting,!i&&n===6);
      }
    }
  }
});
