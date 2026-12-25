import test from "node:test";
import assert from "node:assert/strict";
import {limits9Deck as deck} from "../src/lib/public-s9-upper-and-lower-limits-deck";
import {checkLesson} from "./public-lesson-checks";
import {fieldLimits9,gauge9,units9} from "../src/lib/public-s9-upper-and-lower-limits-tools";

test("Counts, continuous intervals and a minimum area using explicit rounding units",()=>{
  checkLesson(deck,[
    75,"75|80|84",[85,84],2250,2349,[63,67],
    865,26,6350,100,[1425,1475],5,[117,126],16,2,[210,214],615,788,
    125.5,"Below 126.5 cm with no greatest length",13.65,13.75,[8.25,8.75],"8.25|8.74",82.5,"83 m",[0.355,0.365],365,
    "42.55 ≤ x < 42.65","B|C|D|E",[42.595,42.605],
    365,370.5,1.195,1205,[0.0835,0.0845],"0.08449 mm",35.5,"36401|36499",9.825,"9.86 s",6.7,2.73,1068.75,10,
    389,[18.35,18.45],123.25
  ],[1,7,19,29,32,46],[1,2,3,5,6,7,10,11,14,16,18,19,20,23,25,27,28,29,30,31,32,35,36,39,42,44,45,46,47,48],4);
});

test("Both midpoint trials survive precision changes and independent length limits",()=>{
  for(const [i,u] of units9.entries()){
    for(const n of [1,426,9999]){
      const {lower,upper,record}=gauge9([n,i+1,4]);
      assert.ok(Math.abs(upper-lower-u)<1e-8);
      assert.ok(Math.abs(2*record-lower-upper)<1e-8);
      for(const j of [1,2,3,4,5,6,7]){
        const p=gauge9([n,i+1,j]);
        assert.equal(p.accepted,p.observed>=lower&&p.observed<upper);
      }
    }
  }
  for(let i=-50;i<=50;i++)for(let j=-50;j<=50;j++){
    const p=fieldLimits9([48,23,i,j]);
    assert.equal(p.valid,i<50&&j<50);
    if(p.valid)assert.ok(p.area>=1068.75&&p.area<48.5*23.5);
  }
  assert.equal(fieldLimits9([48,23,-50,-50]).area,1068.75);
});
