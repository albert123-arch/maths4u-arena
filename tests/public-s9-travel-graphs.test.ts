import test from "node:test";
import assert from "node:assert/strict";
import {travel9Deck as deck} from "../src/lib/public-s9-travel-graphs-deck";
import {checkLesson} from "./public-lesson-checks";
import {readTrace9,trips9,travelRead9} from "../src/lib/public-s9-travel-graphs-tools";

test("read seven time graphs, crossings and the gradient of a tangent",()=>{
  checkLesson(deck,[
    60,0,480,"Distance fixed at 720 m",2,840,
    40,80,40,40,60,360,120,6,540,9,
    4,50,5,40,[120,100],50,10,80,360,3,8,60,80,12,"Equal",
    36,12,12,6,6,"Mean speed from the start",[2,3],[60,120,0,60],
    80,420,"Distance travelled"
  ],[1,7,17,32,40],[1,2,3,5,6,7,8,9,10,11,13,15,16,17,19,21,22,24,26,28,30,31,32,33,35,37,38,39,40,41,42],1);
});

test("preserve speed jumps, stopped distances and different slopes at a meeting",()=>{
  assert.deepEqual(readTrace9(trips9[1].lines[0],4),[60,120]);
  assert.deepEqual(readTrace9(trips9[0].lines[0],9),[720]);
  assert.deepEqual(trips9[5].lines.map(l=>readTrace9(l,8)),[[480],[480]]);
  assert.match(travelRead9([6,18,1]).report,/Cart 9 · tangent 6 m/);
});
