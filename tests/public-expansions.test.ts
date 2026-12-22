import test from "node:test";
import assert from "node:assert/strict";
import {expansionsDeck as deck} from "../src/lib/public-expansions-deck";
import {checkLesson} from "./public-lesson-checks";
import {publicLessonsFor} from "../src/lib/public-lesson";
import {activities,isActivity} from "../src/lib/public-activities";
import {assessExpression} from "../src/lib/public-expression-check";
import {expand,expansionsLabs,isExpansionsModel} from "../src/lib/public-expansions-tools";

test("6.1 signed products, all answers and shared reader launches",()=>{
  checkLesson(deck,[
    35,"2x+31","13x+2","-10x+11","Replace −20 by +20",-22,"6x-15",6,
    "18x-36","2x+6",-48,"25x-60","~-3[-2x-4]~|~6x+12~","-5x+30",-4,
    "5x^2+2x+21","-2x^2-2x+20","The x term","4x^2+8x-6",3,8,
    "6x^2+11x-10","8x^2-26x+15","-6x^2+7x+20","~(2x-3)(4x+6)~|~(5x+2)(5x-2)~","9x^2-42x+49",-4,"36x^2-25",
    "-2x-2","2x^2+5x-2","16x+7",-3,"~-x^2+2x+24~","8x+40",2,
    "−1|1|3",-5,7,-3,4,"All corresponding coefficients and constants agree",
    "12x^2+7xy-10y^2","25x^2-40xy+16y^2","x^3+3x^2-7x-6","2x^3-5x^2-2x+15","x^3-64",-8,6,
    "7x+8","8x^2+2x-21",9
  ],[1,9,16,22,29,36,42,49],[1,3,5,8,9,11,13,16,18,20,22,25,27,29,31,33,34,36,38,40,42,44,46,48,49,50,51],8);
  for(const g of deck.groups){
    const sections=g.reading==="manipulation-single-brackets"?["2.4","6.1"]:["2.4","6.1","10.2"];
    assert.deepEqual(publicLessonsFor(g.reading!).map(d=>d.section),sections);
  }
  for(const q of deck.fullLesson.filter(q=>q.format==="collected")){
    assert.ok(isActivity(q.model));
    const answer=activities[q.model].result(q.seed).split(" · ")[1].replaceAll("−","-").replaceAll("²","^2").replaceAll("³","^3");
    assert.equal(answer,q.answer,"Q"+q.n);
    assert.equal(assessExpression(q,[q.answer+"+1"]).correct,false);
  }
  const valid=(n:number,s:string)=>assessExpression(deck.fullLesson[n-1],[s]).correct;
  assert.ok(valid(3,"2+13x"));
  assert.ok(valid(42,"−10y²+7yx+12x²"));
  assert.ok(valid(46,"x³−64"));
  assert.ok(!valid(29,"(x+4)(x-3)-(x-2)(x+5)"));
  assert.ok(!valid(29,"x-3x-2"));
});

test("new coefficient rows reproduce their unfactored input at positive, zero and negative values",()=>{
  for(const model of Object.keys(expansionsLabs)){
    assert.ok(isExpansionsModel(model));
    const spec=expansionsLabs[model];
    for(const v of [spec.fields.map(f=>f[1]),spec.fields.map(f=>f[2]),...deck.fullLesson.filter(q=>q.model===model).map(q=>q.seed)]){
      const [a,b,c,d,e,f]=v,r=expand(model,v);
      assert.ok(r.columns[r.focus]);
      for(let x=-4;x<=4;x++){
        const expected={
          exRows:a*(b*x+c)+d*(e*x+f),exNest:a*(b*x+c*(d*x+e)),
          exMix:x*(a*x+b)+c*(d*x+e),exCancel:(x+a)*(x+b)+(e?-1:1)*(x+c)*(x+d),
          exCubic:(a*x+b)*(x*x+c*x+d)
        };
        const actual=r.totals.reduce((s,n)=>x*s+n,0);
        assert.equal(actual||0,expected[model]||0);
      }
    }
  }
});
