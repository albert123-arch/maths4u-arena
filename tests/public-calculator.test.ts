import test from "node:test";
import assert from "node:assert/strict";
import {calculatorDeck as deck} from "../src/lib/public-calculator-deck";
import {checkLesson} from "./public-lesson-checks";
import {calculatorLabs,compareRounding,compute,display,grouping,keyPower,report} from "../src/lib/public-calculator-tools";
import {assess} from "../src/lib/public-number-tools";

test("5.5 signed exponents, grouping and calculator accuracy on both routes",()=>{
  checkLesson(deck,[
    1480000,0.000507,"8.2 E−05|~8.2\\times10^{-5}~",[6.03,7],7.19,"Switch 2",100000,
    "4.6 EXP (−) 7",-6,10,"(−) Sign",[8.06,7],1000000,0.00012,
    "(8 EXP 6) ÷ (4 EXP 3)|~8\\times10^6\\div(4\\times10^3)~",[2,9],[3,4],10000,0,"(4 EXP 4 + 2 EXP 4) ÷ (3 EXP 2)",
    [4.8,-8],[1.6,6],"~2\\times10^7~",0.84,[3,-6],9,
    [2.67,3],"2.10","~1.00\\times10^6~","0.007",[4.5,-6],[6.45,-7],
    200000,198000,"Use Ans immediately|Use one expression",[1.21,-5],"(3 E+04 ÷ 4) × 8",100,
    15000,[5.76,9],3000,"Entering +4 instead of −4",[3.22,3],
    0.0000903,-5,[7.61,3]
  ],[1,8,15,21,27,33,39,44],[1,3,6,8,10,13,15,17,20,21,23,25,27,29,30,32,33,34,36,39,41,43,44,45,46],5);
  assert.equal(assess(deck.fullLesson[27],["2.1"]).correct,false);
  assert.equal(assess(deck.fullLesson[29],["0.00673"]).correct,false);
});

test("EXP sign and extra ten remain independent and grouping handles negative divisors' powers",()=>{
  for(let i=0;i<=9;i++)for(const sign of [0,1])for(const extra of [0,1]){
    const seed=[1.25,i,sign,extra];
    const power=keyPower(seed);
    const decimal=calculatorLabs.calcEntry.result(seed).split(" = ")[1].split(" ")[0];
    assert.equal(Number(decimal),Number("1.25e"+(extra+(sign?-i:i))));
    assert.equal(display(1.25,power,0),calculatorLabs.calcEntry.result(seed).split(" = ")[0]);
  }
  assert.equal(display(5.07,-4,0),"5.07 E−04");
  assert.equal(display(5.07,-4,1),"5.07 × 10⁻⁴");
  for(let m=-9;m<=9;m++)for(let n=-9;n<=9;n++){
    assert.equal(grouping([8,m,4,n,0]).exponent,m-n);
    assert.equal(grouping([8,m,4,n,1]).exponent,m+n);
  }
});

test("carry, required zeros and reuse of the unrounded result",()=>{
  assert.equal(report(compute([1.47,3,6.8,2,0])),"1.00 × 10⁶");
  assert.equal(report(compute([5.25,-6,2.5,2,1])),"2.10 × 10⁻⁸");
  assert.equal(compute([3.58,-4,1.27,-2,0],2).coefficient,"4.5");
  const r=compareRounding([1,3,6,5]);
  assert.equal(report(r.once),"2.00 × 10⁵");
  assert.equal(report(r.twice),"1.98 × 10⁵");
  const exact=compareRounding([3,4,8,4]);
  assert.deepEqual(exact.once,exact.twice);
  for(let a=1;a<=99;a++)for(let b=1;b<=99;b++){
    const {once}=compareRounding([a,b,b,-5]);
    assert.equal(Number(once.coefficient+"e"+once.exponent),Number(a+"e-5"));
  }
});
