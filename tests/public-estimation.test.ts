import test from "node:test";
import assert from "node:assert/strict";
import {estimationDeck as deck} from "../src/lib/public-estimation-deck";
import {checkLesson} from "./public-lesson-checks";
import {budget,compare,relative,replace,squareCheck} from "../src/lib/public-estimation-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";

test("5.6 estimation, context and both original rounding and new estimation launches",()=>{
  checkLesson(deck,[
    240,400,300,"~0.5\\times20~",500,
    60,"~250\\times4~",3,"Overestimate",20,
    1200,900,20,50,"0.0943",
    [12,13],20,7,"~30^2=900>870~",
    18,5,"The forecast for 30",100,
    "The estimate fits but the actual cost is too high","1.90","2.40",14,13,
    20,"20.3",89
  ],[1,6,11,16,20,24,29],[1,3,5,6,8,10,11,13,15,16,18,20,21,23,24,25,27,28,29,30,31],7);
  for(const g of deck.groups){
    assert.deepEqual(publicLessonsFor("igcse-0580-"+g.reading).map(d=>d.section),["1.7","5.6"]);
  }
});

test("estimate inputs before operating and compare unrounded ratios",()=>{
  assert.equal(replace(0.05,1),0.05);
  assert.equal(replace(0.95,1),1);
  assert.equal(replace(999.99,1),1000);
  assert.equal(compare([54.4,51.3,1,1]).estimate.value,0);
  assert.equal(compare([54.4,51.3,1,2]).estimate.value,3);
  assert.equal(compare([197,5.2,200,5,3],true).direction,"Overestimate");
  assert.equal(compare([2,3,6,9,3],true).direction,"Exact match");
  assert.equal(compare([1,3,3,1]).actual.text,"≈ 0.333333");
  assert.equal(compare([0.01,0.01,2,1]).actual.text,"= 0.0001");
  assert.equal(compare([3,3.5,1,1]).direction,"Underestimate");
  for(let c=1;c<=99999;c+=31){
    const unit=10**(String(c).length-1);
    assert.equal(replace(c/100,1),Math.floor((2*c+unit)/(2*unit))*unit/100);
  }
});

test("square brackets, positive reference, exact cents and decision reversals",()=>{
  for(let n=1;n<=10000;n++){
    const {lower,upper}=squareCheck([n,10]);
    assert.ok(lower*lower<=n&&upper*upper>=n&&upper-lower<=1);
  }
  assert.equal(squareCheck([144,12]).side,"exact");
  assert.equal(relative([30,36]).percent.text,"= 20");
  assert.equal(relative([120,126]).percent.text,"= 5");
  assert.equal(relative([3,0]).percent.value,100);
  assert.equal(relative([3,2]).percent.text,"≈ 33.33");
  assert.deepEqual(budget([12,5.12,60]),{rounded:5,total:61.44,estimate:60,predicted:true,enough:false,balance:-1.44});
  assert.deepEqual(budget([15,5.74,88]),{rounded:6,total:86.1,estimate:90,predicted:false,enough:true,balance:1.9});
  assert.equal(budget([100,0.29,29]).balance,0);
});
