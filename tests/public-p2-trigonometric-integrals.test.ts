import assert from "node:assert/strict";
import test from "node:test";
import {p2TrigonometricIntegralsDeck as deck} from "../src/lib/public-p2-trigonometric-integrals-deck";
import {trigAreaTrial,p2TrigonometricIntegralsLabs,type P2TrigonometricIntegralsModel} from "../src/lib/public-p2-trigonometric-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {p3TrigLogIntegralsDeck as source} from "../src/lib/public-p3-trig-log-integrals-deck";

test("9709 P2 5.2 · reductions, signed changes, geometric area and poles",()=>{
  checkAdvancedHour(deck,"p2","trigonometric-integrals",21,[
    "1/2,-1/4",1,1,"1/2,1",2,"-1/4","-3/2",3,"1/2","5/2,-5",
    "4,-2","6,2/3",2,"1/10",-1,-1,"6,-3","4,-1","[0, π/8]","1/8",
    "1/2",0,1,6,4,2,2,"5,-5/4",2,"0,3"
  ]);
  assert.equal(deck.fullLesson.filter((q,i)=>q.steps===source.fullLesson[i].steps).length,11);
  assert.equal(deck.examples.filter((e,i)=>e===source.examples[i]).length,2);
  assert.doesNotMatch(JSON.stringify(deck),/logarithmic derivative|\\+ln|p3LogMatch|p3LogBranch|p3TanIntegral/i);
  assert.match(source.objective,/logarithmic derivative/);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(!ok(11,"4","2")&&ok(12,"6","4/6")&&!ok(12,"6","4")&&!ok(14,"1/5"));
  assert(!ok(15,"1")&&!ok(16,"1")&&!ok(17,"3","-3")&&!ok(18,"4","1"));
  assert(!ok(20,"1/4")&&ok(21,"0.5")&&!ok(22,"1")&&!ok(23,"0"));
  assert(!ok(24,"2")&&!ok(25,"5")&&!ok(26,"3")&&!ok(27,"6")&&!ok(29,"8"));
  assert(!ok(30,"3","0")&&ok(30,"0","6/2"));
});

test("9709 P2 5.2 · integrate each displayed rate independently, including reflected lobes",()=>{
  for(const key of Object.keys(p2TrigonometricIntegralsLabs) as P2TrigonometricIntegralsModel[]){
    for(const i of [0,1])for(const j of [0,1])for(let a=0;a<=8;a++){
      const v=[a,i,j,2],d=trigAreaTrial(key,v);
      assert.equal(p2TrigonometricIntegralsLabs[key].result(v),d.report);
      for(const tex of [d.expression,d.rewrite])katex.renderToString(tex,{strict:"error",throwOnError:true});
      let sum=0;
      for(let n=0;n<4096;n++){
        const z=d.x*(n+.5)/4096;
        const h=Math.sin(2*(i+1)*Math.PI*z)/2;
        const value=key==="p2BalanceSquares"?(i+2)*Math.sin(Math.PI*z/2)**2+Math.cos(Math.PI*z/2)**2:
          key==="p2TanSquare"?1/Math.cos(z/(i+1))**2-1:j?Math.abs(h):h;
        sum+=value*d.x/4096;
      }
      assert(Math.abs(d.F(d.x)-sum)<1e-6);
      assert(Math.abs(d.f(d.x))<=d.extent);
      assert(Math.abs(d.F(0))<1e-10);
    }
  }
});
