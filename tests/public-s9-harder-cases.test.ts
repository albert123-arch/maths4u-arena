import test from "node:test";
import assert from "node:assert/strict";
import {scaledRows9Deck as deck} from "../src/lib/public-s9-harder-cases-deck";
import {checkLesson} from "./public-lesson-checks";
import {supplyRows9} from "../src/lib/public-s9-harder-cases-tools";

test("scale equations and compare two combinations",()=>{
  checkLesson(deck,[
    [6,-3,21],[3,-1],[4,3],[-2,4],"7/3,-1",[1,-1],[1,1],[2.5,3],
    [12,7],44,[7,10],74,"x − 2y = 3",
    [6,2],34,[8,3],43,"No",
    33,[2,2],1
  ],[1,9,14,19],[1,2,3,4,6,7,8,9,10,11,13,14,15,16,17,18,19,20,21],2);
});

test("bar totals respect a common unit price and the chosen context",()=>{
  assert.deepEqual(supplyRows9([8,3,3,2,1,4,2]).totals,[30,20]);
  assert.equal(supplyRows9([12,7,2,2,2,1,0]).report,"Totals 38 and 31 cm");
});
