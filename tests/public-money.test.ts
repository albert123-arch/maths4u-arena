import test from "node:test";
import assert from "node:assert/strict";
import {moneyDeck as deck} from "../src/lib/public-money-deck";
import {checkLesson} from "./public-lesson-checks";

import {convert,counter,packs,receipt,transfer} from "../src/lib/public-money-tools";
test("Cash, sealed packs and exchange settlements",()=>{
  checkLesson(deck,[
    20.25,4.27,"8 × 3.40 + 1.60|(8 × 340 + 160) ÷ 100",10,
    [45,40],[3,10],"Two 8-packs",8.4,
    108.8,123.75,1.35,161.59,66.69,
    [48.8,46.8],80,"81 A|150 A",9.75,"96 × 1.25 − 3",
    1.8031,22.99,[15.75,23],
    2.75,142.5,"S pays 1 B more"
  ],[1,5,9,14,19,22],[1,2,4,5,7,8,9,10,12,13,14,15,16,18,19,20,21,22,23,24],5);
  assert.equal(receipt([11,285,400,35]).change,-35);
  assert.equal(receipt([10,285,400,35]).change,250);
  assert.equal(counter([79,122,127,400]).winner,"S pays more");
  assert.equal(counter([80,122,127,400]).winner,"Equal");
  assert.equal(counter([81,122,127,400]).winner,"T pays more");
});
test("Whole-pack costs are minimal for a single pack size",()=>{
  for(let n=1;n<=100;n++)for(let size=1;size<=24;size++){
    const v=packs([n,size,137]);
    assert.ok(v.left>=0&&v.left<size);
    assert.equal(v.count*size,n+v.left);
    assert.equal(v.cost,137*v.count);
  }
});
test("Intermediate cash differs from carrying full precision",()=>{
  assert.deepEqual(transfer([1275,1235,1460]),{middle:1575,direct:2299,twice:2300});
  assert.equal(convert([1,500,0]).answer,1);
  assert.equal(convert([1,2000,1]).answer,1);
  for(const a of [1,17,1275,8267,99999])for(const r of [100,1235,1300,2999,3000])for(const t of [100,1460,3000]){
    const exact=(n:number,d:number)=>Number((BigInt(2)*BigInt(n)+BigInt(d))/(BigInt(2)*BigInt(d)));
    assert.equal(convert([a,r,1]).answer,exact(a*1000,r));
    const p=transfer([a,r,t]);
    assert.equal(p.direct,exact(a*r*t,1e6));
    assert.equal(p.twice,exact(exact(a*r,1000)*t,1000));
  }
});
