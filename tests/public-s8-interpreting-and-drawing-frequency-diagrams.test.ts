import test from "node:test";
import assert from "node:assert/strict";
import {frequencyDiagrams8Deck as deck} from "../src/lib/public-s8-interpreting-and-drawing-frequency-diagrams-deck";
import {checkLesson} from "./public-lesson-checks";
import {inClass8,timeBins8} from "../src/lib/public-s8-interpreting-and-drawing-frequency-diagrams-tools";

test("Stage 8 builds and interprets equal-width classes and checks boundaries",()=>{
  checkLesson(deck,[
    "B",32,6,"Pie chart",14,7,"B",
    "1/4",150,12,
    5,[5,3],5,
    "Waiting time","0 then every 5 to 20",4,8,26,"Leave gaps",
    3,12,[5,10],12,60,"No",3,7,[6,4],
    10,"1/2","8 ≤ t < 12","Total frequency",
    2,2,3,2,4,"20",10,2,
    5,"5 ≤ t < 10|10 ≤ t < 15",5,"Group B",50,24,"First group",18,
    "15 ≤ t < 20",10,5
  ],[1,8,11,14,20,29,33,41,49],[1,4,7,8,10,11,13,14,15,19,20,24,26,28,29,31,33,36,39,41,43,47,48,49,50,51],5);
});

test("each admitted reading belongs to exactly one bin under both endpoint rules",()=>{
  for(const width of [4,5,10]){
    for(let x=0;x<=20;x+=width){
      assert.equal(inClass8(x,0,width),x/width);
      assert.equal(inClass8(x,1,width),x/width-1);
    }
  }
  for(const sample of [1,2,3])for(const group of [0,1,2])for(const upper of [0,1]){
    const {raw,rows,width}=timeBins8([sample,group,upper]);
    assert.deepEqual(rows.flatMap(r=>r.items).sort((a,b)=>a-b),[...raw].sort((a,b)=>a-b));
    rows.forEach(({items},i)=>items.forEach(x=>assert.ok(upper?x>width*i&&x<=width*(i+1):x>=width*i&&x<width*(i+1))));
  }
  assert.deepEqual(timeBins8([1,0,0]).counts,[3,7,6,4]);
  assert.deepEqual(timeBins8([3,0,0]).counts,[3,8,7,6]);
});
