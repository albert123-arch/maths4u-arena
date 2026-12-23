import test from "node:test";
import assert from "node:assert/strict";
import {decimalDivisionDeck as deck} from "../src/lib/public-s7-decimal-division-deck";
import {checkLesson} from "./public-lesson-checks";
import {divideColumns,trialProduct,rollDivision} from "../src/lib/public-s7-decimal-division-tools";

test("Stage 7 · short division, remainder exchange and inverse checks",()=>{
  checkLesson(deck,[
    [32,3.2],[62,0.62],2.3,4.24,0.321,[105,1.05],
    2.4,1.42,3.15,3.42,0.58,1.72,
    2.06,0.06,0.014,10.06,1.875,1.175,
    4.02,"0.07",0.675,"Use 0 tenths and 8 hundredths",3.11,0.603,
    "1.23 × 8 = 9.84",[2.25,4.5],[7,6],1.56,"Divide it by 10",
    18.8,5,2,7,"3.84 ÷ 6",8,
    5.76,7,"No, the check is 0.01 m short",0.18,0.575,
    "2.5","2.0","2.5","3.0",
    "4.08","5.2",
    1.03,4,"1.9"
  ],[1,7,13,19,25,30,36,41,45,47],[1,2,6,7,10,12,13,15,17,20,22,24,25,27,29,30,33,35,36,38,40,41,43,44,45,46,47,48,49],4);
});

test("Every column preserves the remainder, even when the quotient continues",()=>{
  for(const d of [1,6,10,302,9999])for(let p=0;p<=3;p++)for(let n=1;n<=24;n++){
    const {rows,whole,quotient,left}=divideColumns([d,p,n]);
    let remainder=0;
    for(const r of rows){
      assert.equal(10*remainder+r.digit,r.answer*n+r.left);
      assert.ok(r.answer>=0&&r.answer<=9&&r.left<n&&r.left>=0);
      remainder=r.left;
    }
    const places=rows.length-whole;
    assert.equal(left,remainder);
    assert.equal(quotient.endsWith("…"),!!left);
    assert.ok(rows.length<=9&&places>=p);
    assert.equal(Number(quotient.replace(/[.…]/g,""))*n+left,d*10**(places-p));
  }
  assert.equal(trialProduct([168,2,7,24,1]).match,false);
  assert.equal(trialProduct([168,2,7,240,3]).match,true);
});
test("Every ordered outcome of five die throws rounds exactly once",()=>{
  for(let i=0;i<6**5;i++){
    const v=Array.from({length:5},(_,j)=>Math.floor(i/6**j)%6+1);
    const {rounded}=rollDivision(v);
    const total=Number(v.slice(0,4).join(""));
    const error=Number(rounded.replace(".",""))*10*v[4]-total;
    assert.ok(error<=5*v[4]&&error> -5*v[4]);
  }
});
