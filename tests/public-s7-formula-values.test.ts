import test from "node:test";
import assert from "node:assert/strict";
import {formulaValuesDeck as deck} from "../src/lib/public-s7-formula-values-deck";
import {checkLesson} from "./public-lesson-checks";
import {singleRule,dollars,shopTotal} from "../src/lib/public-s7-formula-values-tools";

test("Stage 7 · subject, substitution, compatible units and inverse operations",()=>{
  checkLesson(deck,[
    [36,26],[24,40],[25,25],"C","u+v",[12,4],
    [21,35],[2,26],[-20,-13],[8,36],[13,-13],[3,-2],
    [19,27],[33,24],[6,12],[12,3],[-3,6],
    [17,66],[-6,6],[-28,-3],[6,13],[42,12],
    "Duration in minutes","s/60",[48,108],
    "T = n + g","6p",[365,3.65],"Add 2.40 and 0.75 in dollars","pr",[270,450],
    "P = rh","Every bunch earns 4 dollars",[42,45],"1.5","S is the amount saved in eight weeks",[12,7],[60,4],
    [115,180],[13,52],[9,16],[13,47],[23,11],[120,12],[8,6],
    "12","The balance after the refund is paid out","12 × 6 = 72 so the width cannot be 6 cm","Use C = pn",[19,16],"Multiply 3 by 5 and compare with 15",
    "a+b",[485,4.85],17
  ],[1,7,13,18,23,26,32,39,46,52],[1,3,4,5,7,9,12,13,15,17,18,20,22,23,24,25,26,27,28,30,32,34,36,38,39,42,44,45,46,48,50,52,53,54],7);
});

test("Single-operation rules keep signed values and exact fractional outputs",()=>{
  for(let a=-120;a<=240;a+=5)for(let b=1;b<=90;b++){
    const values=[a+b,a-b,a*b,a/b];
    for(let k=0;k<4;k++){
      const [num,den=1]=singleRule([a,b,k]).split("/").map(Number);
      assert.equal(num/den,values[k]);
    }
  }
  assert.equal(singleRule([-18,12,3]),"-3/2");
  assert.equal(singleRule([0,6,3]),"0");
});

test("Receipts add integer cents before displaying dollar values",()=>{
  assert.equal(dollars(4),"$0.04");
  assert.equal(dollars(150),"$1.50");
  assert.equal(dollars(24000),"$240.00");
  for(let a=0;a<=12;a++)for(let b=0;b<=12;b++){
    const {total}=shopTotal([83,257,a,b]);
    assert.equal(dollars(total),"$"+(0.83*a+2.57*b).toFixed(2));
  }
});
