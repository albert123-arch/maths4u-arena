import test from "node:test";
import assert from "node:assert/strict";
import {variationDeck as deck} from "../src/lib/public-direct-and-inverse-proportion-deck";
import {checkLesson} from "./public-lesson-checks";
import {cleanVariation,powerOf,twoInputs,variation} from "../src/lib/public-direct-and-inverse-proportion-tools";

test("21.6 translates powers, roots and inverse relationships into calibrated equations",()=>{
  checkLesson(deck,[
    [7,105],[2.5,45],[4,17.5],
    [90,7.5],[120,5],[20,15],[6.5,12],
    [3,48],[24,6],[10,40],[6,12],
    [3,147],[5,6],[0.5,50],[2,250],[3,4],
    [180,5],[288,6],[432,16],[1728,6],
    [6,42],[4,81],[60,25],
    [6,30],[5,64],[40,20],
    [4,56],[0.125,12],[21,75],[2.25,125],[72,8],[3,1.5],
    [72,108],[56,12],[18,36],[2,13.5],[4,5],
    [10,16],[8,20],
    [4,256],[300,10],[36,9]
  ],[1,4,8,12,17,21,24,27,33,38,40],[1,2,4,5,7,8,9,11,12,13,15,16,17,18,20,21,22,23,24,26,27,29,31,32,33,34,36,37,38,39,40,41,42],7);
});

test("all ten variation rules fit their known point, reverse a positive input and handle zero",()=>{
  for(let law=1;law<=10;law++)for(const x of [.5,2,9,27,250]){
    const m=variation([law,8,16,x]);
    assert.ok(Math.abs(m.output(8)!-16)<1e-8);
    assert.equal(m.output(0),law>5?null:0);
    assert.ok(Math.abs(variation([law,8,16,m.result!],true).input-x)<1e-7);
    if(law<=5){
      const r=variation([law+5,8,16,x]);
      assert.ok(Math.abs(r.result!*m.result!-256)<1e-7);
      assert.equal(powerOf(law),-powerOf(law+5));
    }
  }
  assert.equal(cleanVariation(variation([5,8,12,125]).result!),30);
  assert.equal(cleanVariation(variation([9,4,30,12],true).input),25);
});
test("in a two-input law scaling the divisor cancels one input factor",()=>{
  for(let p=1;p<=20;p++){
    assert.equal(twoInputs([5,3*p,5*p,0]).value,3);
    assert.equal(twoInputs([5,3*p,5*p,1]).value,9*p);
  }
});
