import test from "node:test";
import assert from "node:assert/strict";
import {roundingDeck as deck} from "../src/lib/public-rounding-deck";
import {byFigures,byPlaces,decimalString,estimate,line,race,roundedQuotient} from "../src/lib/public-rounding-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkLesson} from "./public-lesson-checks";

test("1.7 exact written keys, timed selection, reader and formulae",()=>{
  assert.equal(deck.codes,"C1.9 / E1.9");
  checkLesson(deck,[
    6800,1260,7500,10000,13000,3749,[47000,50000],"815|819|824",
    "6.37","82.5","5.63","19.20","0.0037","28.0","7.400","-3.79","0.00","105.100",
    5,0.006,4,3,"0.0506|5.06|0.560",[5,4],4,4,
    "68000","4130","0.00076","86.6","0.021","3.20","0.100","10.0",
    "0.0009","100000","0.501","28.44",
    "0.07,0.068","36.74,37","3 d.p. and 3 s.f.","8.4","12.7,12.8",41,
    "3.378|3.252","0.999","5|6|7|8|9",0.049,
    30,200,50,2.5,4,20,"7.72",1200,"The estimate is greater","Increase, because the divisor is smaller",
    5,4,"4.06",9,"2.38","2.80","212","0.417","Count complete groups only",
    "0.00896","3.34","16.00","0.00500",14
  ],[1,9,19,27,39,49,59,70],[1,6,9,14,17,19,23,27,32,36,39,42,47,49,54,58,59,63,67,70,71,72],7);
  for(const q of deck.fullLesson.slice(26,38)){
    const [n,p,k]=q.seed;
    assert.equal(byFigures(n,p,k),q.answer);
  }
  for(const q of deck.fullLesson.slice(48,54))assert.equal(estimate(q.seed).answer,Number(q.answer));
});

test("1.7 numerical equality does not erase requested precision",()=>{
  for(const [i,wrong] of [[12,"19.2"],[14,"28"],[15,"7.4000"],[17,"0"],[32,"3.2"],[33,"0.1"],[71,"0.005"]] as const){
    const q=deck.fullLesson[i-1],r=assess(q,[wrong]);
    assert.equal(r.correct,false);
    assert.match(r.message,/written accuracy/);
    assert.ok(assess(q,[q.answer]).correct);
  }
  assert.ok(assess(deck.fullLesson[15],["−3.79"]).correct);
  assert.ok(!assess(deck.fullLesson[69],["16/1"]).correct);
  assert.ok(!assess(deck.fullLesson[38],["0.070","0.068"]).correct);
  assert.ok(!assess(deck.fullLesson[38],["0.068","0.07"]).correct);
  assert.ok(assess(deck.fullLesson[47],["49/1000"]).correct);
});

test("1.7 midpoint decisions, significant carries and exact decimal output",()=>{
  assert.equal(decimalString(-34,5),"-0.00034");
  assert.equal(byPlaces(1005,3,2),"1.01");
  assert.equal(byPlaces(2675,3,2),"2.68");
  assert.equal(byPlaces(-3186,3,2),"-3.19");
  assert.equal(byFigures(99995,2,4),"1000");
  assert.equal(byFigures(99995,5,4),"1.000");
  assert.equal(byFigures(1005,5,3),"0.0101");
  assert.equal(byFigures(4,7,5),"0.00000040000");
  assert.deepEqual(race([8449,3,1]),{once:"8.4",middle:"8.45",twice:"8.5"});
  assert.equal(roundedQuotient(19,8,2),"2.38");
  for(let place=1;place<=5;place++){
    const step=10**place;
    for(const v of [0,step/2-1,step/2,step/2+1,step,999999]){
      const {left,mid,right,answer}=line([v,place]);
      assert.equal(right-left,step);
      assert.equal((right+left)/2,mid);
      assert.equal(answer,(v-left)<(right-v)?left:right);
    }
  }
  for(let n=1;n<20000;n+=13)for(let dp=0;dp<=4;dp++){
    const divisor=10**(4-dp);
    const expected=Math.trunc((n+divisor/2)/divisor)/10**dp;
    assert.equal(byPlaces(n,4,dp),expected.toFixed(dp));
  }
});
