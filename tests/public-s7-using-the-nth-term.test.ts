import test from "node:test";
import assert from "node:assert/strict";
import {usingNthTermDeck as deck} from "../src/lib/public-s7-using-the-nth-term-deck";
import {checkLesson} from "./public-lesson-checks";
import {termAt,termLocation,doubleValues} from "../src/lib/public-s7-using-the-nth-term-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Use n for a position and decide if a term occurs",()=>{
  checkLesson(deck,[
    [4,12,32],"3n","8n",[14,35,77],[45,8,108],"12n",[78,260,13],[35,56,21],
    "14n","0n","17n",[144,480,20],[9,126,189],[34,36,48],[3,12,64],
    "n+10",[16,23,65],[-5,6,4],"n-4","n+25","n-1","n-13",[22,4,18],[30,34],
    [-10,10,12],[23,24,25],[34,35,36],"n + 6 gives 6, 7, 8",[11,11],[9,23,14],[6,12,14],"n-15",
    "6n",[42,17,11],[9,10,72,80],"3n|n − 7|n + 15",[19,14,36],"The calculation works but −2 is not a position",
    "n-9",[99,10],[60,16,44]
  ],[1,9,16,25,33,39],[1,2,3,5,6,8,9,11,12,13,14,15,16,17,18,19,21,22,23,24,25,26,28,29,31,32,33,34,35,36,37,38,39,40,41],4);
});

test("A reversed rule needs a positive integer input and handles the zero multiplier separately",()=>{
  for(let kind=1;kind<=3;kind++)for(let k=0;k<=30;k++){
    const values=Array.from({length:150},(_,i)=>termAt(kind,k,i+1));
    for(let target=-30;target<=120;target++){
      const pos=values.indexOf(target)+1;
      assert.equal(termLocation([kind,k,target]),!pos?"No position":kind===1&&k===0?"Every position":"Position "+pos);
    }
  }
  assert.deepEqual(doubleValues(10),{position:20,previous:1024});
});
test("Equivalent rules in n are accepted without relaxing the answer check",()=>{
  for(const [i,formula] of [[2,"n+n+n"],[10,"0"],[19,"-4+n"],[32,"n-3*5"]] as const){
    const item=deck.fullLesson[i-1];
    assert.ok(assessExpression(item,[formula]).correct);
    assert.ok(!assessExpression(item,[formula+"+1"]).correct);
  }
});
