import assert from "node:assert/strict";
import test from "node:test";
import {m1PiecewiseMotionDeck as deck} from "../src/lib/public-m1-piecewise-motion-deck";
import {piecewiseTrial,m1PiecewiseMotionLabs,type M1PiecewiseMotionModel} from "../src/lib/public-m1-piecewise-motion-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 2.5 · use the main clock, signed gaps and stage limits",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_kin_piecewise",21,[
    [16,8],24,51,"5,71/2",[10,14],30,10,5,11,"-3/2",2,[4,24],24,4,[3,5],
    [4,2],"9/2",4,6,"20/9",[1,3],[3,4],7,4,8,"B then A",[2,3],74,[5,20],8
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"5","35.5")&&ok(10,"-1.5")&&ok(15,"5","3")&&ok(17,"4.5")&&ok(20,"40/18"));
  assert(!ok(1,"16","0")&&!ok(2,"32")&&!ok(3,"31")&&!ok(4,"5","19.5")&&!ok(5,"10","10"));
  assert(!ok(6,"48")&&!ok(7,"20")&&!ok(8,"7")&&!ok(9,"7")&&!ok(10,"1.5"));
  assert(!ok(11,"4")&&!ok(12,"2","12")&&!ok(13,"-24")&&!ok(14,"3")&&!ok(15,"3"));
  assert(!ok(16,"2","4")&&!ok(17,"7.5")&&!ok(18,"1")&&!ok(19,"8")&&!ok(20,"1.25"));
  assert(!ok(21,"1")&&!ok(22,"3","0")&&!ok(23,"-1")&&!ok(24,"9")&&!ok(25,"-8"));
  assert(!ok(27,"2","0")&&!ok(28,"114")&&!ok(29,"2","20")&&!ok(30,"6"));
});

test("9709 M1 2.5 · integrate each half-second and check the joins, clock delays and intersections",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7);
  for(const key of Object.keys(m1PiecewiseMotionLabs) as M1PiecewiseMotionModel[]){
    const lab=m1PiecewiseMotionLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      let a=0,b=0;
      for(let n=0;n<=lab.fields[0][2];n++){
        const values=[n,i,j,2],d=piecewiseTrial(key,values);
        katex.renderToString(d.formula,{strict:"error",throwOnError:true});
        assert.equal(lab.result(values),d.report);
        if(n===0)b=d.posB(0);
        else{
          a+=d.vel(d.t-.25)/2;
          b+=d.velB(d.t-.25)/2;
        }
        near(d.position,a);
        assert(a>=d.left&&a<=d.right);
        for(const fn of [d.trace,d.second])if(fn)assert(fn(d.t)>=d.low&&fn(d.t)<=d.high);
        if(d.otherPosition!==undefined){
          near(b,d.otherPosition);near(d.delta,b-a);
          assert.equal(d.same,a===b);
          assert(b>=d.left&&b<=d.right);
          if(key==="m1LateStart"&&d.t<=d.delay)near(b,0);
          if(key==="m1RepeatedMeet"&&!j)assert.equal(d.same,d.t===1||d.t===(i?5:3));
        }
        if(key==="m1CruiseStop"){
          near((d.areas??[]).reduce((p,{from:x,to:y})=>p+(y-x)*(d.vel(x)+d.vel(y))/2,0),a);
          near(d.vel(d.end),0);
        }
        if(key==="m1CarryState"){
          near(d.pos(d.join),d.join**2);
          near(d.vel(d.join),2*d.join);
        }
      }
    }
  }
});
