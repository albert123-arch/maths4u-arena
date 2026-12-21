import test from "node:test";
import assert from "node:assert/strict";
import {algebraReviewDeck as deck} from "../src/lib/public-algebra-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {publicLessonFor} from "../src/lib/public-lesson";
import {assessExpression} from "../src/lib/public-expression-check";

test("Chapter 2 review links back to the original readers and retains their launch targets",()=>{
  checkLesson(deck,[
    "9+2n","3a + 5s|5s + 3a",9,"(p-15)/3","3n+1",7,
    "23.00",11.5,16,[0,-3,-4],"No, the shorter sides add to the longest",[4,-6],
    "~y^2x~|~-3yxy~","-8x-2y",-3,"10x^3y^2","3x+4",-5,
    "7x+13","8x-24","2x+2","6x^2+15xy",16,7,
    "x^2+7x-18","8x+16",-7,"−1|1|2",-4,"2x^2+xy-15y^2",
    "~x^5x^3~|~(x^4)^2~|~x^9/x~","-27x^6",[4,-4],27,"4x^3",6,
    125,"1/36","~\\sqrt[5]{x}~|~\\sqrt{x^2}~","7x^3",125,"x > 3",
    5,3,5,7,
    "4h+2","3x^2-10x-8","3/4"
  ],[1,7,13,19,25,31,37,43,47],[1,4,7,10,12,13,16,19,22,25,28,31,34,36,37,41,43,45,47,48,49],36);
  assert.deepEqual(deck.groups.map(g=>publicLessonFor("igcse-0580-"+g.reading)?.section),
    ["2.1","2.2","2.3","2.4","2.4","2.5","2.5","2.5","2.4"]);
});

test("Chapter 2 review cross-checks costs, scope, expansions and original equations",()=>{
  const q=(n:number)=>deck.fullLesson[n-1];
  const check=(n:number,rule:string)=>assessExpression(q(n),[rule]).correct;
  assert.ok(check(4,"p/3-5"));
  assert.ok(!check(4,"p-5"));
  assert.equal(q(7).answer,(12*1.35+6.8).toFixed(2));
  assert.ok(check(17,"4+3x"));
  assert.ok(!check(22,"3x*(2x+5y)"));
  assert.ok(check(30,"xy-15y^2+2x^2"));
  assert.equal((Number(q(24).answer)*6+3)*2,90);
  assert.equal(Number(q(37).answer)**4,625**3);
  assert.equal(2*2**Number(q(43).answer),64);
  assert.equal(2**Number(q(44).answer)*2**Number(q(44).answer),64);
  const x=Number(q(45).answer);
  assert.equal(27**(x-1),9**(x+1));
  assert.equal(4*4**Number(q(46).answer),4**8);
});
