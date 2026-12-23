import test from "node:test";
import assert from "node:assert/strict";
import {generatingSequencesOneDeck as deck} from "../src/lib/public-s7-generating-sequences-one-deck";
import {checkLesson} from "./public-lesson-checks";
import {addPair,cardSteps,finalTerm,petals,twoRules} from "../src/lib/public-s7-generating-sequences-one-tools";

test("Follow rules, reverse jumps and challenge a Fibonacci-type prediction",()=>{
  checkLesson(deck,[
    [-5,-1,3],[-2,-7],[-24,-17],[-6,4],[-6,-3],[-15,-23,-31],[8,-3,5],[17,8],
    [12,17],[-12,-14],[0,-6],[15,4],[-5,10],[-3,-6],[-5,10],[-15,-3],[5,3,1],
    [14,18],[16,31],[-15,-22],[-18,-14],[2,2],[4,0],[-12,12],[31,15,16],
    [9,15,21],[7,27,5],[9,0,-6],[36,37,1],[9,16,25],[5,8,13],[5,6,45],
    [6,31,37],[-7,14,7],[-14,-3,8],[14,22,30],[0,17],[-10,-17],[4,39],[6,-4],[6,-6,12],[8,-2,-12],[8,22,50],
    [6,12,24],[12,6,3],[6,-12,24,-48],[4,12,36],[-12,23,11],[-7,7],[9,-7,11],[3,3,1],[-9,3,-24],[-20,35,55],
    [29,5,35],[35,6,41],[6,-7,-12],"The list has no last term",[5,8,11,14],[8,22,36],[7,2,7,7],"4, 8, 16, 32, 64",
    [12,16,4],[14,54],[-15,12],[0,0],[-10,-18],"20|40","Only adding 1 fits out of these two",[4,11,25],[4,3,115],[3,76,123],
    [-6,13],[37,6,45],[24,48,30]
  ],[1,9,18,26,33,44,54,62,72],[1,4,7,9,12,17,18,21,26,30,31,32,33,35,38,40,42,43,44,46,48,50,53,54,56,57,60,61,62,64,67,69,70,71,72,73,74],9);
});

test("Check every starting digit pair and both tenth-term investigations",()=>{
  const answers=new Map<number,number[]>();
  for(let x=0;x<10;x++)for(let y=0;y<10;y++){
    const last=addPair([x,y])[9];
    assert.equal(last,21*x+34*y);
    assert.ok(!answers.has(last));
    answers.set(last,[x,y]);
  }
  assert.deepEqual(answers.get(186),[4,3]);
  assert.deepEqual(answers.get(199),[3,4]);
  assert.deepEqual(answers.get(241),[5,4]);
  assert.deepEqual(petals.slice(1),petals.slice(0,-1).map(([a,b])=>[b,a+b]));
});
test("Compare competing operations and verify closed and open boundaries",()=>{
  for(let x=-8;x<=8;x++)for(let f=-3;f<=4;f++){
    const {add,multiply}=twoRules([x,f]);
    assert.deepEqual(add.slice(0,2),multiply.slice(0,2));
    assert.equal(add[2]===multiply[2],x===0||f===1);
    assert.equal(cardSteps([x,f,3,1]).last-cardSteps([x,f,3,0]).last,3*(f-1));
  }
  assert.deepEqual(finalTerm([5,6,5]),{last:29,next:35});
  assert.deepEqual(finalTerm([5,6,6]),{last:35,next:41});
});
