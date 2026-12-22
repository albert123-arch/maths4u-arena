import test from "node:test";
import assert from "node:assert/strict";
import {levelsDeck as deck} from "../src/lib/public-horizontal-levels-deck";
import {checkLesson} from "./public-lesson-checks";

test("Horizontal lines solve quadratic equations with exact and rounded readings",()=>{
  checkLesson(deck,[
    "Draw y = 3|Read the x-values of both intersections",[1,3],[-1,5],1,
    0,[7,1],[-1,3],
    [5,-4,5],0.5,[-2,0],
    "-3.0,1.0","-3.4,1.4",
    [0,9,0],[0,4],"0.6,3.4",
    [-6,-6.25,-6],[-1,4],[0,3],"-1.2,4.2",
    "Use y = −3|The line touches the curve once|The only solution is x = −2",
    6,0,[-3,1]
  ],[1,5,8,11,13,16,20,21],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],4);
});

import {horizontal,estimate} from "../src/lib/public-horizontal-levels-tools";

test("The sign of the discriminant gives the same number of distinct crossings",()=>{
  for(const a of [-1,1])for(let b=-8;b<=8;b++)for(let c=-12;c<=12;c+=3)for(const level of [-28,-1.25,0,0.25,3,28]){
    const curve=horizontal([b,c,a>0?1:0,level]),D=b*b-4*a*(c-level);
    assert.equal(curve.roots.length,1+Math.sign(D));
    for(const x of curve.roots)assert.ok(Math.abs(a*x*x+b*x+c-level)<1e-10);
    assert.equal(horizontal([b,c,a>0?1:0,curve.k]).roots.length,1);
  }
});

test("Every estimate rounded to a tenth puts a crossing between its half steps",()=>{
  for(const card of deck.fullLesson.filter(q=>q.model==="lvEstimate")){
    for(const x of card.answer.split(",").map(Number)){
      const [lo,mid,hi]=estimate([...card.seed.slice(0,4),x]);
      assert.equal(mid.x,x);
      assert.ok(lo.gap*hi.gap<0,card.title);
    }
  }
  assert.deepEqual(estimate([2,-3,1,2,1.4]).map(t=>t.gap),[-0.4775,-0.24,0.0025]);
});
