import assert from "node:assert/strict";
import test from "node:test";
import {p3SubstitutionDeck as deck} from "../src/lib/public-p3-substitution-deck";
import {substitutionTrial,p3SubstitutionLabs,type P3SubstitutionModel} from "../src/lib/public-p3-substitution-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 5.4 · all factors, signed limits and restored primitives",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_int_substitution",21,[
    "1/3","7/4","5/3",-2,"26/3",-2,"1/2,-3/2","(u − 1)u⁴ du / 4","5/6","1/5,-1/2",
    [3,1],-1,"3/2",20,"The new interval crosses zero",2,-1,"1/4","2/3",[12,-12],
    "1/2,1",[2,3],-1,"4/3",2,"5/3","37/24","1/4,-4/3","52/3",2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,".5","-1.5")&&ok(10,".2","-.5")&&ok(18,".25")&&ok(27,"74/48"));
  assert(!ok(1,"2/3")&&!ok(2,"28")&&!ok(3,"5")&&!ok(4,"2")&&!ok(5,"9"));
  assert(!ok(6,"2")&&!ok(7,"1","-3")&&!ok(9,"2/3")&&!ok(10,".2",".5"));
  assert(!ok(11,"1","3")&&!ok(12,"1")&&!ok(13,"2/3")&&!ok(14,"-20"));
  assert(!ok(16,"1")&&!ok(17,"1")&&!ok(18,"1/8")&&!ok(19,"-2/3")&&!ok(20,"3","-3"));
  assert(!ok(21,".5","2")&&!ok(22,"-2","-3")&&!ok(23,"1")&&!ok(24,"2/3")&&!ok(25,"-2"));
  assert(!ok(26,"3/5")&&!ok(27,"19/24")&&!ok(28,".25","4/3")&&!ok(29,"-52/3")&&!ok(30,"-2"));
});

test("9709 P3 5.4 · signed areas in both variables agree for every interval",()=>{
  for(const key of Object.keys(p3SubstitutionLabs) as P3SubstitutionModel[]){
    for(let n=0;n<=8;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=substitutionTrial(key,seed);
      assert.equal(p3SubstitutionLabs[key].result(seed),t.report);
      for(const tex of [t.original,t.transformed,t.substitution,t.rate])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(Math.abs(t.g(t.end)*t.du(t.x)-t.f(t.x))<1e-10);
      assert(t.height>0&&t.hi>t.lo&&t.a>=t.lo&&t.b<=t.hi);
      assert.equal(t.b<t.a,t.decreasing&&!!j&&n>0);
      const h=(t.b-t.a)/2048;
      let sum=0;
      for(let k=0;k<2048;k++)sum+=h*t.curve(t.a+(k+.5)*h);
      assert(Math.abs(sum-t.integral)<1e-6);
    }
  }
});
