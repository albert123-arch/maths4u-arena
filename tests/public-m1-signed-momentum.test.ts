import assert from "node:assert/strict";
import test from "node:test";
import {m1SignedMomentumDeck as deck} from "../src/lib/public-m1-signed-momentum-deck";
import {momentumTrial,m1SignedMomentumLabs,type M1SignedMomentumModel} from "../src/lib/public-m1-signed-momentum-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 3.1 · signed quantities in SI units, inverse problems and cancellation",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_mom_signed",21,[
    10,-12,0,[8,-8],"It is travelling south","3/2",-5,"3/10","kg m/s","1/2",-3,3,150,"Any positive mass fits",
    "12/5",18,-9,-2,-4,[6,28],-2,"3/2","5/3",8,"It is at rest","-3/2",[6,4],"-21/10",2,[0,-6]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"1.5")&&ok(8,"0.3")&&ok(15,"2.4")&&ok(23,"10/6")&&ok(28,"-2.1"));
  assert(!ok(1,"7")&&!ok(2,"12")&&!ok(3,"950")&&!ok(4,"8","8")&&!ok(6,"1500")&&!ok(7,"5"));
  assert(!ok(8,"30")&&!ok(10,"1.5")&&!ok(11,"3")&&!ok(12,"-3")&&!ok(13,"0.15")&&!ok(15,"40"));
  assert(!ok(16,"12")&&!ok(17,"21")&&!ok(18,"2")&&!ok(19,"0")&&!ok(20,"-6","28"));
  assert(!ok(21,"2")&&!ok(22,"-1.5")&&!ok(23,"3/5")&&!ok(24,"18")&&!ok(26,"1.5"));
  assert(!ok(27,"4","6")&&!ok(28,"2.1")&&!ok(29,"-2")&&!ok(30,"0","6"));
});

test("9709 M1 3.1 · change axis without changing motion and verify all four balancing speeds",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9);
  for(const key of Object.keys(m1SignedMomentumLabs) as M1SignedMomentumModel[]){
    for(const i of [0,1])for(const j of [0,1]){
      let zeros=0;
      for(let n=0;n<=12;n++){
        const values=[n,i,j,2],d=momentumTrial(key,values);
        katex.renderToString(d.formula,{strict:"error",throwOnError:true});
        assert.equal(m1SignedMomentumLabs[key].result(values),d.report);
        assert(d.m>0&&Math.abs(d.p)<=24&&Math.abs(d.q)<=24&&Math.abs(d.total)<=24);
        near(d.p/d.m,d.v);near(d.total-d.p,d.q);
        if(d.axis||d.add){
          const reversed=momentumTrial(key,[n,i,1-j,2]);
          near(reversed.total,-d.total);
          near(d.direction*d.v,d.add?3:n-6);
          if(d.add)near(d.direction*d.velB,n-6);
        }
        if(d.grams)near(1000*d.m,250*(n+1));
        if(d.fixed)near(d.p,(j?-1:1)*(i?24:12));
        if(d.cancel&&d.total===0){
          zeros++;
          near(d.v/-d.velB,d.massB/d.m);
          near(n,(i?24:12)/(j?2:3));
        }
      }
      if(key==="m1CancelMomenta")assert.equal(zeros,1);
    }
  }
});
