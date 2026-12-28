import assert from "node:assert/strict";
import test from "node:test";
import {p3StandardIntegralsDeck as deck} from "../src/lib/public-p3-standard-integrals-deck";
import {standardIntegralsTrial,p3StandardIntegralsLabs,type P3StandardIntegralsModel} from "../src/lib/public-p3-standard-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 5.1 · signed inner rates and bounds on a single branch",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_int_standard",21,[
    "1/2","-3/2",[5,-3],[8,3],"9/2",-2,"1/2","[−1, 2]",4,"No, there is a pole at zero",
    "-7/2","-3/5",0,9,"5/2",5,"-2/5",1,"1/12","1/8",
    "5/2,2","3/4","1/3","3/4",3,7,"Inverse tangent of x",[-2,-3],"3/5","2/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"-1.5")&&ok(5,"4.5")&&ok(11,"-3.5")&&ok(19,"2/24")&&ok(21,"2.5","2")&&ok(29,".6"));
  assert(!ok(1,"2")&&!ok(2,"1.5")&&!ok(3,"5","2")&&!ok(4,"2","3")&&!ok(5,"6"));
  assert(!ok(6,"2")&&!ok(7,"2")&&!ok(9,"14")&&!ok(11,"7/2")&&!ok(12,"3/5"));
  assert(!ok(13,"2")&&!ok(14,"7")&&!ok(15,"10")&&!ok(16,"45")&&!ok(17,".4"));
  assert(!ok(18,"0")&&!ok(19,"1/4")&&!ok(20,"1/4")&&!ok(21,"5","4")&&!ok(22,"3"));
  assert(!ok(23,"3")&&!ok(24,"3/8")&&!ok(25,"4")&&!ok(26,"1")&&!ok(28,"2","3")&&!ok(29,"5/3")&&!ok(30,"8/5"));
});

test("9709 P3 5.1 · compare primitive slopes and integrated strips for every lab setting",()=>{
  for(const key of Object.keys(p3StandardIntegralsLabs) as P3StandardIntegralsModel[]){
    for(let n=-8;n<=8;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=standardIntegralsTrial(key,seed);
      assert.equal(p3StandardIntegralsLabs[key].result(seed),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const h=1e-6;
      assert(Math.abs((t.F(t.x+h)-t.F(t.x-h))/(2*h)-t.rate)<1e-7);
      assert(Math.abs((j?t.F:t.f)(t.x))<=t.extent);
      const dx=t.x/2048;
      let sum=0;
      for(let q=0;q<2048;q++)sum+=dx*t.f((q+.5)*dx);
      assert(Math.abs(t.area-sum)<1e-6);
    }
  }
});
