import test from "node:test";
import assert from "node:assert/strict";
import {interpretResults9Deck as deck} from "../src/lib/public-s9-interpreting-and-discussing-results-deck";
import {checkLesson} from "./public-lesson-checks";
import {lineCounts9,profile9,trendSets9,trip9,widths9} from "../src/lib/public-s9-interpreting-and-discussing-results-tools";

test("Critique scatter, trends, changes of scale and comparisons of spread",()=>{
  checkLesson(deck,[
    [3,5],"Positive","An upward tendency with scatter","Negative","Set A","No clear linear trend","The sample shows a positive association",
    6,20,9,"Leave the individual points unjoined",18,24,[6,18],14.4,
    4,6,
    15,2,11,1,6.5,"10 N",50,"Show both distributions on a common scale",
    4,14,[4,8],"Equal means, greater spread in B",[6,4],
    4,"2 to under 4",24,
    "Negative",4,20
  ],[1,8,16,18,26,31,34],[1,2,3,4,6,7,8,10,12,14,15,16,17,18,20,21,23,25,26,28,29,30,31,32,33,34,35,36],6);
});

test("Direction, relative strength, piecewise motion and frequency areas agree with the plotted data",()=>{
  const correlations=trendSets9.map(row=>{
    const mean=row.reduce((a,b)=>a+b)/8;
    return row.reduce((s,n,i)=>s+(i-3.5)*(n-mean),0)/Math.sqrt(42*row.reduce((s,n)=>s+(n-mean)**2,0));
  });
  const [a,b,c,d,e]=correlations;
  assert.ok(a===1&&b>0&&b<.65&&c<-.95&&d<0&&d>-.8&&Math.abs(e)<.05);
  let total=0,last=0;
  for(let i=0;i<=100;i++){
    const r=trip9([i]);
    total+=Math.abs(r.distance-last);
    assert.ok(Math.abs(total-r.travelled)<1e-8);
    last=r.distance;
  }
  assert.deepEqual(lineCounts9([2,2,4.5]),{above:3,below:3,prediction:11});
  assert.equal(Math.round(total),24);
  for(let i=1;i<=3;i++)assert.equal(profile9(i).row.reduce((a,b)=>a+b),16);
  for(let i=4;i<=24;i++){
    const r=widths9([i]);
    assert.deepEqual(r.density.map((v,k)=>v*r.widths[k]),[8,12,i]);
  }
});
