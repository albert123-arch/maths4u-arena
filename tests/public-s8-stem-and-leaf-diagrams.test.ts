import test from "node:test";
import assert from "node:assert/strict";
import {stemLeaves8Deck as deck} from "../src/lib/public-s8-stem-and-leaf-diagrams-deck";
import {checkLesson} from "./public-lesson-checks";
import {stemPlot8,leafValue8,pairedLeaves8} from "../src/lib/public-s8-stem-and-leaf-diagrams-tools";

test("Stage 8 preserves repeated leaves and compares two sides at a common scale",()=>{
  checkLesson(deck,[
    [2,7],[2,3,9],2,[0,4,4,6,7],2,10,
    28,45,17,6,37,[37,3],
    3,2,5,[22,24],23,24,
    3.6,[4,4],3.35,3.4,440,160,
    5,2,[29,29],"Club L",30,29,"The medians agree but the ranges differ",
    4,12,15,
    3.7,6,14
  ],[1,7,13,19,25,32,35],[1,2,4,6,7,9,11,12,13,14,16,18,19,21,23,24,25,27,28,29,31,32,34,35,36,37],2);
});

test("a stem and its ordered leaves recover all values including inserted zeros",()=>{
  for(let i=1;i<=7;i++)for(const scale of [0,1,2]){
    const p=stemPlot8([i,scale,1,1,0]);
    const decoded=p.rows.flatMap((row,stem)=>row.map(leaf=>leafValue8(10*stem+leaf,scale)));
    assert.deepEqual(decoded,[...p.values].sort((x,y)=>x-y));
    assert.equal(p.first,0);
  }
  const withGap=stemPlot8([3,0,1,0,33]);
  assert.deepEqual(withGap.rows[3],[]);
  assert.deepEqual(withGap.rows[2],[0,0,2,4]);
  const [l,r]=pairedLeaves8([5,6]);
  assert.equal(l.mean,r.mean);
  assert.equal(l.median,r.median);
  assert.notEqual(l.range,r.range);
});
