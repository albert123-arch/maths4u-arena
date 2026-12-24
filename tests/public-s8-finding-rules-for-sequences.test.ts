import test from "node:test";
import assert from "node:assert/strict";
import {spatialRules8Deck as deck} from "../src/lib/public-s8-finding-rules-for-sequences-deck";
import {checkLesson} from "./public-lesson-checks";
import {frameCount,windowTerms} from "../src/lib/public-s8-finding-rules-for-sequences-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Stage 8 spatial rules link fixed pieces and repeated groups to algebraic expressions",()=>{
  checkLesson(deck,[
    [10,22],[5,8],[18,22],"2n+7","8n",
    [4,5],[7,10],[6,7],"4n+3",7,[39,28],
    [21,36],[33,18],"3n+1","5n+2",[19,32],[3,2],
    [20,24],"4n+4",[9,32],[32,36],[12,12],
    304,[121,66],82,"6n+4",
    [12,5],[7,3],[78,214],[123,147,171],
    "8n+5",72,[3,67]
  ],[1,6,12,18,23,27,31],[1,2,4,5,6,7,9,11,12,14,15,16,17,18,19,21,22,23,24,25,27,29,30,31,32,33],3);
});

test("Count sticks independently in two directions, and border tiles by area",()=>{
  for(let n=1;n<=12;n++){
    assert.equal(frameCount(n,1).count,2*n+n+1);
    assert.equal(frameCount(n,2).count,3*n+2*(n+1));
    assert.equal(frameCount(n,3).count,(n+2)**2-n**2);
    assert.equal(frameCount(n,4).count,n*4);
  }
  const rows=windowTerms([6,9,15,4,0]);
  assert.deepEqual(rows.filter(r=>r.hidden).map(r=>r.count),[123,147,171]);
  assert.equal(assessExpression(deck.fullLesson[14],["3n+2(n+1)"]).correct,true);
  assert.equal(assessExpression(deck.fullLesson[18],["(n+2)^2-n^2"]).correct,true);
  assert.equal(assessExpression(deck.fullLesson[18],["4n"]).correct,false);
});
