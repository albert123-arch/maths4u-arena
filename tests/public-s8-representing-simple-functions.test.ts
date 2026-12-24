import test from "node:test";
import assert from "node:assert/strict";
import {simpleFunctions8Deck as deck} from "../src/lib/public-s8-representing-simple-functions-deck";
import {checkLesson} from "./public-lesson-checks";
import {testArrows,machinePath,quotes} from "../src/lib/public-s8-representing-simple-functions-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Stage 8 machines, directed mappings and cost functions",()=>{
  checkLesson(deck,[
    [11,21],"3x+2",[-17,-9],"Yes, each input has one output","7x-3",[20,-7],[1,14],3,1,
    "(x+8)/2","x/2+8","8,31/2",[3,-7],"5x+12","36-3x",
    [19,11],[3,8],49,[4,7],"2,7/2","4(x+5)","(x-6)/3",7,-5,[84,25],
    [42,7],[12,30],"(y-4)/5","(18-y)/3","4(y-2)/3",[4,-10],
    [9,6],"1/4,3/4","1/2,5",[-4,4],[0,1],
    [5,3],[-3,19],"3-2x","4x+6",[28,1],
    "7x+8","3x-36",[12,24],
    "Yes, each input has one output",18,"8x+13"
  ],[1,10,16,26,32,37,42,45],[1,2,4,6,8,9,10,11,13,14,15,16,18,20,22,24,25,26,28,29,30,31,32,34,36,37,39,40,41,42,43,44,45,46,47],4);
});

test("Check each relation, including many-to-one, an empty row and a double output",()=>{
  assert.deepEqual([1,2,3,4,5,6].map(n=>testArrows(n).startsWith("Function")),[true,true,false,false,true,true]);
  assert.equal(testArrows(4),"Input 5 has 0 outputs");
});
test("Exact forward and inverse machines, including negative, fractional and zero factors",()=>{
  assert.equal(machinePath([3,4,2,18,1,0]).end,"31/2");
  assert.equal(machinePath([3,4,2,31,2,1]).end,"18");
  assert.equal(machinePath([-3,2,4,10,1,1]).end,"-4");
  assert.equal(machinePath([0,1,7,7,1,1]).end,"Any input");
  assert.equal(machinePath([0,1,7,8,1,1]).end,"No input");
  assert.equal(assessExpression(deck.fullLesson[29],["(4y-8)/3"]).correct,true);
  assert.equal(assessExpression(deck.fullLesson[29],["4y/3-2"]).correct,false);
  assert.deepEqual([11,12,13].map(n=>quotes([7,8,4,44,n]).cheaper),["A costs less","equal","B costs less"]);
});
