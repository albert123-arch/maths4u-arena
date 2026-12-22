import test from "node:test";
import assert from "node:assert/strict";
import {trigReviewDeck as deck} from "../src/lib/public-trigonometry-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("15.R preserves the 25 summary, 23 application, ten challenge and three exit positions",()=>{
  checkLesson(deck,[
    160,26.6,28.2,"302",
    [22.5,0.45],43.6,18.9,-0.5,210,
    196,"21.37","-11/21",63,
    24.2,28.1,37,"5/13","12/5","12/13",73.7,29,
    [120,240],21.2,67.4,104,
    "8/17",61.9,56.3,15,20,
    "R","25.71","39.77",22.8,"54.22",
    25.5,97.9,"21.93",24.2,
    69.5,290.5,"One",3,
    80,"9.13","23.64",40.3,"110",
    28.8,"31.38",[48.6,131.4],99.4,"18.55",40.3,
    "4.47","At A","063",90,
    650,8,[36.9,143.1]
  ],[1,5,10,14,22,26,31,36,40,44,49,55,59],[1,4,5,9,10,11,14,18,22,24,26,30,31,33,36,39,40,42,44,48,51,54,55,57,59,60,61],20);
});
import {assess} from "../src/lib/public-number-tools";
import {joined} from "../src/lib/public-bearings-tools";

test("one beacon, two independent right triangles and a coordinate check on the two boats",()=>{
  const value=(n:number)=>deck.fullLesson[n-1].answer;
  const r=Math.PI/180;
  const left=18/Math.tan(35*r),right=18/Math.tan(52*r);
  assert.equal(left.toFixed(2),value(32));
  assert.equal((left+right).toFixed(2),value(33));
  assert.equal(Math.hypot(right,18).toFixed(1),value(34));
  assert.equal((Math.hypot(left,18)+Math.hypot(right,18)).toFixed(2),value(35));
  const {a,b,join,angle}=joined([330,8,50,6]);
  assert.equal(String(angle),value(44));
  assert.equal(join!.length.toFixed(2),value(45));
  assert.equal((Math.abs(a.x*b.y-a.y*b.x)/2).toFixed(2),value(46));
  assert.equal((150-join!.angle).toFixed(1),value(47));
  assert.equal(join!.bearing,value(48)+"°");
});

test("review keeps three-figure directions and distinguishes ordered and unordered responses",()=>{
  const check=(n:number,...answer:string[])=>assess(deck.fullLesson[n-1],answer).correct;
  assert.ok(check(57,"063°")&&!check(57,"63"));
  assert.ok(check(61,"143.1","36.9")&&!check(61,"36.9","36.9"));
  assert.ok(check(51,"48.6","131.4")&&!check(51,"131.4","48.6"));
  assert.ok(check(12,"-11/21")&&!check(12,"-66/126"));
});
