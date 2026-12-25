import test from "node:test";
import assert from "node:assert/strict";
import {standardForm9Deck as deck} from "../src/lib/public-s9-standard-form-deck";
import {checkLesson} from "./public-lesson-checks";
import {doubleGrid9,tripFactor9} from "../src/lib/public-s9-standard-form-tools";

test("A rotating wheel and a 64-square board in standard form",()=>{
  checkLesson(deck,[
    62800,"1|7.09|9.99",80500,7,70000,
    [5.2,4],5,[7.3,7],[5.82,8],[3.04,6],[9,10],"~65\\times10^4~|~6.5\\times10^5~|~0.65\\times10^6~","~1.01\\times10^6~",
    [6.7,8],[2.9,7],"~1.0\\times10^7~",5000000000,
    [8.4,8],[3.3,8],[3,5],[2.8,6],[5.4,7],[3,5],[7.5,5],
    [3.6,5],[8,3],[4,6],[4,4],5000,
    128,30,4095,[1.07,9],[1.84,19],
    [7.05,7],[3.6,8],[5.5,8]
  ],[1,6,14,18,25,30,35],[1,2,3,5,6,7,9,11,13,14,16,17,18,19,20,22,24,25,26,28,29,30,32,33,34,35,36,37],8);
});

test("The board counts beyond safe integer precision and rates divide in the right direction",()=>{
  for(let i=1;i<=64;i++)for(const first of [1,5,10]){
    const v=doubleGrid9([i,first]);
    assert.equal(v.current,String(BigInt(first)*BigInt(2)**BigInt(i-1)));
    assert.equal(v.sum,String(BigInt(first)*(BigInt(2)**BigInt(i)-BigInt(1))));
  }
  assert.equal(doubleGrid9([64,1]).sum,"18446744073709551615");
  assert.equal(doubleGrid9([64,1]).current,"9223372036854775808");
  assert.equal(tripFactor9([9.6,4,2.4]).quotient.text,"4 × 10⁴");
  assert.equal(tripFactor9([1.5,3,240]).product.text,"3.6 × 10⁵");
});
