import test from "node:test";
import assert from "node:assert/strict";
import {dataDisplays8Deck as deck} from "../src/lib/public-s8-representing-data-deck";
import {checkLesson} from "./public-lesson-checks";
import {roomGroups8,rooms8} from "../src/lib/public-s8-representing-data-tools";

test("Stage 8 chooses a display to answer a question and interprets twenty paired measurements",()=>{
  checkLesson(deck,[
    "Carroll diagram","Tally chart","Dual bar chart","Compound bar chart","Frequency diagram","Time series graph","Scatter graph","Pie chart",40,"Stem-and-leaf diagram",
    8,1,4,21,[55,32],10,22,
    2,11,9,10,2,20.5,[8,2,1,9],
    "B","C",192,210,"Age 10","No",
    11,3,5,4,"7/11",8,
    3,12,"11/18","Positive",92,"No",34,
    8,"Scatter graph","Both"
  ],[1,11,18,25,31,37,44],[1,3,5,7,10,11,14,15,17,18,21,23,24,25,27,29,30,31,33,36,39,40,42,43,44,45,46],9);
});

test("the Venn regions are disjoint and preserve all twenty measured pairs",()=>{
  assert.equal(rooms8.length,20);
  assert.equal(new Set(rooms8.map(p=>p.join(","))).size,20);
  for(const x of [20,50,60,80,100])for(const y of [5,25,30,50]){
    const p=roomGroups8([x,y]);
    assert.equal(p.groups.flat().length,20);
    assert.equal(new Set(p.groups.flat()).size,20);
    assert.equal(p.both+p.area,rooms8.filter(r=>r[0]>=x).length);
    assert.equal(p.both+p.people,rooms8.filter(r=>r[1]>=y).length);
    assert.equal(p.any,rooms8.filter(r=>r[0]>=x||r[1]>=y).length);
  }
  assert.ok(roomGroups8([60,30]).groups[0].includes(11));
});
