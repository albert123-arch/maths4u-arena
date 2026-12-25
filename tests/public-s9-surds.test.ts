import test from "node:test";
import assert from "node:assert/strict";
import {estimate9Deck as deck} from "../src/lib/public-s9-surds-deck";
import {checkLesson} from "./public-lesson-checks";
import {rootBands9} from "../src/lib/public-s9-surds-tools";

test("Stage 9 bounds surds and transfers positive limits to areas",()=>{
  checkLesson(deck,[
    "√52","∛125",[8,9],"No, the factor √2 is still irrational",64,11,"Compare 38 with 6.5²",
    7,33,9,6,[8.1,8.2],4.6,"12.5² is 156.25",
    [7,8],7,130,11,[12.3,12.4],[49.2,49.6],
    [14,15],[256,289],[6.3,6.4],[39.69,40.96],[238.14,245.76],"False, each edge exceeds 3 cm",
    "∛90",11,8
  ],[1,8,15,21,27],[1,3,4,5,6,7,8,9,10,11,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29],3);
});

test("square and cube midpoint tests agree with direct rounding across the activity",()=>{
  for(let n=1;n<=2000;n++)for(const p of [2,3])for(const d of [0,1,2]){
    const t=rootBands9([n,p,d]),scale=10**d;
    assert.equal(t.nearer,Math.round(n**(1/p)*scale)/scale);
    if(t.perfect)assert.equal(t.low**p,n);
    else assert.ok(t.low**p<n&&n<t.high**p);
  }
  assert.equal(rootBands9([156,2,0]).nearer,12);
});
