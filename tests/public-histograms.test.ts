import test from "node:test";
import assert from "node:assert/strict";
import {histogramsDeck as deck} from "../src/lib/public-histograms-deck";
import {checkLesson} from "./public-lesson-checks";
import {boundaries,histogram,portion} from "../src/lib/public-histograms-tools";

test("20.1 connects rounded boundaries with area, density and estimates",()=>{
  checkLesson(deck,[
    [50,30],[20,6],[40,2],[2,2],[37,1.85],
    [5,4],[5,15],[2,1],[35,70],[10,10],[450,9],[15,8.75],[2,3],[20,20],
    [8,2],
    [9.5,14.5],[17,255],[5,4],[1025,20.5],[30,60],"Use 14.5 as a shared boundary|Use frequency density for the vertical scale|Draw adjacent bars touching",[7.95,8.45],
    [27,21],[270,5.625],"The area stays 27|The new height is 4.5",[2,3],"An even spread suggests 9|The exact count could be 18","Total number of calls|Number below 6 minutes",
    [20,30],"Each interval contributes half its width|An even spread suggests 20 acceptable ribbons",[8,12],[0,40],
    "The draft areas differ|The corrected densities are 3 and 2","Area equals frequency|For a fixed positive count, doubling width halves height",[6,3],[4,4],[16,0.5],"The first bar is tallest|The second and third bars have equal areas",[72,32],
    [20,30],[25,20],[30,3],[15,40],[40,50],"From 5 to below 20|From 15 to below 40","More rides in the first interval|Greater density in the second interval",[5,1],[5,20],[3,0],
    [8,18],[16,30],[8,2],[1.5,2],[28,32],
    [6,4],[16,1.6],[444,7.4],[36,60],[28,8],
    [27.5,47.5],[3,24],[18,33]
  ],[1,6,15,16,23,29,33,40,50,55,60],[1,3,5,6,9,11,14,15,16,18,21,22,23,24,26,28,29,31,33,35,37,39,40,43,45,47,49,50,52,54,55,57,59,60,61,62],6);
});

test("each histogram recovers counts, including reversed markers and adjacent windows",()=>{
  for(const [i,total] of [50,50,48,50,72,95,60,60].entries()){
    const {rows,edges}=histogram(i+1);
    assert.equal(portion([i+1,100,0]).count,total);
    for(const [k,row] of rows.entries()){
      const percent=(j:number)=>100*(edges[j]-edges[0])/(edges[4]-edges[0]);
      assert.equal(row.d*row.width,row.f);
      assert.ok(Math.abs(portion([i+1,percent(k+1),percent(k)]).count-row.f)<1e-8);
    }
    for(let p=0;p<=100;p+=0.25){
      assert.equal(portion([i+1,p,p]).count,0);
      assert.ok(Math.abs(portion([i+1,p,0]).count+portion([i+1,p,100]).count-total)<1e-8);
    }
  }
  assert.equal(portion([1,0,43.75]).count,25);
  assert.equal(histogram(8).mean,7.4);
  assert.equal(portion([7,20,60]).count,28);
});
test("rounded labels span both half steps",()=>{
  assert.deepEqual(boundaries([8,5,1]),{step:0.1,left:7.95,right:8.45,width:0.5,last:8.4});
  assert.deepEqual(boundaries([30,4,3]),{step:5,left:27.5,right:47.5,width:20,last:45});
});
