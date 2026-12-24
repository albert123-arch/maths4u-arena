import test from "node:test";
import assert from "node:assert/strict";
import {percentChanges8Deck as deck} from "../src/lib/public-s8-percentage-increases-and-decreases-deck";
import {checkLesson} from "./public-lesson-checks";
import {compareBase,changeBy,compareCharges,stagesOfChange} from "../src/lib/public-s8-percentage-increases-and-decreases-tools";

test("Stage 8 percentage changes, small proportions, charges and successive changes",()=>{
  checkLesson(deck,[
    [240,75],[80,115],[36,54],[6.5,45.5],[12,60],18,[30,70],"75,400/3",[12,36],[4.2,420],
    35,[36,22.5],[45,-18],[30,7.5],[48,368],[48,272],
    [75,450],[22,66],[9,81],[27,63],[100,1350],[24,936],[17,3417],[80,144],[441,9],[25,20],[18,30],[6,86],[46,100],[117,75],[36,2364],
    63,25,"2/3",[20,12.5],[25,20],[8,12.5],[20,15],[48,6352],[17,8483],
    [63,117],[4.5,31.5],[60,61.2],[48,44.8],[9,159],[49,329],[4.2,51.8],[360,368],[18,12.5],
    [74,72],[102,102],[221,222],[108,106],[207,3],[107,98],[168,172],[240,15],
    80,[50,50],[100,80],[160,136],21,"A 9% decrease",[60,-12],
    "Both give the same result",[320,25],[36,100],[75.6,26],"It is undefined because the base is zero","No, it gives a negative price",[100,-60],
    [56,17.5],68,[288,-4]
  ],[1,11,17,32,41,50,58,65,72],[1,2,4,6,8,10,11,12,14,15,16,17,19,21,24,26,29,31,32,34,36,38,40,41,43,46,49,50,52,54,57,58,59,60,62,64,65,66,68,70,71,72,73,74],7);
});

test("Reverse comparisons preserve size, and a zero base has no percentage change",()=>{
  assert.deepEqual(compareBase([80,100,0]),{first:80,last:100,diff:20,size:20,percent:25});
  assert.deepEqual(compareBase([80,100,1]),{first:100,last:80,diff:-20,size:20,percent:-20});
  assert.equal(compareBase([5,0,1]).percent,null);
  assert.equal(changeBy(150,-100),0);
  assert.equal(changeBy(150,-110),-15);
  assert.equal(compareCharges([120,-25,12,-15,0]).gap,0);
});
test("Switching two rates preserves the end result with no intermediate rounding",()=>{
  for(const a of [1,74,195.5])for(const p of [-100,-40,2.5,125])for(const q of [-50,0,14,28.5]){
    const direct=stagesOfChange([a,p,q,0]),reverse=stagesOfChange([a,p,q,1]);
    assert.ok(Math.abs(direct.end-reverse.end)<1e-9);
    assert.ok(Math.abs(direct.net-(p+q+p*q/100))<1e-9);
  }
});
