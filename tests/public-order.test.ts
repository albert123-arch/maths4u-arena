import test from "node:test";
import assert from "node:assert/strict";
import {orderDeck as deck} from "../src/lib/public-order-deck";
import {fourFours,orderLabs as labs,orderPaths} from "../src/lib/public-order-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkLesson} from "./public-lesson-checks";

test("1.6 grouping, entry, estimation, full key, timed selection and reader",()=>{
  assert.equal(deck.codes,"C1.6 / E1.6 · C1.3 / E1.3 · C1.9 / E1.9");
  checkLesson(deck,[
    "~8+6\\times4~",56,25,"~3\\times5~",17,[3,33],8,3,"~(12+5)\\times0~|~12\\times0+5\\times0~",28,5,0,
    32,14,21,32,4,-4,20,-1,
    [96,6],[26,14],[5,20],[0,14],12,60,"~(36\\div6)\\times3~|~36\\times3\\div6~",8,
    6,-3,-4,0,3,4.5,"The divisor is zero",8,
    [5,13],4,7,20,-28,4,-26,1,
    "~(6+4)\\times4~","~19-4\\times3~","~(3-9)\\times5~","~(-8+8)\\times6~",
    "~11+6\\times(-2)~","~8-(-4)\\times(-3)~","~(21-12)\\times3~","~-6+5\\times4~",
    "~72\\div(6\\times4)~","~54\\div(9\\div3)~","~30-(8+7)~","~(24-9)-7~",
    "Neither","~(12+6)\\div(5-3)~","~(20+4)\\div(9-3)~",7,
    1,"+","~(4+4+4)\\div4~","~4+(4-4)\\times4~|~4-(4-4)\\div4~",5,
    "÷","~(4-4\\div4)\\times4~",[15,17],"~(4+4\\div4)\\times4~","~(4+4)\\div(4-4)~",
    [-22,28],[3,3],[-25,7],[-71,91],[0,0],[-12,-12],[5,19],[8,44],[10,28],[7,47],
    4,27,0,2,"~-2^4~|~0-2^4~",5,
    [22,8],[11,6],[34,7],[16.5,4.5],[8.5,4.5],[21,5],"5/6",2,
    "1/3","14/5",3,8.8,20,6,6,-1.7,
    [7,15],[8,21.5],[6,28.5],[4,9],[5,4.4],[8,5.75],
    "~36\\div4+5~","~(13+17+24)\\div3~|~13\\div3+17\\div3+24\\div3~","~(3.2+0.8)\\div(1.5-0.7)~",0.2,450,37,72,9,
    [12,11.21],[50,50.4],[80,75.6],[30,30.225],[5,4.92],[100,102.3],[25,24.255],[24,22.5],
    "59.475",6.66,20,0.7,"The estimate is too low",2.71,
    1,"Seven packs of 10",15.6,8,"~(10+2)\\times16~",12,9,13,7,
    4,12,12,33,"They cost the same",[7,7],
    2,8,[20,20.79]
  ],[1,13,29,45,61,71,87,103,117,131,146],[1,6,12,13,24,29,37,43,45,54,61,68,71,80,87,94,101,103,109,117,125,129,131,140,146,147,148],9);
  assert.ok(assess(deck.fullLesson[92],["10/12"]).correct);
  assert.ok(!assess(deck.fullLesson[92],["0.83333"]).correct);
  assert.ok(assess(deck.fullLesson[94],["1/3"]).correct);
  assert.ok(assess(deck.fullLesson[147],["20","20.790"]).correct);
});

test("1.6 every four-fours tree compared with direct arithmetic, including zero divisors",()=>{
  const ops=[(x:number,y:number)=>x+y,(x:number,y:number)=>x-y,(x:number,y:number)=>x*y,
    (x:number,y:number)=>y===0?NaN:x/y];
  const targets=new Set<number>();
  for(const [i,f] of ops.entries())for(const [j,g] of ops.entries())for(const [k,h] of ops.entries()){
    const answers=[h(g(f(4,4),4),4),h(f(4,g(4,4)),4),g(f(4,4),h(4,4)),f(4,h(g(4,4),4)),f(4,g(4,h(4,4)))];
    for(const [shape,answer] of answers.entries()){
      const e=fourFours([i,j,k,shape]),[n,d]=e.value;
      if(Number.isNaN(answer))assert.equal(e.answer,"Undefined");
      else{
        assert.ok(d>0&&Math.abs(n/d-answer)<1e-10,e.formula);
        if(Number.isInteger(n/d))targets.add(n/d);
      }
    }
  }
  for(const v of [1,2,3,4,5,6,7,8,9,12])assert.ok(targets.has(v));
});

test("1.6 exact tree calculations, decimal inputs and estimation",()=>{
  assert.match(labs.priority.result([3.5,1.5,0.6,0]),/A 22\/5.*B 3$/);
  assert.match(labs.equalRank.result([1.2,0.7,3.5,0]),/A 6 .*B 24\/49/);
  assert.match(labs.fractionBar.result([5,7,2,2]),/A cannot divide by zero/);
  assert.match(labs.fractionMix.result([2,3,4,8]),/A 22.*B 8$/);
  assert.match(labs.signPower.result([5,2,3]),/A -22.*B 28$/);
  assert.match(labs.rootSpan.result([4,1]),/root 5.*border 13/);
  assert.match(labs.keypad.result([36,4,5]),/C 4.*D 14/);
  assert.match(labs.shopEstimate.result([21,4.95,5]),/Estimate 20.*Exact 2079\/100/);
  for(const q of deck.fullLesson.slice(116,124)){
    const values=orderPaths("shopEstimate",q.seed).map(e=>e.value[0]/e.value[1]);
    assert.deepEqual(values,q.answer.split(",").map(Number));
  }
});
