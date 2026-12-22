import test from "node:test";
import assert from "node:assert/strict";
import {buyingDeck as deck} from "../src/lib/public-buying-selling-deck";
import {checkLesson} from "./public-lesson-checks";

test("Selling prices, inverse percentages and discounts follow the full and timed routes",()=>{
  checkLesson(deck,[
    [25,20],9,[8,10],130,"30 ÷ 120 × 100|(150 ÷ 120 − 1) × 100",18.75,
    22.5,175,14,[20,8],25,20,17.5,"The gain is $40|The gain is 25% of cost|The gain is 20% of the sale",
    351,180,422,126,
    300,336,610,"64.80",
    348,444,"10.50",14,20,278,
    [150,240,120],"5.88",122,
    [18,72],111,6.38,189,119,"12.60","31.13","22.55",
    "2.28","147.20","163.20",34,"The customer pays 72%|Reversing the cuts gives the same bill",20,300,
    17.5,21,"153.90"
  ],[1,7,15,19,23,29,32,40,47],[1,3,5,8,11,14,15,16,18,19,22,23,25,27,29,30,31,32,34,38,40,42,44,46,47,48,49],6);
});

import {batch,buyingLabs,rateLabel,till} from "../src/lib/public-buying-selling-tools";

test("Changing the reference leaves the cash gap and return on cost unchanged",()=>{
  assert.equal(rateLabel(20,80),"25%");
  assert.equal(rateLabel(20,100),"20%");
  for(const mode of [0,1])assert.equal(buyingLabs.bsTrade.result([80,100,mode]),"Profit $20.00 · 25% on cost");
  assert.equal(buyingLabs.bsTrade.result([100,80,0]),"Loss $20.00 · 20% on cost");
  const sales=[150,240,120,180,180,180,0];
  assert.deepEqual(batch(sales),{cost:510,sale:540,changes:[30,-60,60]});
  assert.equal(buyingLabs.bsBatch.result(sales),"Profit $30.00 · 5.8824% on cost");
  assert.equal(buyingLabs.bsBatch.result([120,240,110,144,204,122,0]),"Break even");
});

test("Checkout rounds the final charge once and conserves the price in cents",()=>{
  assert.deepEqual(till([37.5,17,0]),{cents:3750,intermediate:3112.5,final:3113,saved:637,off:17});
  for(const n of [1,5,19,3750,7298,500000])for(const x of [0,1,80,333,500,999,1000])for(const y of [0,1,99,100,500,933,1000]){
    const {final,saved,off}=till([n/100,x/10,y/10]);
    const exact=BigInt(n)*BigInt(1000-x)*BigInt(1000-y);
    assert.equal(final,Number((exact+BigInt(500000))/BigInt(1000000)));
    assert.equal(saved+final,n);
    assert.equal(final,till([n/100,y/10,x/10]).final);
    assert.equal(off,(1000*(x+y)-x*y)/10000);
  }
});
