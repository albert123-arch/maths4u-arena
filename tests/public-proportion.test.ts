import test from "node:test";
import assert from "node:assert/strict";
import {proportionDeck as deck} from "../src/lib/public-proportion-deck";
import {checkLesson} from "./public-lesson-checks";
import {fixedWork,packs,recipe,sampleRates} from "../src/lib/public-proportion-tools";

test("21.5 links direct proportion, unit cost, conversion lines and fixed work",()=>{
  checkLesson(deck,[
    [3,42],[7,21],[4.5,33],
    [3.5,52.5],[0,40],[3.5,3.5],[6,4],
    [10.5,12],[4.25,68],[495,16],[9,920],[4,6],
    [145,140],[1160,1680],[45,630],[75,71],[22,36],[3,4],
    [27,67.5],[8,24],[36,37.5],[165,3.75],[850,0.65],
    [450,300],[175,60],[36,132],[1.2,20],[10,150],
    [0,20],[2.5,55],[14,25],[30,12],[22.5,65],[42,60],
    [37,62],[4,10],
    [48,4],[72,12],[8,10],[10,5],[7.5,450],
    [10,7.5],[15,9],[30,50],[18,50],
    [84,12],[4,8],[72,36],[48,12],
    [77,75],[65,12],[144,15]
  ],[1,4,8,13,19,24,29,35,37,42,46,50],[1,3,4,5,7,10,12,13,14,16,19,21,24,25,28,29,30,34,35,36,37,40,41,42,44,46,49,50,51,52],8);
});

test("fixed charges, price ties and whole packs are distinguishable",()=>{
  for(let n=1;n<=60;n++){
    const comparison=sampleRates([2.75,0,n,61-n]);
    assert.equal(comparison.unit1,comparison.unit2);
    assert.equal(comparison.y(0),0);
    assert.equal(packs([n,3*n,5,15]).best,"Equal value");
    assert.equal(packs([n,3*n+1,5,15]).best,"B costs less per item");
    assert.ok(sampleRates([2.75,1,n,61-n]).unit1!==sampleRates([2.75,1,n,61-n]).unit2);
  }
  assert.equal(Math.ceil(7/4)*580,1160);
  assert.equal(Math.ceil(7/6)*840,1680);
});
test("ingredient ratios and worker-hours remain fixed for every target",()=>{
  for(let n=1;n<=60;n++){
    const {amounts}=recipe([6,n,180,120]);
    assert.deepEqual(amounts,[30*n,20*n]);
    const job=fixedWork([6,8,n]);
    assert.ok(Math.abs(job.other*n-48)<1e-10);
  }
  assert.equal(Math.ceil(fixedWork([9,16,10]).other),15);
});
