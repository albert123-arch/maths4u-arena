import test from "node:test";
import assert from "node:assert/strict";
import {diamondDecimalsDeck as deck} from "../src/lib/public-s8-diamond-decimals-deck";
import {checkLesson} from "./public-lesson-checks";
import {diamondValues,recoverDiamond} from "../src/lib/public-s8-diamond-decimals-tools";

test("Stage 8 midpoint rule and reverse clues",()=>{
  checkLesson(deck,[
    [3.6,5],[3.6,1.7],3,3,[5.2,5.2],0.7,
    [-0.5,1],[1,0.25],[0.05,0.025],"Top|Bottom|Centre","(A + B + C + D) ÷ 2",
    [3.2,3.2,4],[3,3.8],"No, the opposite sums differ",[2.9,3.05],[0.2,0.4],
    [3.4,0.8,3.4],[2.7,1.7],"The value of A",[3.2,2.3],
    1.2,[4.1,2.1],[0.4,0.2]
  ],[1,7,12,17,21],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],2);
});

test("opposite sums, alternating changes and closure at any start",()=>{
  for(let a=-20;a<=20;a+=2)for(let c=-16;c<=16;c+=2){
    const d=diamondValues([a,8,c,-10]),other=diamondValues([a+1,7,c+1,-11]);
    assert.deepEqual(d.means,other.means);
    assert.equal(+d.centre,(a+c-2)/40);
    const clue=d.means.map(n=>Math.round(Number(n)*10));
    for(const start of [-12,a,8]){
      assert.equal(recoverDiamond([...clue,start]).closed,true);
      assert.equal(recoverDiamond([clue[0]+1,...clue.slice(1),start]).closed,false);
    }
  }
  assert.equal(diamondValues([13,36,50,22]).centre,"3.025");
});
