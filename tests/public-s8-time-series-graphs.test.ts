import test from "node:test";
import assert from "node:assert/strict";
import {timeSeries8Deck as deck} from "../src/lib/public-s8-time-series-graphs-deck";
import {checkLesson} from "./public-lesson-checks";
import {traceSeries8,seriesSegment8,seriesCompare8,quarterSeries8} from "../src/lib/public-s8-time-series-graphs-tools";

test("Stage 8 reads irregular timelines and tests paired and seasonal forecasts",()=>{
  checkLesson(deck,[
    "Time of day",3,16,"12:00 to 14:00",18,
    10,13.5,16.5,15,3,"18 cm at 12:00",
    3,2,"Hours 0 to 1",20,"No",2,2,"Hours 1 and 4",
    60,11,"Thursday",34,3,6,62,[-4,4],"No",5,
    "Runner B",30,3,1,
    3,3,22,4,"The pattern may change",
    24,47,45
  ],[1,6,12,20,30,34,39],[1,2,4,5,6,7,9,11,12,14,16,18,19,20,21,22,24,26,28,29,30,32,33,34,36,37,38,39,40,41],3);
});

test("the marker uses elapsed time and observed endpoints, and both series share a period",()=>{
  for(const [s,d] of traceSeries8.entries())for(let i=0;i<d.x.length-1;i++){
    const p=seriesSegment8([s+1,i+1,50]);
    assert.equal(p.t,(d.x[i]+d.x[i+1])/2);
    assert.equal(p.value,(d.y[i]+d.y[i+1])/2);
    assert.equal(p.change,d.y[i+1]-d.y[i]);
    assert.equal(seriesSegment8([s+1,i+1,100]).value,d.y[i+1]);
  }
  assert.equal(seriesCompare8([1,4]).diff,0);
  assert.equal(seriesCompare8([1,6]).diff,-2);
  assert.equal(seriesCompare8([2,7]).a,24);
  quarterSeries8.slice(4).forEach((y,i)=>assert.equal(y-quarterSeries8[i],3));
});
