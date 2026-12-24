import test from "node:test";
import assert from "node:assert/strict";
import {equivalentDivisionsDeck as deck} from "../src/lib/public-s8-dividing-by-decimals-deck";
import {checkLesson} from "./public-lesson-checks";
import {priceTest,quotientRoute} from "../src/lib/public-s8-dividing-by-decimals-tools";

test("Stage 8 equivalent divisions and rate checks",()=>{
  checkLesson(deck,[
    [84,7],[180,30],[32.4,4.05],[6.3,0.7],[12,12],[9,-9],[-126,9],[0.48,0.08],"36 ÷ 4|360 ÷ 40|1.8 ÷ 0.2",10,
    [10,9.1],[5,4.1],[8,6.3],"30/7,4.2",[5.7,8.55],"20",7,
    "9.50 ÷ 2.5",[6.3,25.2],0.32,[4.2,2.1],"Supplier B",[4.35,8.7],"6.20 credits per metre",[4.25,1.7],1.8,[4.3,10.75],6.8,[4.6,28.98],
    20.1,[4.02,0],0.0525,[3,6.25],[96,1],[0.0625,6.0625],"0.2",[7,17],[0.0675,6],"5.4 × 0.06 = 3.24",[3.3,11.4],
    [14,1.4],[0.8,8],[13,1.3],[4,80],"129.6 ÷ 18",[-15,15],[3.22,6.44],[0.6,1.2],[4.4,44],
    "8.29","3.1","8.01","3.69,3.7","2.00,2.004",[3.7,0.03],
    [12.6,4.2],[7.2,3.6],"4.08"
  ],[1,11,18,30,41,50,56],[1,2,4,6,7,9,10,11,12,14,15,16,17,18,19,21,23,24,26,27,29,30,31,33,34,35,37,38,40,41,43,45,46,48,49,50,52,53,55,56,57,58],6);
});

test("preserve signs, scaling, remainders and non-integral cent prices",()=>{
  for(const n of [-137,0,68,245])for(const p of [0,1,2,3,4])for(const d of [1,9,13,51,99])for(const sign of [0,1]){
    const r=quotientRoute([n,p,d,sign,3]);
    const [a,b=1]=r.exact.split("/").map(Number);
    assert.ok(Math.abs(+r.start / +r.divisor-a/b)<1e-9);
    assert.ok(Math.abs(+r.scaled / r.b-a/b)<1e-9);
    assert.ok(Math.abs(+r.answer-a/b)<=.000500001);
  }
  assert.equal(priceTest([1536,32,490]).diff,320);
  assert.equal(priceTest([1536,32,480]).diff,0);
  assert.equal(priceTest([999,17,588]).price,"5.88");
});
