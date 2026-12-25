import test from "node:test";
import assert from "node:assert/strict";
import {digitalStorage9Deck as deck} from "../src/lib/public-s9-digital-storage-deck";
import {checkLesson} from "./public-lesson-checks";
import {byteScale9,fileBudget9,transfer9} from "../src/lib/public-s9-digital-storage-tools";

test("Use decimal storage prefixes and distinguish whole-file limits from transfer deadlines",()=>{
  checkLesson(deck,[
    "1 TB",8,4,
    42000,6300,84,15.2,720000,0.035,[2.65,12],10,
    [16,40],10.2,68,[15,7],
    70,12,22,
    380,25,45
  ],[1,4,12,16,19],[1,2,3,4,6,7,9,11,12,13,14,15,16,17,18,19,20,21],3);
});

test("The last complete file fits and the first complete second meets the deadline",()=>{
  const sizes=[1,1e3,1e6,1e9,1e12];
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){
    const r=byteScale9([5.75,2,i+1,j+1]);
    assert.ok(Math.abs(Number(r.value)*sizes[j]/(575*sizes[i])-1)<1e-12);
  }
  for(const p of [0,1,12,93,100])for(const n of [.1,2.7,14,125.8,1500]){
    const r=fileBudget9([1300,p,n,10]),unit=Math.round(10*n);
    assert.equal(r.free,13*(100-p));
    assert.equal(Math.round(r.remaining*10),r.free*10-r.fit*unit);
    assert.ok(r.remaining>=0&&r.remaining<n);
  }
  for(const bits of [0,1])for(let speed=1;speed<=200;speed++){
    const r=transfer9([177,speed,bits,22]);
    const total=bits?177*8:177;
    assert.ok(r.whole*speed>=total&&(r.whole-1)*speed<total);
    assert.equal(r.done,Math.min(177,22*speed/(bits?8:1)));
  }
});
