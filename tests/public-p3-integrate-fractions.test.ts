import assert from "node:assert/strict";
import test from "node:test";
import {p3IntegrateFractionsDeck as deck} from "../src/lib/public-p3-integrate-fractions-deck";
import {integrateFractionsTrial,p3IntegrateFractionsLabs,type P3IntegrateFractionsModel} from "../src/lib/public-p3-integrate-fractions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 5.3 · decomposition, signed logarithms and pole checks",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_int_partial_fractions",21,[
    [1,-1],[3,2],-1,"3/2","9/8",[2,-1],[2,-2],-2,"10/9","[−1, 1]",
    [1,1],1,-5,-4,"1/6",[1,1],"3,-5/3","Bx + D",[2,-2,1],"-1/4",
    [1,1],3,[-1,1],"8/9",-5,"3/2","1/4",[1,-1],[3,-1],"3/4"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"1.5")&&ok(5,"1.125")&&ok(9,"20/18")&&ok(17,"3","-10/6")&&ok(20,"-.25")&&ok(24,"16/18"));
  assert(!ok(1,"-1","1")&&!ok(2,"2","3")&&!ok(3,"1")&&!ok(4,"9")&&!ok(5,"8/9"));
  assert(!ok(6,"1","-1")&&!ok(7,"6","-4")&&!ok(8,"4")&&!ok(9,"9/10")&&!ok(11,"1","0"));
  assert(!ok(12,"-1")&&!ok(13,"5")&&!ok(14,"4")&&!ok(15,"-1/6")&&!ok(16,"2","1"));
  assert(!ok(17,"6","-5")&&!ok(19,"2","1","-2")&&!ok(20,".25")&&!ok(21,"1","7"));
  assert(!ok(22,"6")&&!ok(23,"1","-1")&&!ok(24,"9/8")&&!ok(25,"5")&&!ok(26,"3")&&!ok(27,"4"));
  assert(!ok(28,"2","-1")&&!ok(29,"3","1")&&!ok(30,"3"));
});

test("9709 P3 5.3 · recombine every fraction and verify each primitive independently",()=>{
  for(const key of Object.keys(p3IntegrateFractionsLabs) as P3IntegrateFractionsModel[]){
    for(let n=-8;n<=8;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=integrateFractionsTrial(key,seed),x=t.x;
      assert.equal(p3IntegrateFractionsLabs[key].result(seed),t.report);
      for(const tex of [t.expression,t.formula,t.rewrite])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const h=1e-6,d=(x+2)*(x+3);
      const target={p3TwoLogs:(i?1:2*x+5)/d,p3ScaledLogs:(i?1:4*x+7)/((2*x+3)*(x+2)),
        p3DoublePole:(x+(i?1:3))/(x+2)**2,p3QuadraticSplit:(2*x+(i?-1:1))/(x*x+1),
        p3QuotientFirst:(x*x+5*x+(i?5:7))/d};
      assert(Math.abs(target[key]-t.rate)<1e-12);
      assert(Math.abs((t.F(x+h)-t.F(x-h))/(2*h)-t.rate)<1e-7);
      assert(Math.abs((j?t.F:t.f)(x))<=t.extent);
      const dx=x/2048;
      let sum=0;
      for(let q=0;q<2048;q++)sum+=dx*t.f((q+.5)*dx);
      assert(Math.abs(t.area-sum)<1e-6);
    }
  }
});
