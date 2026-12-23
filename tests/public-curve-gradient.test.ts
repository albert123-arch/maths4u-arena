import test from "node:test";
import assert from "node:assert/strict";
import {gradientDeck as deck} from "../src/lib/public-curve-gradient-deck";
import {checkLesson} from "./public-lesson-checks";

import {gradientData} from "../src/lib/public-curve-gradient-tools";

test("18.6 covers signed gradients, tangents, chords and rates in 60 minutes",()=>{
  checkLesson(deck,[
    "Positive at 2 km|Zero at 4 km|Negative at 6 km",2,
    -2,[-4,4],[-1,-1.5],
    8,
    1,[3,2],[2,1.25],
    60,"A local estimate at year 4.5 is 1390|The rate may change",
    [0,-1,0],-2,
    5,
    0,[-3,-2],-20
  ],[1,3,6,7,10,12,14,15],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],4);
});

test("each tangent agrees with a centred numerical slope and both readings",()=>{
  for(const model of ["tgAlign","tgRate"] as const)for(let id=1;id<=4;id++){
    for(let t=model==="tgRate"?1:-3;t<=(model==="tgRate"?7:3);t+=0.5){
      const d=gradientData(model,model==="tgRate"?[id,t,4,1]:[id,t,0,3,1,1]);
      const h=0.0001;
      const slope=(d.at(t+h)-d.at(t-h))/(2*h);
      assert.ok(Math.abs(d.target-slope)<1e-6);
      assert.equal(d.line(t),d.at(t));
      assert.ok(d.run>0);
      assert.equal(d.rise/d.run,d.target);
      if(model==="tgRate")assert.ok(d.left>=0&&d.right<=8);
      else for(const step of [0.25,1,3]){
        const chord=gradientData("tgSecant",[id,t,step,1]);
        assert.equal(chord.line(t+step),d.at(t+step));
        assert.equal(chord.rise/step,chord.m);
      }
    }
  }
  const trial=gradientData("tgAlign",[1,2,-1,1,0,1]);
  assert.equal(trial.m,-1);
  assert.equal(trial.target,2);
  assert.equal(trial.line(2),2);
});

test("the rate triangles use the stated coordinates on each tangent",()=>{
  for(const [n,...points] of [[6,2,34,6,66],[10,2,1240,6,1480],[14,1,0.5,5,20.5],[17,3,430,7,350]]){
    const {left,right,line}=gradientData("tgRate",deck.fullLesson[n-1].seed);
    assert.deepEqual([left,line(left),right,line(right)],points);
  }
});
