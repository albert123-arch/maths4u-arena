import test from "node:test";
import assert from "node:assert/strict";
import {percentagesDeck as deck} from "../src/lib/public-percentages-deck";
import {checkLesson} from "./public-lesson-checks";
import {amountAt,balances,changeRate,recurring,successive} from "../src/lib/public-percentages-tools";
import {assess} from "../src/lib/public-number-tools";

test("5.3 percentage answers, routes, all starting states and notation",()=>{
  checkLesson(deck,[
    "28%|0.28|~7/25~",38,67.5,4.8,0.005,"3/8",137.5,"12/5","0.0006",[58,60,62],
    "47","4/9","3/11","2/33","1/6","100/3",58.9,
    62.5,37.5,57.5,46,120,83.3,90,30,76,
    15,91,80,30,69,"480 × 0.065|480 × 6.5 ÷ 100","6.45",180,21,
    17.5,17.5,24,75,80.6,7.53,"41.67",
    25,20,12.5,-16,0,150,100,"The calculation would divide by zero",20,13.1,
    0.68,1.045,387,"62.40",280,180,[288,48],26.5,"440 dollars",[45,795],
    [15,25],2,25,"Rate A",[-9,-20],78,76.32,"Up 6 percentage points|Up 50% relative to the start",
    144,162,32.5,"71.40",23.2,25,20,"Final price",-8,15,
    60,350,36,144,340,"184 ÷ 1.15|184 ÷ 115 × 100",200,150,36,70,
    54,196,720,108,6,5,900,1200,"44.10","The interest added each year",
    882,42,"1349.84","95.51","1723.03","4.68",2,"2926.43","1.20",
    140,"1.00","5% annual compound interest",[360,374.59],
    17.5,92,"98.40"
  ],[1,11,18,27,36,43,53,63,71,81,91,101,110,114],[1,7,12,15,18,28,32,36,42,48,55,59,63,69,71,76,81,86,91,95,101,105,113,114,115,116],10);
  assert.equal(assess(deck.fullLesson[55],["62.4"]).correct,false);
  assert.equal(assess(deck.fullLesson[55],["62.40"]).correct,true);
  assert.equal(assess(deck.fullLesson[14],["0.166666667"]).correct,false);
});

test("shifting the complete recurring block preserves leading zeroes",()=>{
  assert.equal(recurring([0,6,-1]).exact,"2/33");
  assert.equal(recurring([2,7,-1]).exact,"3/11");
  assert.equal(recurring([-1,6,1]).exact,"1/6");
  assert.equal(recurring([-1,8,5]).exact,"53/90");
  assert.equal(recurring([-1,9,-1]).exact,"1");
  assert.equal(recurring([0,0,0]).exact,"0");
  for(let a=-1;a<=9;a++)for(let b=0;b<=9;b++)for(let c=-1;c<=9;c++){
    const r=recurring([a,b,c]);
    const sample=Number("0."+r.prefix+r.block.repeat(15));
    assert.ok(Math.abs(r.n/r.d-sample)<1e-13);
  }
});

test("relative differences, successive and reverse changes",()=>{
  assert.deepEqual(changeRate(60,75),{delta:15,percentage:25,factor:1.25});
  assert.equal(changeRate(75,60).percentage,-20);
  assert.equal(successive([150,20,-20]).end,144);
  for(let r=-90;r<=90;r+=.5){
    const end=amountAt(160,r);
    assert.ok(Math.abs(end/(1+r/100)-160)<1e-8);
    assert.ok(Math.abs(successive([160,r,-r]).combined+r*r/100)<1e-8);
  }
});

test("annual compounding retains the entire balance until the final rounding",()=>{
  assert.deepEqual(balances([800,5,2]),[
    {year:0,simple:800,compound:800},{year:1,simple:840,compound:840},{year:2,simple:880,compound:882}
  ]);
  assert.equal(balances([1600,2.5,3]).at(-1)!.compound,1723.03);
  assert.equal(balances([2500,3.2,5]).at(-1)!.compound,2926.43);
  assert.equal(balances([3000,4,3]).at(-1)!.compound,3374.59);
  for(const r of [0,.1,1.5,4,20]){
    const [zero,first,...rest]=balances([10000,r,12]);
    assert.equal(zero.simple,10000);
    assert.equal(first.simple,first.compound);
    assert.ok(rest.every(y=>y.compound>=y.simple));
  }
});
