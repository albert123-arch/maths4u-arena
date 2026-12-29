import assert from "node:assert/strict";
import test from "node:test";
import {m1PulleyModelsDeck as deck} from "../src/lib/public-m1-pulley-models-deck";
import {pulleyTrial,m1PulleyModelsLabs,type M1PulleyModelsModel} from "../src/lib/public-m1-pulley-models-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 4.5 · solve with a taut string and recalculate after landing",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_dyn_pulleys",21,[
    [2,24],"75/2","-5/2","The string is taut and inextensible",6,"5/3,50/3",15,"-10/9","21/10","1/5",
    2,[1,45],5,"-5/3",[2,4],"5/2",1,4,5,"2/5","Weight alone","5/16","15/4","3/5,9/5","5/4",
    4,"4/5","5/2,30",-5,"31/10"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"37.5")&&ok(3,"-2.5")&&ok(6,"10/6","100/6")&&ok(22,"0.3125")&&ok(24,"0.6","1.8")&&ok(30,"3.1"));
  assert(!ok(1,"24","2")&&!ok(2,"30")&&!ok(3,"2.5")&&!ok(5,"4")&&!ok(6,"50/3","5/3"));
  assert(!ok(7,"20")&&!ok(8,"0")&&!ok(9,"21")&&!ok(10,"1/3")&&!ok(11,"5")&&!ok(12,"2","40"));
  assert(!ok(13,"-5")&&!ok(14,"5/3")&&!ok(15,"4","2")&&!ok(16,"6.25")&&!ok(17,"2")&&!ok(18,"3"));
  assert(!ok(19,"2.5")&&!ok(20,"1.6")&&!ok(22,"1.25")&&!ok(23,"1.25")&&!ok(24,"1.8","0.6"));
  assert(!ok(25,"1")&&!ok(26,"0.8")&&!ok(27,"1")&&!ok(28,"2.5","40")&&!ok(29,"-10")&&!ok(30,"2.4"));
});

test("9709 M1 4.5 · verify force balance, work, continuity and slack through the apex",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(m1PulleyModelsLabs) as M1PulleyModelsModel[]){
    for(let n=0;n<=12;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=pulleyTrial(key,values);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1PulleyModelsLabs[key].result(values),d.report);
      near(d.tension+d.friction-d.gravity,d.A*d.a);
      near(10*d.B-d.tension,d.B*d.a);
      assert(d.tension>0&&Math.abs(d.friction)<=d.limit);
      if(d.sliding)near(d.friction,-d.limit);
      else if(Math.abs(d.drive)<=d.limit)near(d.a,0);
      else near(d.friction,-Math.sign(d.a)*d.limit);
      if(d.floor||d.drop){
        near(d.u*d.hit+d.a*d.hit*d.hit/2,d.h);
        near((d.A+d.B)*(d.v*d.v-d.u*d.u)/2,d.drive*d.h);
      }
      if(!d.floor)continue;
      if(n<8){
        near(d.fall,d.rise);near(d.speed*d.speed,2*d.a*d.fall);
        assert(d.T>0&&d.fall<d.h);
      }else{
        near(d.T,0);near(d.fall,d.h);near(d.speed**2+20*(d.rise-d.h),d.v**2);
        if(n===8){near(d.time,d.hit);near(d.speed,d.v);near(d.rise,d.h)}
        else assert(d.rise>d.fall);
        if(n===12){near(d.time,d.peak);near(d.speed,0)}
      }
    }
  }
});
