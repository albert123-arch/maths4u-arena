import test from "node:test";
import assert from "node:assert/strict";
import {cumulativeDeck as deck} from "../src/lib/public-cumulative-frequency-deck";
import {checkLesson} from "./public-lesson-checks";
import {compareRoutes,curveInterval,distribution} from "../src/lib/public-cumulative-frequency-tools";

test("20.2 plots running totals, reads cut-offs and compares unequal samples",()=>{
  checkLesson(deck,[
    [30,70],[20,0],[30,45],[30,45],[24,64],
    [80,4],[20,16],"No lives are in [4, 6)|There are 32 lives below 6 hours","Reject the fall from 30 to 24|Plot 70 at 30 minutes",[84,108],
    [20,80],"About 60% are in [15, 35)|About 20 journeys take at least 35 minutes",[42,20],[20,20],[52,20],
    [24,18],"The observed proportion is 0.75|Weekend traffic may have a different distribution",[0.5,75],
    [25,8.75],[30,29.5],"Start at count 40|Read 6.5 hours on the horizontal axis",[450,9],[9,8.75],
    "36 is a count level|The time must be read from the horizontal axis","32 plants are under 30 cm|28 plants are at least 30 cm","27.5 represents the class|The mean may change if individual heights are known","The median level lies between 45 and 80|The estimated median is above 30 minutes","An even spread over the class|An estimated 20 of the 40 class members below 25 minutes",[29.8,29.5],
    [20,60],[20,30],[25,10],[60,15],[17.5,32.5],[3,7.75],[4.75,50],[32.5,25],
    [64,32.5],[9,8],[24,15],[80,12],"Use the 75th percentile|Start from count 54","The estimate is 19 minutes|About 18 repairs take at least this long",
    "Use level 42.5|Read a time from the horizontal scale","The 40th percentile level is 32|The first crossing is at 4 hours","80% took less than 40 minutes|One fifth took at least 40 minutes",[20,45],
    "A has the lower median|B reaches its median after 30 minutes","Read at 50 on A and 40 on C|Read both at 50% after rescaling","The medians match|The middle half is less spread out on C","Their percentage polygons coincide|Their cumulative counts differ at 30 minutes","There are 40 times in that interval|The average rise is four observations per minute","55 journeys took at least 30 minutes|The sample median is at least 30 minutes",
    [54,75],"The guide uses count 60|Roughly one quarter last beyond the cut-off","The observed fraction is 0.9|A change in staffing could affect the next sample","[25, 30) has 20 plants|[35, 40) has 12 plants",[0.6,150],[40,5],
    [8,64],[12,56],[15,17.5]
  ],[1,6,11,16,19,24,30,38,44,48,54,60],[1,3,6,8,11,14,18,19,23,26,29,30,31,34,36,38,41,43,44,47,48,49,51,54,58,59,60,61,62],7);
});

test("cumulative frequencies reconstruct every class and percentile guides invert the polygon",()=>{
  for(const [i,n] of [100,100,80,60,72,50,80,120].entries()){
    const d=distribution(i+1);
    assert.equal(d.n,n);
    assert.equal(d.below(d.low),0);
    d.counts.forEach((f,j)=>{
      assert.equal(d.below(d.edges[j+1])-d.below(d.edges[j]),f);
    });
    for(let p=0;p<=100;p+=0.5){
      assert.ok(Math.abs(d.below(d.value(p))-n*p/100)<1e-8);
      assert.ok(Math.abs(curveInterval([i+1,100,p]).count+curveInterval([i+1,p,0]).count-n)<1e-8);
    }
  }
  assert.equal(distribution(7).value(40),4);
  assert.equal(curveInterval([7,60,40]).count,0);
  assert.equal(curveInterval([4,35,62.5]).count,20);
  assert.equal(distribution(5).value(75),19);
});
test("percentage scaling preserves identical relative distributions",()=>{
  for(let p=0;p<=100;p+=0.5){
    const {first,second}=compareRoutes([3,p]);
    assert.ok(Math.abs(first-second)<1e-8);
  }
  const {a,b}=compareRoutes([2,50]);
  assert.equal(a.median,b.median);
  assert.equal(a.iqr-b.iqr,5);
});
