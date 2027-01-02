import assert from "node:assert/strict";
import test from "node:test";
import {p2StandardIntegralsDeck as deck} from "../src/lib/public-p2-standard-integrals-deck";
import {netChangeTrial,p2StandardIntegralsLabs} from "../src/lib/public-p2-standard-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {p3StandardIntegralsDeck as original} from "../src/lib/public-p3-standard-integrals-deck";

test("9709 P2 5.1 · reverse linear rates and restore the initial value",()=>{
  checkAdvancedHour(deck,"p2","standard-integrals",21,[
    "1/2","-3/2","5,-3","8,3","9/2",-2,"1/2","[−1, 2]",4,"No, there is a pole at zero",
    "-7/2","-3/5",0,9,"5/2",5,"-2/5",1,"1/12","1/8",
    2,"0,2",2,8,"1/6,5/6","7,3",3,"-2,-3","3/5",3
  ]);
  assert.equal(deck.fullLesson.filter((q,i)=>q===original.fullLesson[i]).length,22);
  assert.equal(deck.examples.filter((e,i)=>e===original.examples[i]).length,5);
  assert.doesNotMatch(JSON.stringify(deck),/arctan|inverse tangent|tan\^\{-1\}|p3ArcArea/i);
  assert.match(original.objective,/reciprocal quadratics/);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(21,"2")&&!ok(21,"1")&&!ok(22,"2","0")&&!ok(23,"0"));
  assert(!ok(24,"14")&&ok(25,"5/6","2/12")&&!ok(25,"1/6","1/6"));
  assert(!ok(26,"3","7")&&!ok(27,"0")&&!ok(30,"-4")&&!ok(30,"11"));
});

test("9709 P2 5.1 · net change is independent of starting height",()=>{
  katex.renderToString("\\pi\\cos(\\pi x)",{strict:"error",throwOnError:true});
  for(let probe=-8;probe<=8;probe++)for(const initial of [0,1,2])for(const view of [0,1]){
    const v=[probe,initial,view,2],d=netChangeTrial(v),h=1e-5;
    assert.equal(p2StandardIntegralsLabs.p2NetChange.result(v),d.report);
    assert.equal(d.F(0),initial);
    assert(Math.abs((d.F(d.x+h)-d.F(d.x-h))/(2*h)-d.f(d.x))<1e-8);
    let sum=0;
    for(let i=0;i<512;i++)sum+=d.f((i+.5)*d.x/512)*d.x/512;
    assert(Math.abs(d.delta-sum)<2e-6);
    assert(Math.abs(d.delta+initial-d.F(d.x))<1e-12);
  }
});
