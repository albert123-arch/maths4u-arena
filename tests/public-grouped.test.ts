import test from "node:test";
import assert from "node:assert/strict";
import {groupedDeck as deck} from "../src/lib/public-grouped-deck";
import {checkLesson} from "./public-lesson-checks";

import {bands,classOf,groupedLabs as labs,hidden} from "../src/lib/public-grouped-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";
test("Grouped measurements distinguish class membership, estimates and exact totals",()=>{
  checkLesson(deck,[
    "Second class","10.01|19.9|20",10,25,
    "20 ≤ t < 30",200,390,19.5,15,
    "10 ≤ t < 20","12,40/3",3.5,
    "20 < R < 40",[20.1,39.9],
    [2,2.5],8.5,"The modal class is 5–9|Exactly four pupils scored at least 10",
    35,22,"The actual minimum and maximum"
  ],[1,5,10,13,15,18],[1,2,4,5,6,8,9,10,11,12,13,14,15,16,17,18,19,20],5);
  assert.ok(publicLessonsFor("statistics-grouped-data").some(d=>d.id===deck.id));
  assert.deepEqual(bands([3,7,8,2]).rows.map(r=>r.product),[15,105,200,70]);
  assert.equal(bands([2,4,3,1],true).estimate,"17/2");
  assert.equal(bands([0,0,0,0]).estimate,"no data");
  assert.match(labs.grpRange.result([9.9,30]),/20.1/);
});
test("Class endpoints occur once and hidden values can move above and below the estimate",()=>{
  for(let n=0;n<=40;n++)for(const r of [0,1]){
    const i=classOf(n,r);
    assert.ok(r?10*i<n&&n<=10*i+10:10*i<=n&&n<10*i+10);
  }
  assert.deepEqual([classOf(0,1),classOf(40,0)],[-1,4]);
  for(let a=0;a<10;a++)for(let b=10;b<20;b++)for(let c=20;c<30;c++){
    const {readings,sum,range}=hidden([a,b,c]);
    assert.deepEqual(readings.map(x=>classOf(x,0)),[0,0,1,1,1,2]);
    assert.equal(sum,2*a+3*b+c);
    assert.equal(range,Math.max(...readings)-Math.min(...readings));
  }
  assert.ok(hidden([0,10,20]).sum<80&&hidden([9,19,29]).sum>80);
});
