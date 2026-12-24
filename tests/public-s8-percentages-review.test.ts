import test from "node:test";
import assert from "node:assert/strict";
import {percentReview8Deck as deck} from "../src/lib/public-s8-percentages-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {compareCharges,stagesOfChange} from "../src/lib/public-s8-percentage-increases-and-decreases-tools";
import {compareOffers} from "../src/lib/public-s8-using-a-multiplier-tools";

test("Stage 8 percentage comparisons, competing offers and predictions",()=>{
  checkLesson(deck,[
    [420,85],[300,20],[138,-28.75],[0.675,108],[8,25],[2688,2232],
    [0.65,182],[232,392],[21,5979],[15,20],"The increase is 12 orders, with no defined percentage",
    [120,63],[600,12],[20,605],[74,68],[120,102],"A wins by 9 credits",
    [1840,1840],[2080,2116],[20,16],[1564,-2.25],[1280,25],
    [18,18.75],[126,25],[1881,4.5]
  ],[1,7,12,18,23],[1,2,3,4,5,6,7,8,10,11,12,13,14,16,17,18,19,20,22,23,24,25],7);
});

test("The offer changes winner once, and the two forecasts agree only at first for positive months",()=>{
  for(let price=1;price<=240;price++){
    const {first,second}=compareCharges([price,-30,18,-15,0]);
    assert.equal(Math.sign(first-second),Math.sign(120-price));
  }
  assert.equal(compareOffers([480,25,500,20,1]).best,"tie");
  const {middle,end}=stagesOfChange([1600,15,15,0]);
  assert.equal(middle,1600+240);
  assert.equal(end,1600+480+36);
  assert.ok(Math.abs(end-2100)<Math.abs(1600+480-2100));
});
