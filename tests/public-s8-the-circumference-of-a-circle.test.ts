import test from "node:test";
import assert from "node:assert/strict";
import {unrollCircle8Deck as deck} from "../src/lib/public-s8-the-circumference-of-a-circle-deck";
import {checkLesson} from "./public-lesson-checks";
import {rolling,piEstimate,undoRim,outlineLength} from "../src/lib/public-s8-the-circumference-of-a-circle-tools";
import {assess} from "../src/lib/public-number-tools";

test("Stage 8 circumference measurements, approximation, inversion and compound outlines",()=>{
  checkLesson(deck,[
    [3.15,3.14],[27,28.27],[16,8],[2,1],
    [8,25.13],[6.25,39.27],[90,283],[53.41,160.22],[24,6],"5 cm",
    "14π cm",[131.88,132],[168,175.84],[220,0.09],[0.16,0.48],"The fraction gives a larger value",
    [37.7,188.5],[97.39,3.9],[50.27,26],[94.2,25],179,
    "7.64","6.37",[29.28,14.64],[79.58,39.79],19,[35,35.01],[200,63.66],[3.82,1.91],"The diameter is too large",
    [14,7],[18,4.5],[44,6],[90,20],10,
    [13,13],[64,108],[16,15],[41,9],[48,37.7],
    3.145,"19.10","67.42"
  ],[1,5,11,17,22,31,36,41],[1,2,4,5,7,9,10,11,12,14,16,17,19,21,22,24,25,27,29,30,31,32,33,34,35,36,38,39,40,41,42,43],4);
});

test("The ratio is constant, a fixed string error matters more for small circles and inverse operations agree",()=>{
  for(const d of [1,3.6,75,132.8]){
    const {ratio,travel}=rolling([d,180,0]);
    assert.ok(Math.abs(ratio-Math.PI)<1e-12);
    assert.ok(Math.abs(travel*2-Math.PI*d)<1e-10);
    for(const i of [0,1,2,3])assert.ok(Math.abs(undoRim([piEstimate(d,i).length,i]).r-d/2)<1e-10);
  }
  assert.ok(rolling([8,360,2]).ratio>rolling([32,360,2]).ratio);
  assert.equal(outlineLength([16,4,1]).total,outlineLength([16,4,5]).total);
  assert.equal(outlineLength([18,10,2]).total,18+4.5*Math.PI);
  assert.equal(outlineLength([18,10,3]).total,38+9*Math.PI);
  assert.equal(outlineLength([18,10,4]).total,20+18*Math.PI);
  assert.equal(assess(deck.fullLesson[41],["19.1"]).correct,false);
  assert.equal(assess(deck.fullLesson[41],["19.10"]).correct,true);
});
