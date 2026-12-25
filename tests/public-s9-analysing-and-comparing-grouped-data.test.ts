import test from "node:test";
import assert from "node:assert/strict";
import {grouped9Deck as deck} from "../src/lib/public-s9-analysing-and-comparing-grouped-data-deck";
import {checkLesson} from "./public-lesson-checks";
import {centre9,climate9,groupedTable9,runs9,shoes9} from "../src/lib/public-s9-analysing-and-comparing-grouped-data-tools";

test("Discrete sizes, middle positions and comparisons from incomplete information",()=>{
  checkLesson(deck,[
    [0.625,10],[38.5,40],38.5,[4,6,4,2],[37,39],620,38.75,"37–39",[8,39.5],"The mode lies outside the modal class",
    "B",[9,7],135,18.5,14.5,[8,0],
    [14,14],[5,10],"B had the fastest observed time, with no guarantee about the next race","4/3,0",
    "D","C","B|C",[16,24],39,21,20,15,
    7,23.5,7,"B",8,21.25,6,"B is modal|Both middle ranks are in B",[17,325],
    "C",21,"Number of readings below 20"
  ],[1,11,17,21,29,38],[1,2,4,6,7,9,10,11,12,14,16,17,18,19,20,21,22,23,25,27,28,29,31,33,35,36,37,38,39,40],4);
});

test("Grouping preserves the counts, with a potentially different mean and median",()=>{
  const p=shoes9([44,3]);
  assert.deepEqual(p.rows.map(r=>r.f),[4,6,4,2]);
  assert.deepEqual(p.summary.modes,[40]);
  assert.equal(p.estimate,38.75);
  assert.deepEqual(shoes9([44,4]).rows.map(r=>r.f),[6,8,2]);
  for(let k=0;k<10;k++){
    const g=groupedTable9([4,6,8,2,k]);
    assert.deepEqual(g.middle,[2,3]);
    assert.equal(g.actual.median,15+k);
    assert.equal(g.actual.mean,g.estimate-5+k);
  }
  assert.deepEqual(groupedTable9([1,0,0,1,1]).middle,[1,4]);
  assert.equal(centre9(runs9[0]).mean,centre9(runs9[1]).mean);
  assert.deepEqual(centre9(climate9[0]).modes,[5,9,23]);
  assert.deepEqual(centre9(climate9[1]).modes,[24]);
});
