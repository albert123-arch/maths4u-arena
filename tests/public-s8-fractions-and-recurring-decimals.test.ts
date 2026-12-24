import test from "node:test";
import assert from "node:assert/strict";
import {cycleDigitsDeck as deck} from "../src/lib/public-s8-fractions-and-recurring-decimals-deck";
import {checkLesson} from "./public-lesson-checks";
import {marks,recurringDigits,screenReading} from "../src/lib/public-s8-fractions-and-recurring-decimals-tools";

test("Stage 8 remainder cycles, notation, display precision and time",()=>{
  checkLesson(deck,[
    [6,7],[8,9],[15,15],[8,7],[25,24],[13,14],
    [5,8],[1,3],[1,4],[2,5],
    [7,24],[3,8],[3,20],3,
    0.8,0.35,0.625,2,3,2,[5,5],[7,1],[0,10],[7,9],[5,0],[3,6],[2,1],[6,1],[2,3],
    "Terminating",[7,16],"Recurring","Terminating",[5,1],"All have recurring decimals",[24,3],[3,425],"Recurring",[5,0.6],"9/24|7/35","3/12","Terminating",[40,3],[14,7],"125 divides a power of ten",
    [2,2],[1,2],[2,3],[1,6],"0.422222…",[0,4],[4,6],[3,5],[0.6666,0.6667],"The non-zero starting remainder returns",[3,6],[1,4],[4,5],[1,2],
    [6,6],[12,3],[6,0.67],[20,0.45],
    [2,7],[0.17,0.17],12,"0.161616…","The third step leaves remainder zero","8/11",
    "Terminating",[2,3],0.778
  ],[1,7,11,15,30,46,60,64,70],[1,4,6,7,9,11,14,15,17,19,21,23,28,30,31,33,36,41,45,46,47,49,51,54,56,60,62,64,65,67,68,70,71,72],8);
});

test("Every displayed place follows exact division with correct half-up rounding and leading zeroes",()=>{
  for(let d=2;d<=150;d++)for(const n of [1,7,38,99,180]){
    const {digits,period}=recurringDigits(n,d);
    const expected=(BigInt(n)*BigInt(10)**BigInt(12)/BigInt(d)%BigInt(10)**BigInt(12)).toString().padStart(12,"0");
    assert.equal(digits,expected);
    assert.equal(period===0,(BigInt(n)*BigInt(10)**BigInt(12))%BigInt(d)===BigInt(0));
    for(const places of [1,3,6,9]){
      const x=BigInt(n)*BigInt(10)**BigInt(places);
      const {text,exact}=screenReading([n,d,places,1]);
      assert.equal(BigInt(text.replace(".","")),(BigInt(2)*x+BigInt(d))/(BigInt(2)*BigInt(d)));
      assert.equal(exact,x%BigInt(d)===BigInt(0));
    }
  }
  assert.equal(marks([1,6,1,2]).valid,true);
  assert.equal(marks([5,9,2,3]).valid,true);
  assert.equal(marks([5,9,1,2]).valid,false);
  assert.equal(marks([1,1,1,1]).valid,false);
});
