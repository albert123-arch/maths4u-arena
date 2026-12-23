import test from "node:test";
import assert from "node:assert/strict";
import {decimalProductsDeck as deck} from "../src/lib/public-s7-decimal-products-deck";
import {checkLesson} from "./public-lesson-checks";
import {multiplicationGrid,productPair,packCost} from "../src/lib/public-s7-decimal-products-tools";

test("Stage 7 · estimate and multiply decimals by whole numbers",()=>{
  checkLesson(deck,[
    [144,14.4],[406,4.06],28.8,0.72,7,[1308,1.308],
    8.16,78.3,0.042,1,24.36,0.8,
    32.4,5.04,24.84,12.16,97.6,1.08,
    45.44,[252,25.2],9,0.756,"1394 counts hundredths, giving 13.94",[100,99.6],
    "120","2 and 0.37 with 10 and 4","1.05","0.2 × 5",
    [76,22.8,98.8],[52,2.08,54.08],30.66,
    "3 × 29 = 87",15.3,104.4,[64,63.36],[31,193.75],
    0.42,85.68,47.6
  ],[1,7,13,19,25,29,32,37],[1,2,4,6,7,9,11,12,13,15,17,18,19,20,23,24,25,26,28,29,30,31,32,34,35,36,37,38,39],4);
});

test("Partial products and whole-number scaling agree for every multiplier",()=>{
  for(const d of [1,10,208,350,9999])for(let p=1;p<=3;p++)for(let n=1;n<=99;n++){
    const v=[d,p,n],g=multiplicationGrid(v),pair=productPair(v);
    assert.equal(g.total,d*n);
    assert.equal(+pair.actual.replace(".",""),g.total);
    assert.equal(g.across[0]%10**p,0);
    assert.equal(g.down[0],Math.floor(n/10)*10);
    assert.equal(g.cells[3],d%10**p*(n%10));
    assert.equal(g.cells[0]+g.cells[2],g.across[0]*n);
  }
});
test("Spares apply once to the order",()=>{
  for(let t=1;t<=12;t++)for(let n=1;n<=12;n++)for(let extra=0;extra<=8;extra++){
    const {bill,count,base,extra:added}=packCost([t,n,625,extra]);
    assert.equal(bill,base+added);
    assert.equal(count-t*n,extra);
    assert.equal(bill-625*t*n,625*extra);
  }
});
