import test from "node:test";
import assert from "node:assert/strict";
import {borrowingDeck as deck} from "../src/lib/public-borrowing-investing-deck";
import {checkLesson} from "./public-lesson-checks";

test("17.2 follows interest, hire purchase, balance and exponential investigations in sequence",()=>{
  checkLesson(deck,[
    72,0.75,180,3,1200,25,
    "60.00","953.40","60.00","3356.00","24.00","2580.00","68.25","1036.00","171.00",
    4,5,6.25,10,15,1500,3750,"946.28",32,
    [60,60],160,264,48,480,48,528,800,30,7.5,1290,
    480,720,12.5,250,1140,150,90,
    20,8.2,50,48,413,10,912,
    42,"1687.30","2.70","185.45","1736.25","5.76","2812.16",2500,
    120,12.36,"9.03","765.77","251.10","3738.55","1.42",
    1.12,0.85,1264,"1252.82",1250,8,1575,307.2,48.8,
    48,"Equal time intervals give equal ratios",9,192,4,
    6150,"3390.91",4,12,633.3,6,"It approaches zero while staying positive",
    5,144,5903,"12446.78",25,
    36,48,[440,441]
  ],[1,7,16,25,36,43,50,58,65,74,79,86,91],[1,3,5,9,13,17,23,30,34,38,40,44,48,50,54,57,59,61,65,68,77,83,89,91,92,93],7);
});
import {simpleCents,curveCents,instalments,growth} from "../src/lib/public-borrowing-investing-tools";
import {balances} from "../src/lib/public-percentages-tools";
test("integer cents for fractional terms and one final rounding for decay",()=>{
  for(const p of [1,215,875,10000,100000])for(const r of [1,25,425,575,1210,2999]){
    for(let m=0;m<=120;m++){
      const raw=BigInt(p)*BigInt(r)*BigInt(m);
      assert.equal(simpleCents([p,r/100,m]),Number((raw+BigInt(600))/BigInt(1200)));
    }
  }
  assert.equal(curveCents([2400,-15,4]),125282);
  assert.equal(curveCents([25000,-16,4]),1244678);
  assert.equal(curveCents([100,0,12]),10000);
});

test("cash comparison and interest models agree with the original questions",()=>{
  for(const c of deck.fullLesson){
    if(c.model==="pcGrowth")assert.equal(curveCents(c.seed),Math.round(balances(c.seed).at(-1)!.compound*100));
    if(c.model==="fiHire"){
      const [cash,deposit,n,price,fee]=c.seed;
      assert.equal(instalments(c.seed).extra,100*(deposit+fee-cash)+n*price);
    }
  }
  assert.equal(instalments([900,150,15,4800,30]).extra,0);
  assert.equal(instalments([413,50,12,2900,5]).extra,-1000);
});

test("doubling intervals, threshold and preceding steps",()=>{
  for(const step of [1,2,3,4,6])for(let n=step;n<=12;n++){
    const model=growth([12,step,n],true);
    assert.ok(Math.abs(model.value-2*model.at(n-step))<1e-7);
  }
  for(const [p,r,n,target] of [[1200,-12,6,600],[2000,6,4,2500],[1500,10,5,2300]]){
    const {value,previous}=growth([p,r,n]);
    assert.ok((value-target)*r>0&&(previous-target)*r<0);
  }
});
