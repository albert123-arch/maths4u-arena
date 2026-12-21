import test from "node:test";
import assert from "node:assert/strict";
import {standardDeck as deck} from "../src/lib/public-standard-deck";
import {checkLesson} from "./public-lesson-checks";
import {combine,convertExponent,order,rounded,shiftPoint,sumAt} from "../src/lib/public-standard-tools";

test("5.4 both standard form routes and paired entries",()=>{
  checkLesson(deck,[
    [6.3,4],[8.05,5],3720000,"~4.2\\times10^5~",7,901000000,[1.25,9],
    [7.4,6],[3.6,6],[1,8],8.06,"~1.01\\times10^7~","~6.9\\times10^5~","~32.5\\times10^5~|~0.325\\times10^7~",
    [7.2,8],[4.2,8],[1,9],[4.8,6],[1.6,7],5,[2.1,8],
    [4,4],[3,4],[4.5,3],200,5,[2.5,5],[5,5],
    [6.9,5],[1.34,7],[6.5,7],[7.47,5],[6,6],4,[5,4],
    "~a\\times b~",0.05,[6.4,7],
    [5.6,-5],0.000704,[3.5,-1],6,"It is positive and less than one",[4.8,-5],[7.2,-5],
    [7.5,-7],[5.6,-6],[4,5],[5,-6],8,[3.6,-7],[6,3],
    "~9.9\\times10^{-6}~",[6.78,-5],[1.04,-3],[5,-5],[8.35,-4],0,
    [2.4,-4],[3.2,-3],[7.5,-5],[8.2,-4],[1.25,1],10000,
    [6.9,-7],"~1.0\\times10^6~",[1,-7],[2.33,-6],[7.5,-5],
    [7.02,7],[9.4,-6],[4,6]
  ],[1,8,15,22,29,36,39,46,53,59,65,70],[1,4,7,8,12,15,18,22,26,29,32,35,36,39,43,46,48,51,53,56,59,62,65,68,70,71,72],7);
  for(const q of deck.fullLesson.filter(c=>c.format==="ordered")){
    const [a,n]=q.answer.split(",").map(Number);
    assert.ok(a>=1&&a<10&&n!==0&&Number.isInteger(n));
  }
});

test("shift the digits exactly, change units and compare powers",()=>{
  for(let i=100;i<=999;i++)for(let n=-10;n<=10;n++){
    const raw=shiftPoint(i/100,n);
    assert.match(raw,/^\d+(\.\d+)?$/);
    assert.equal(Number(raw),Number(i+"e"+(n-2)));
  }
  assert.equal(shiftPoint(8.05,5),"805000");
  assert.equal(shiftPoint(7.04,-4),"0.000704");
  assert.equal(order([9.99,-8,1,-7]),-1);
  assert.equal(order([2.7,4,2.7,4]),0);
  for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){
    const n=convertExponent([1,-2,a,b]);
    assert.equal(convertExponent([1,n,b,a]),-2);
  }
  assert.equal(convertExponent([8.2,2,6,4]),-4);
});

test("normalise rational results after all four operations and round once",()=>{
  assert.equal(combine([1.8,7,6,2,1]).text,"3 × 10⁴");
  assert.equal(combine([8.4,-3,2.1,-8,1]).text,"4 × 10⁵");
  assert.equal(combine([8,-5,7,-2,0]).text,"5.6 × 10⁻⁶");
  assert.equal(combine([7,-4,3,2,1]).text,"2.33333 × 10⁻⁶");
  assert.equal(sumAt([6.03,8,5.97,8,1]).text,"6 × 10⁶");
  assert.equal(sumAt([9.8,-4,6,-5,0]).text,"1.04 × 10⁻³");
  assert.equal(sumAt([5,4,5,4,1]).text,"0");
  assert.equal(sumAt([1,0,9.99,4,1]).text,"−9.9899 × 10⁴");
  assert.equal(sumAt([1,10,1,-10,1]).approx,true);
  assert.equal(sumAt([1,10,1,-10,1]).exponent,10);
  assert.equal(rounded([9.94,5,2]).coefficient,"9.9");
  assert.deepEqual(rounded([9.95,5,2]),{coefficient:"1.0",exponent:6,approx:true,text:"1.0 × 10⁶"});
  assert.equal(rounded([9.61,-8,1]).exponent,-7);
});
