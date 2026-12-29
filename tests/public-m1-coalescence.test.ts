import assert from "node:assert/strict";
import test from "node:test";
import {m1CoalescenceDeck as deck} from "../src/lib/public-m1-coalescence-deck";
import {coalescenceTrial,m1CoalescenceLabs,type M1CoalescenceModel} from "../src/lib/public-m1-coalescence-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 3.3 · common direction, cancellation, inverse data and weighted velocity",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_mom_coalescence",21,[
    "9/2",3,[6,12],"3/2",7,"6/5","-9/4,9/4",-1,"Left",8,-4,6,"6/5","5/8",[10,6],
    6,11,-3,4,12,6,8,4,6,"1",6,"It stays the same",-1,9,"5/7"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"4.5")&&ok(6,"1.2")&&ok(7,"-2.25","2.25")&&ok(14,"0.625")&&ok(30,"10/14"));
  assert(!ok(1,"9")&&!ok(2,"4.5")&&!ok(3,"6","36")&&!ok(4,"15")&&!ok(5,"6"));
  assert(!ok(6,"3.6")&&!ok(7,"2.25","2.25")&&!ok(8,"1")&&!ok(10,"12")&&!ok(11,"4"));
  assert(!ok(12,"3")&&!ok(13,"0")&&!ok(14,"8/5")&&!ok(15,"6","10")&&!ok(16,"4"));
  assert(!ok(17,"17/3")&&!ok(18,"3")&&!ok(19,"6.5")&&!ok(20,"3")&&!ok(21,"12"));
  assert(!ok(22,"6")&&!ok(23,"6")&&!ok(24,"10")&&!ok(26,"3")&&!ok(28,"1")&&!ok(29,"14")&&!ok(30,"7/5"));
});

test("9709 M1 3.3 · carts remain coupled and the velocity scale gives the correct mass fraction",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(m1CoalescenceLabs) as M1CoalescenceModel[]){
    for(let n=0;n<=16;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=coalescenceTrial(key,values);
      const {m,M,u,U,v,V,frame}=d;
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1CoalescenceLabs[key].result(values),d.report);
      assert(m>0&&M>0&&U<v&&v<u);
      near(v,V);near(m*(u-v),M*(V-U));
      near(d.fraction,(v-U)/(u-U));
      near(frame.total,d.before);near(frame.total,d.after);
      near(d.before/(m+M),v);
      if(frame.after){
        near(frame.xB-frame.xA,44);
        near(frame.A,frame.B);
      }else assert(frame.xB-frame.xA>44);
      if(key==="m1JoinStop")assert.equal(v===0,i===j);
      if(key==="m1JoinRatio"){
        near(v,i===j?6:i?8:4);
        near((v-U)/(u-v),m/M);
      }
    }
  }
});
