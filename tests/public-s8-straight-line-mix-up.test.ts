import test from "node:test";
import assert from "node:assert/strict";
import {lineProject8Deck as deck} from "../src/lib/public-s8-straight-line-mix-up-deck";
import {checkLesson} from "./public-lesson-checks";
import {lineCard8,lineAt8,names8,sortFeedback8} from "../src/lib/public-s8-straight-line-mix-up-tools";

test("Stage 8 Project 4 graph cards and a two-property sorting grid",()=>{
  checkLesson(deck,[
    [3,1],[-2,5],[0,-4],
    [3,-4],[-2,1],[0,5],[-2,-4],[0,1],[3,5],
    "A|D|I","B|F|I","G, E, B","H","G E B / C H F / D A I",
    [9,9],[0,1],[1.8,1.4],"E",9,[4,9,13],"A · y = 3x + 1 and B · y = 5 − 2x",
    [-3,5],"-3x+4",[-14,-2]
  ],[1,4,10,15,22],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,20,22,23,24],4);
});

test("The nine graph cards give every combination exactly once",()=>{
  const slots=Array.from({length:9},(_,i)=>i+1);
  assert.equal(slots.map(n=>names8[lineAt8(n)-1]).join(""),"GEBCHFDAI");
  assert.equal(new Set(slots.map(n=>lineCard8(n).slot)).size,9);
  for(const n of slots){
    const {slot,m,c}=lineCard8(n);
    assert.equal(lineAt8(slot),n);
    assert.deepEqual(slots.filter(s=>sortFeedback8([n,s]).includes("both properties match")),[slot]);
    const {seed,answer}=deck.fullLesson[n-1];
    assert.equal(seed[0],n);
    assert.equal(answer,[m,c].join(","));
  }
  assert.match(sortFeedback8([1,7]),/change column/);
  assert.match(sortFeedback8([1,2]),/change row/);
  assert.match(sortFeedback8([1,6]),/check both/);
});
