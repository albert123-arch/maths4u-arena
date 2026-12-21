import test from "node:test";
import assert from "node:assert/strict";
import {chartsDeck as deck} from "../src/lib/public-charts-deck";
import {checkLesson} from "./public-lesson-checks";
import {chartsLabs,iconCounts,piePoint,readings,scaleBars,sectors,series,visits,wedge} from "../src/lib/public-charts-tools";

test("4.3 both routes, original answers, limits and notation",()=>{
  checkLesson(deck,[
    33,9,72,20,"A labelled row with no shading",
    4.25,3,"8 votes","Full height and half width",5,
    [4.5,3.5,2],55,5,44,"Bus is largest|Cyclists are one fifth",
    "4 visitors",7.5,[1.5,1,2.5],"Equal bar widths|One common zero",
    "Tuesday",8,16,[20,24,32],"Tuesday",
    3,18.2,"Difference in scale units",
    9,[162,126,72],105,150,210,105,
    20,36,90,15,126,90,"No",
    103,361,[24,36],30,40,50,
    "Friday","Wednesday and Thursday",9,-3,1.8,105,2,
    "Time series","Paired bars","Pie chart","Stacked bars","Pictogram","No","4 per cm",
    "18 then 15|24 then 21","No","No","Friday had 9 more loans than Thursday","A has a higher proportion",10,
    78,12,66
  ],[1,6,11,16,20,25,28,34,41,47,54,61,67],[1,4,6,8,10,11,15,16,18,20,22,24,25,27,28,31,34,37,40,42,44,47,51,54,57,61,65,67,68,69],8);
});

test("quarter symbols, segment lengths and cropped heights",()=>{
  for(let k=4;k<=40;k+=4)for(let q=0;q<=24;q++){
    assert.deepEqual(iconCounts([k,q,24-q,0]),[q*k/4,6*k-q*k/4,0]);
  }
  assert.deepEqual(iconCounts([12,11,8,5]),[33,24,15]);
  assert.deepEqual(visits.map(([a,b])=>a+b),[20,24,32]);
  assert.deepEqual(visits.map(([a,b])=>b-a),[-4,8,-8]);
  assert.deepEqual(scaleBars([44,52,40]),{heights:[4,12],difference:8,ratio:3});
  for(let base=0;base<=40;base+=10){
    const {heights:[p,q],difference,ratio}=scaleBars([45,60,base]);
    assert.equal(q-p,difference);
    assert.equal(difference,15);
    assert.equal(ratio,(60-base)/(45-base));
  }
});

test("angles close a turn, fractional votes, reflex sectors and changing totals",()=>{
  assert.deepEqual(sectors([18,14,8]),[162,126,72]);
  assert.deepEqual(sectors([9,8,7]),[135,120,105]);
  assert.deepEqual(sectors([1,1,9]).map(Math.round),[33,33,295]);
  for(const ns of [[1,1,120],[2,3,7],[48,33,39],[1,1,9],[120,120,120]]){
    const angles=sectors(ns);
    assert.ok(Math.abs(angles.reduce((x,y)=>x+y)-360)<1e-9);
    assert.deepEqual(angles.map(n=>Math.round(n*ns.reduce((x,y)=>x+y)/360)),ns);
  }
  assert.deepEqual(piePoint(0,5),[0,-5]);
  assert.ok(Math.abs(piePoint(90,5)[0]-5)<1e-9);
  assert.match(wedge(120,210,5),/A5 5 0 1 1/);
  assert.match(wedge(30,105,5),/A5 5 0 0 1/);
  assert.match(chartsLabs.chartTurn.result([7,12,210,180]),/210°.*exact/);
  assert.match(chartsLabs.chartTurn.result([4,14,103,240]),/decrease.*0.14°/);
  assert.match(chartsLabs.chartShares.result([40,60,120,30]),/24 of 40.*36 of 120/);
});

test("successive differences, equal endpoints and mean change",()=>{
  const steps=readings.slice(1).map((n,i)=>n-readings[i]);
  assert.deepEqual(steps,[6,-3,0,9,-3]);
  assert.equal(readings.reduce((a,b)=>a+b),105);
  for(let i=1;i<=6;i++)for(let j=i;j<=6;j++){
    const s=series(j,i);
    assert.equal(s.delta,steps.slice(i-1,j-1).reduce((a,b)=>a+b,0));
    assert.equal(s.intervals,j-i);
  }
  assert.match(chartsLabs.chartTime.result([1,6,1]),/change 9.*per day 1.8/);
  assert.doesNotMatch(chartsLabs.chartTime.result([3,3,0]),/NaN|per day/);
});
