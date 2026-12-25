import test from "node:test";
import assert from "node:assert/strict";
import {gradient8Deck as deck} from "../src/lib/public-s8-gradient-and-intercept-deck";
import {checkLesson} from "./public-lesson-checks";
import {riseRun,fromTwo,signedRatio,lineFamily} from "../src/lib/public-s8-gradient-and-intercept-tools";

test("Stage 8 gradients, line families and practical units",()=>{
  checkLesson(deck,[
    "Each rises 4 per step right",[3,12],[7,2],[-3,6],[1,-8],"y = −2x − 1",5,8,[-1,-8],4,
    -7,-1,"One and the same line",[-2,4],-15,7,[-6,0],[0,11],"No, that would make the rules identical",[-2,6],-4,
    [4,-5],[2,14],-4,[2,-9],"y = 2x + 5",12,"y = −x|y = 3 − x","2x-5","-4x+3",
    [5,-2],[-1,-2],[0,-2],"The point (0, −2)","y = −x − 2",[3,-3],[6,9],"For x less than 2",
    [3,1],[-2,7],[-4,26],"One input would have two outputs",[0,5],[5,7],"Infinitely many",[-3,6],
    [8,25],"8 minutes per label",[65,97],9,[-4,35],20,[31,3],[5,13],[58,12],"No, it exceeds capacity",
    [7,43],[-7,58],[50,10],14,"A fixed charge in the model",11,-6,"Credits per kilometre",[4,10],
    "The line of gradient −7",[7,2],[4,17],[5,3],"x = 1","They describe the same line",
    [-7,11],[3,9],[20,74]
  ],[1,11,22,31,39,47,57,66,72],[1,2,4,6,9,11,13,16,18,20,22,26,28,30,31,33,36,38,39,41,42,45,48,50,51,54,56,57,58,64,65,66,67,70,71,72,73,74],6);
});

test("Signed steps recover integer gradients in both directions",()=>{
  for(let m=-10;m<=10;m++)for(const dx of [-5,-1,1,4]){
    const {a,b,rise}=riseRun([m,-3,-2,dx]);
    assert.equal(rise/dx||0,m);
    const r=fromTwo([-2,a,-2+dx,b]);
    assert.ok(r.kind==="line");
    assert.equal(r.gradient,String(m));
    assert.equal(r.intercept,"-3");
  }
  assert.equal(fromTwo([0,2,0,2]).kind,"same point");
  assert.equal(fromTwo([0,2,0,4]).kind,"vertical");
  assert.equal(signedRatio(6,-8),"-3/4");
});
test("Equal rates, equal starts and intersections are separate conditions",()=>{
  assert.equal(lineFamily([3,4,3,4,2]).kind,"same line");
  assert.equal(lineFamily([3,4,3,-4,2]).kind,"parallel");
  assert.equal(lineFamily([3,4,2,4,2]).kind,"shared y-intercept");
  assert.deepEqual(lineFamily([1,3,4,-3,2]),{kind:"cross once",a:5,b:5});
});
