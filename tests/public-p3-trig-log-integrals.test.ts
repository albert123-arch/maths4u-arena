import assert from "node:assert/strict";
import test from "node:test";
import {p3TrigLogIntegralsDeck as deck} from "../src/lib/public-p3-trig-log-integrals-deck";
import {trigLogIntegralsTrial,p3TrigLogIntegralsLabs,type P3TrigLogIntegralsModel} from "../src/lib/public-p3-trig-log-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 5.2 · reduced powers and the complete logarithmic numerator",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_int_trig_log",21,[
    "1/2,-1/4",1,1,"1/2,1",2,"-1/4","-3/2",3,"1/2","5/2,-5",
    "7/2",[2,-8],"9x² + 6",5,"11/3",-4,-6,2,"2/3",-6,
    "1/2","There are two interior poles","5/12",3,"From 0 to π/6",8,5,"5,-5/4",2,4
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,".5","-.25")&&ok(7,"-1.5")&&ok(19,"4/6")&&ok(23,"10/24")&&ok(28,"5","-1.25"));
  assert(!ok(1,".5",".25")&&!ok(2,"-1")&&!ok(3,"2")&&!ok(4,"1",".5")&&!ok(5,"4"));
  assert(!ok(6,"-.5")&&!ok(7,"1.5")&&!ok(8,"6")&&!ok(9,"-.5")&&!ok(10,"2.5","5"));
  assert(!ok(11,"7")&&!ok(12,"2","-4")&&!ok(14,"10")&&!ok(15,"3/11")&&!ok(16,"4"));
  assert(!ok(17,"6")&&!ok(18,".5")&&!ok(19,"1.5")&&!ok(20,"6")&&!ok(21,"2"));
  assert(!ok(23,"12/5")&&!ok(24,"-3")&&!ok(26,"6")&&!ok(27,".2")&&!ok(28,"5","1.25")&&!ok(29,"3")&&!ok(30,"2"));
});

test("9709 P3 5.2 · verify square sums, shifts and branch signs by direct quadrature",()=>{
  for(const key of Object.keys(p3TrigLogIntegralsLabs) as P3TrigLogIntegralsModel[]){
    for(let n=-8;n<=8;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=trigLogIntegralsTrial(key,seed);
      assert.equal(p3TrigLogIntegralsLabs[key].result(seed),t.report);
      for(const tex of [t.expression,t.formula,t.rewrite])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const h=1e-6;
      assert(Math.abs((t.F(t.x+h)-t.F(t.x-h))/(2*h)-t.rate)<1e-7);
      assert(Math.abs((j?t.F:t.f)(t.x))<=t.extent);
      const dx=t.x/2048;
      let sum=0;
      for(let q=0;q<2048;q++)sum+=dx*t.f((q+.5)*dx);
      assert(Math.abs(t.area-sum)<1e-6);
      if(key==="p3SquareWave")assert(Math.abs(t.area+trigLogIntegralsTrial(key,[n,1-i,j,2]).area-t.x)<1e-12);
      if(key==="p3LogBranch"&&n!==0)assert.equal(Math.sign(t.area),i?-1:1);
    }
  }
});
