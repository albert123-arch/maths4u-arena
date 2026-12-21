import test from "node:test";
import assert from "node:assert/strict";
import {chanceDeck as deck} from "../src/lib/public-chance-deck";
import {checkLesson} from "./public-lesson-checks";
import {chanceLabs,pooled,rate,simulate} from "../src/lib/public-chance-tools";

test("8.1 probability scale, recorded trials, pooling, prediction and exits",()=>{
  checkLesson(deck,[
    "0|0.04|3/5|1",[0,1],"C, A, B",0.82,
    "3/8",10,"Undefined, then 0","16,5/8",
    "2/5",16,"Equal group sizes|Equal hit rates",48,
    [48,2],"10,9/40",19.5,"The final share is 0.504|The model chance stays at 0.5",
    0.65,"11/20",39
  ],[1,5,9,13,17],[1,3,4,5,7,8,9,10,11,12,13,14,15,16,17,18,19],4);
});
test("Pooling adds raw totals and handles empty samples",()=>{
  assert.equal(rate(0,0),"No trials");
  assert.equal(rate(0,1),"0");
  assert.equal(rate(10,10),"1");
  assert.equal(pooled([8,2,12,28]).estimate,"2/5");
  assert.equal(pooled([0,0,12,28]).estimate,"3/10");
  assert.match(chanceLabs.chPool.result([0,0,0,0]),/Record a trial/);
  for(let n=1;n<=30;n++)for(let k=0;k<=n;k++){
    assert.equal(pooled([k,n-k,3*k,3*(n-k)]).estimate,rate(k,n));
    assert.equal(pooled([k,n-k,n-k,k]).estimate,"1/2");
  }
});
test("Reproducible experiments retain earlier draws when the sample grows",()=>{
  const sample=simulate([50,500,4]);
  assert.equal(sample.hits,252);
  assert.equal(sample.totals[9],4);
  assert.equal(sample.totals[99],46);
  assert.deepEqual(simulate([50,100,4]).totals,sample.totals.slice(0,100));
  assert.equal(simulate([25,40,1]).hits,10);
  assert.equal(simulate([25,40,2]).hits,8);
  assert.equal(simulate([60,80,17]).hits,50);
  assert.equal(simulate([65,30,8]).expected,19.5);
  assert.equal(simulate([0,500,1]).hits,0);
  assert.equal(simulate([100,500,99]).hits,500);
});
