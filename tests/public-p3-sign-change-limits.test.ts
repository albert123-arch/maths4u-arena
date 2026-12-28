import assert from "node:assert/strict";
import test from "node:test";
import {p3SignLimitsDeck as deck} from "../src/lib/public-p3-sign-change-limits-deck";
import {p3SignLimitsLabs,signLimitTrial,type P3SignLimitsModel} from "../src/lib/public-p3-sign-change-limits-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 6.2 · missing values, repeated zeros and crossings",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_num_sign_limits",21,[
    1,[1,0],3,4,"2|2x²|3x² − 1",0,"2/3",[0,1],"0.5 to 1.5","No, an entire interval is excluded",
    [-1,1],3,0,3,[3,2],0,1,[-2,-7],"A vertical asymptote remains",[-3,3],
    "-1/8,1/8","1/8",[0,1],[2,-1],[2,1],[-1,1],"−x⁴",[3,2],4,0
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"4/6")&&ok(21,"-.125",".125")&&ok(22,".125")&&ok(24,"4/2","-2/2"));
  assert(!ok(1,"0")&&!ok(2,"0","1")&&!ok(3,"-3")&&!ok(4,"-4"));
  assert(!ok(6,"1")&&!ok(7,"3/2")&&!ok(8,"1","0")&&!ok(11,"1","-1")&&!ok(12,"1"));
  assert(!ok(13,"1")&&!ok(14,"4")&&!ok(15,"3","3")&&!ok(16,"1")&&!ok(17,"0")&&!ok(18,"-2","0"));
  assert(!ok(20,"-3","2","3")&&!ok(21,".125",".125")&&!ok(22,"0")&&!ok(23,"0","2"));
  assert(!ok(24,"-1","2")&&!ok(25,"2","2")&&!ok(26,"1","-1")&&!ok(28,"3","3")&&!ok(29,"-1")&&!ok(30,"1"));
});

test("9709 P3 6.2 · independent quarter grid catches every exact zero, hole and pole",()=>{
  for(const key of Object.keys(p3SignLimitsLabs) as P3SignLimitsModel[]){
    for(let p=0;p<=8;p++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[p,i,j,2],t=signLimitTrial(key,seed);
      katex.renderToString(t.expr,{strict:"error",throwOnError:true});
      assert.equal(p3SignLimitsLabs[key].result(seed),t.report);
      const samples=Array.from({length:2*p+3},(_,k)=>j+(k-p-1)/4);
      assert.equal(samples[0],t.a);
      assert.equal(samples.at(-1),t.b);
      const roots=samples.filter(x=>t.f(x)===0);
      assert.deepEqual(t.interior,roots.filter(x=>x!==t.a&&x!==t.b));
      assert.equal(t.endpoint,roots.includes(t.a)||roots.includes(t.b));
      assert.equal(t.continuous,samples.every(x=>t.f(x)!==null));
      if(t.proven)assert(t.interior.length&&t.continuous&&!t.endpoint);
      if(t.hole||t.pole){
        assert.equal(t.f(0),null);
        for(const x of samples.filter(Boolean)){
          const v=t.pole?(1-i*x)/x:x*(x-i)/x;
          assert(Math.abs(t.f(x)!-v)<1e-12);
        }
      }
    }
  }
});
