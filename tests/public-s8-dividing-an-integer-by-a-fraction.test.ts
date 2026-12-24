import test from "node:test";
import assert from "node:assert/strict";
import {countFractionGroupsDeck as deck} from "../src/lib/public-s8-dividing-an-integer-by-a-fraction-deck";
import {checkLesson} from "./public-lesson-checks";
import {groupCounts} from "../src/lib/public-s8-dividing-an-integer-by-a-fraction-tools";

test("Stage 8 fractional grouping, reciprocal reasoning, rates and comparisons",()=>{
  checkLesson(deck,[
    18,15,15,[48,16],[35,17],[32,10],[60,12],"The quotient",
    "6,1/2","1/2,2/3","6,2/3","11,1/8","4,2/7",
    16,[7,56],[4.5,22.5],
    [63,3],[72,18],"~7\\times\\frac65~",[10,7],"8/7,16","12/5,36","8/3,40/3",6,"2/3,9",[15,15],
    22,9,[8,3,4],[11,1,5],[5,5,6],[11,1,4],[1,5,7],"~20\\times\\frac8{15}~","10,1/6","1/6,2/7",[22,0],[14,15],
    12,"~5\\div\\frac34~",10,1,"It halves","2/3",
    [21,10.5],[15,30],"The first quotient",[32,16],[20,10],"It decreases","No","2/3,2/5","3/5,1/2",10,
    24,"4,2/3",40
  ],[1,9,14,17,27,39,45,55],[1,3,4,6,8,9,10,12,13,14,16,17,19,20,23,24,26,27,29,32,34,36,38,39,41,42,43,45,47,49,51,54,55,56,57],4);
});

test("Every model grouping conserves the available pieces with a valid partial final group",()=>{
  for(let n=1;n<=18;n++)for(let d=2;d<=16;d++)for(let p=1;p<d;p++){
    const {proper,complete,extra}=groupCounts([n,p,d]);
    assert.ok(proper&&extra>=0&&extra<p);
    assert.equal(complete*p+extra,n*d);
    assert.ok(Math.abs((complete+extra/p)*p/d-n)<1e-10);
  }
  assert.equal(groupCounts([8,8,8]).proper,false);
  assert.equal(groupCounts([4,5,6]).left,"2/3");
  assert.equal(groupCounts([4,5,6]).partial,"4/5");
});
