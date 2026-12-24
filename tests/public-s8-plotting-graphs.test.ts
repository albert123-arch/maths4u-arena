import test from "node:test";
import assert from "node:assert/strict";
import {plotting8Deck as deck} from "../src/lib/public-s8-plotting-graphs-deck";
import {checkLesson} from "./public-lesson-checks";
import {visibleLine,testPair,plotTable,comparePlots} from "../src/lib/public-s8-plotting-graphs-tools";

test("Stage 8 straight-line tables, scales, input tests and intercepts",()=>{
  checkLesson(deck,[
    [-10,10],[-6,-2,4],"The origin (0, 0)",[-2,-1],9,[1,5],-4,[-8,4],1,7,6,[7,1,-8],-2,7,
    [4,5],3,[-12,-15],[-26,24],2.5,[24,-8],[4,8],"The coordinates of each original point",[-6,-6],[0,4.5,7],[-7,4.5],
    [40,1],"Yes, substitution gives 53",[-39,-69],23,[-25,-83],"The point (18, −71)",1,
    [-10,14],[14,10],[-3,5],[-0.5,0.5],[1,-11],[-11,7],[2,-10],
    9,[29,44],6,"The point (3, 24)",12,[24,12],"No candle remains after 12 hours",-6,[1.5,0],
    "4x+6",[12,24],5.75,[-1.5,0],"A segment from (0, 6) to (4, 22)","48-3x",[18,16],12,[5,14],"5x+14",[19,64],
    [18,14],[4,24],"A, because each extra session costs less",[-4,8],0,[-4,0],[2.5,0],"y = −3x",[6,-3],
    [7,3,-5],[18,59],[5,17]
  ],[1,15,26,33,40,49,60,69],[1,2,4,6,10,13,14,15,16,18,21,22,24,26,27,28,31,32,33,35,37,39,40,41,43,44,46,48,49,51,53,54,57,59,60,61,62,63,65,66,68,69,70,71],5);
});

test("Lines are clipped at the four grid edges, independent of the coordinate test",()=>{
  assert.deepEqual(visibleLine(0,10,1,1),[-10,10,10,10]);
  assert.equal(visibleLine(0,-11,1,1),null);
  assert.equal(visibleLine(1,25,1,1),null);
  assert.deepEqual(visibleLine(-2,0,1,1),[-5,10,5,-10]);
  assert.deepEqual(visibleLine(.5,0,1,2),[-10,-5,10,5]);
  for(const [sx,sy] of [[1,1],[2,3],[10,6]]){
    const answer=testPair([-2,5,-24,53,sx,sy]);
    assert.equal(answer.error,0);
    assert.equal(answer.visible,sx>=3&&sy>=6);
  }
});
test("Table membership and crossings use original coordinates",()=>{
  assert.deepEqual(plotTable([4,6,5.75])[2],[5.75,29]);
  assert.deepEqual(plotTable([-3,1,0]),[[-2,7],[-1,4],[0,1],[1,-2],[2,-5]]);
  assert.equal(comparePlots([3,12,5,4,4]).gap,0);
  assert.equal(comparePlots([2,3,2,-4,-15]).gap,7);
});
