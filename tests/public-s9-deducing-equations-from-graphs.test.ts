import test from "node:test";
import assert from "node:assert/strict";
import {lineRule9Deck as deck} from "../src/lib/public-s9-deducing-equations-from-graphs-deck";
import {checkLesson} from "./public-lesson-checks";
import {reflected9,planeLine9} from "../src/lib/public-s9-deducing-equations-from-graphs-tools";

test("Stage 9 recovers signed gradients, fractional intercepts and both reflections",()=>{
  checkLesson(deck,[
    5,[0,-3],"3/4","It stays the same",4,"x = −3",2,4,-1,5,"1/2",-6,"-2/3","13/3",0,1,3,2,-4,10,"3/2",1,"1/2",0,"-5/4",-0.25,"Undefined",
    -2,"8-2x","Distinct parallel lines",5,7,-4,9,1,-12,-1,-6,"3/5",4,"-1/4",2,7,0,0,-8,-3,13,6,2,2,-7,-5,-11,4,-8,-3,6,2,-5,1,8,
    -2,9,"-5/3",4,"7/2",-4,"-3/2","9/2","3/2","-5/2","-1/3",0,-2,"5/4","-1/2","5/2","4x − 6y = 24",10,
    -2,-5,3,-7,-0.5,3,-5,-1,4,9,0.75,2,
    "y = x³",[-1.5,4],"3x-1"
  ],[1,28,63,81,93],[1,3,5,7,8,27,28,29,30,35,46,59,63,69,70,76,79,80,81,82,85,87,88,92,93,94,95],3);
});

test("point steps, implicit rules and reflected coordinates agree",()=>{
  for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(const axis of [0,1,2]){
    const {base,other}=reflected9([a,b,12,axis]);
    if(a===0&&b===0){assert.equal(base.report,"No points");continue}
    for(const t of [-4,0,3]){
      const [x,y]=base.along(t);
      assert.ok(Math.abs(a*x+b*y-12)<1e-8);
      assert.ok(Math.abs(other.a*(axis===2?-x:x)+other.b*(axis===1?-y:y)-12)<1e-8);
    }
  }
  assert.match(planeLine9(0,0,0).report,/All points/);
  assert.match(planeLine9(2,3,13).report,/intercept 13\/3/);
});
