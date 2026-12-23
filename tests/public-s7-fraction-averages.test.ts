import test from "node:test";
import assert from "node:assert/strict";
import {fractionAveragesDeck as deck} from "../src/lib/public-s7-fraction-averages-deck";
import {checkLesson} from "./public-lesson-checks";
import {fiveReadings,fractionAveragesLabs,spreadRows} from "../src/lib/public-s7-fraction-averages-tools";

test("Design fraction sets with equal averages and different ranges",()=>{
  checkLesson(deck,[
    "1,1,1,1/2","15/2,3/2,2/3",
    [1,2],"4/3,7/12","1,5/6,5/6",
    "1,1/2,36",
    "5/3,5/6","3/4,5/4,1",[34,32]
  ],[1,3,6,7],[1,2,3,4,5,6,7,8,9],2);
});

test("Find every common mode and keep raw units for tied and distinct readings",()=>{
  assert.deepEqual(fiveReadings([15,9,12,15,9]),{ordered:[9,9,12,15,15],total:60,median:12,modes:[9,15],span:6});
  assert.deepEqual(fiveReadings([11,9,15,7,5]).modes,[]);
  assert.deepEqual(fiveReadings([9,9,9,9,9]).modes,[9]);
  assert.equal(fractionAveragesLabs.s7FiveReadings.result([8,10,10,12,20,1]),"Mean 1 · median 5/6 · mode 5/6 · range 1");
});

test("Both end frequencies can overtake the median time without shifting the mean",()=>{
  for(let c=11;c<=20;c++)for(let gap=1;gap<=10;gap++)for(let f=1;f<=40;f++){
    const rows=spreadRows([c,gap,f]);
    assert.equal(rows.reduce((s,r)=>s+r.count,0),100);
    assert.equal(rows.reduce((s,r)=>s+r.count*r.n,0),100*c);
    assert.equal(rows[2].n-rows[0].n,2*gap);
    assert.equal(rows[0].count>rows[1].count,f>=34);
    assert.equal(rows[2].count,rows[0].count);
  }
});
