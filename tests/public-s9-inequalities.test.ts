import test from "node:test";
import assert from "node:assert/strict";
import {bounds9Deck as deck} from "../src/lib/public-s9-inequalities-deck";
import {checkLesson} from "./public-lesson-checks";
import {twoRules9} from "../src/lib/public-s9-inequalities-tools";

test("Stage 9 moves between linear inequalities, rays and intervals",()=>{
  checkLesson(deck,[
    "x ≥ 6",-4,"7 > 2","x < 6","x ≥ −5",3,"6(x + 1) ≤ 48","0 < x ≤ 7",8,
    0,"x ≥ 5","Filled at 5, arrow right","x < −3","−5 and −4","x ≥ −4",-14,"−4 < x < 5",8,"−4 ≤ x < 2",-4,"−2 ≤ x < 6",[-2,5],
    [11.5,17.5],"17 < 2x + 5 ≤ 23",[7,8,9],"−2 ≤ x < 4","3.75","x > 2 and x ≤ 6",4,9,[4,5,6,7],
    "x ≤ −3",[-2,4],8
  ],[1,10,23,32],[1,3,4,5,6,8,9,10,11,12,15,16,19,20,21,22,23,24,25,27,29,30,31,32,33,34],5);
});

test("strictness, direction, parallel rules and the equality boundary agree under substitution",()=>{
  for(let x=-12;x<=25;x+=.25){
    const pair=(i:number)=>twoRules9([x,7,8,4,32,i]);
    assert.equal(pair(0).test(x),x<8);
    assert.equal(pair(1).test(x),x<=8);
    assert.equal(pair(2).test(x),x>8);
    assert.equal(pair(3).test(x),x>=8);
    assert.equal(pair(0).edge,8);
    assert.equal(twoRules9([x,-4,5,0,17,3]).test(x),x<=-3);
  }
  assert.equal(twoRules9([0,3,2,3,1,1]).edge,null);
  assert.equal(twoRules9([0,0,2,0,2,3]).test(1),true);
});
