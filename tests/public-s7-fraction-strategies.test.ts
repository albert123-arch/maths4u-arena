import test from "node:test";
import assert from "node:assert/strict";
import {fractionStrategiesDeck as deck} from "../src/lib/public-s7-fraction-strategies-deck";
import {checkLesson} from "./public-lesson-checks";
import {copiesOf,factorPath,splitShare,takeRest} from "../src/lib/public-s7-fraction-strategies-tools";

test("Stage 7 making fraction calculations easier and checking operation order",()=>{
  checkLesson(deck,[
    [32,8,40],"2/5,28",[7,2],[45,63],[24,64,88],[7,91],[42,7,119],"168 ÷ 7 ÷ 2 × 5|168 ÷ 2 ÷ 7 × 5|168 × 5 ÷ 14",
    [7,63],[152,104],[35,7,112],"5/4,105","3/7,24","7/16,42",[40,65],[3,33],"1/3,45",[51,54,3],
    [70,21,91],"3/4,32,24","3/5,45",[2,15],"3/5,70",[17,2],"1,9/8","7/4",
    "11/7,11/10","1/3,3","1/5,1/45",[100,5,95],[11,7],
    [23,207],[21,231],"2/15,195",[192,156],"144 − 144 ÷ 18","200 − 2 × 8|23 × 8","Divide 180 by 20",[13,39,273],[15,210],"60,5/6",
    "8/25,17/25","3/7 × 2/7 + 3/7 × 4/7",[9,5],[12,7],[16,6],
    [7,91],304,"9/32"
  ],[1,9,19,27,32,42,47],[1,2,3,5,7,8,9,11,13,15,16,18,19,20,22,24,25,26,27,29,30,31,32,34,36,37,38,40,42,43,44,45,46,47,48,49],8);
});

test("The factor path preserves the dividend and both orders lead to one share",()=>{
  for(let i=2;i<=12;i++)for(let j=2;j<=12;j++)for(const reverse of [1,0]){
    const p=factorPath([13,i,j,7,reverse]);
    assert.equal(p.whole,i*j*13);
    assert.equal(p.intermediate/p.second,13);
    assert.equal(p.answer,91);
  }
  assert.equal(splitShare([7,12,120,36,0]).answer,"91");
  assert.equal(splitShare([5,6,120,6,1]).answer,"95");
  assert.equal(takeRest([16,21,2]).answer,304);
  assert.equal(copiesOf([7,12,17,5,1]).result,"7");
});
