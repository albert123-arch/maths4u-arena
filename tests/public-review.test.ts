import test from "node:test";
import assert from "node:assert/strict";
import {reviewDeck as deck} from "../src/lib/public-review-deck";
import {typesDeck} from "../src/lib/public-number-deck";
import {factorsDeck} from "../src/lib/public-factor-deck";
import {primesDeck} from "../src/lib/public-prime-deck";
import {rootsDeck} from "../src/lib/public-power-deck";
import {directedDeck} from "../src/lib/public-directed-deck";
import {orderDeck} from "../src/lib/public-order-deck";
import {roundingDeck} from "../src/lib/public-rounding-deck";
import {assess} from "../src/lib/public-number-tools";
import {checkLesson} from "./public-lesson-checks";

test("Chapter 1 mixed review, original key, all seven sections, timing and handouts",()=>{
  checkLesson(deck,[
    64,"Integer|Odd|Cube","0.75","~\\sqrt{45}~|~\\sqrt{10}~",2,3960,
    [18,4,5],140,[8,12],[12,10],5,36,[72,6],
    252,13,"121|133|143",630,[6,30],[18,540],3,
    64,54,6,[7,8],-64,"-27/125",48,
    [-5,6,30],1,[21,9],9,5.5,"Saturday 07:30",-4,
    [8,30.25],"~30-2\\times4^2~",[3,75],"~4\\times4+4\\div4~|~4\\div4+4\\times4~",14,0.04,30,[-22,22],
    "0.049,0.0490",300,"7.9",[9,17],"6.92","16500|16998|17499","13.0",
    900,-4,"11.4"
  ],[1,7,14,21,28,35,43,50],[1,5,7,10,13,14,18,21,25,28,33,35,39,42,43,46,50,51,52],41);
  const all=[typesDeck,factorsDeck,primesDeck,rootsDeck,directedDeck,orderDeck,roundingDeck,deck];
  const prompts=all.flatMap(d=>d.fullLesson.map(q=>q.prompt));
  assert.equal(prompts.length,699);
  assert.equal(new Set(prompts).size,prompts.length);
  assert.equal(new Set(all.map(d=>d.path)).size,8);
  assert.equal(new Set(all.map(d=>d.id)).size,8);
  assert.equal(new Set(deck.groups.map(g=>g.reading)).size,7);
});

test("Mixed review requires prime products and distinguishes equivalent written precision",()=>{
  const q=deck.fullLesson;
  assert.ok(assess(q[13],["7 × 3² × 2²"]).correct);
  assert.ok(!assess(q[13],["7 × 9 × 4"]).correct);
  assert.ok(assess(q[16],["5*7*2*3^2"]).correct);
  assert.ok(!assess(q[42],["0.0490","0.049"]).correct);
  assert.ok(assess(q[42],["0.049","0.0490"]).correct);
  const squares=Array.from({length:30},(_,i)=>(i+1)**2);
  assert.equal(squares.find(x=>x%12===0&&x%15===0),Number(q[49].answer));
});
