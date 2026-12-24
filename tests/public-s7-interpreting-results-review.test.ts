import test from "node:test";
import assert from "node:assert/strict";
import {resultsReviewDeck as deck} from "../src/lib/public-s7-interpreting-results-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {readBars} from "../src/lib/public-s7-dual-and-compound-bar-charts-tools";
import {shares} from "../src/lib/public-s7-pie-charts-and-waffle-diagrams-tools";
import {sampleReadings} from "../src/lib/public-s7-using-statistics-tools";

test("Stage 7 interpreting results review links quantities, proportions and conclusions",()=>{
  checkLesson(deck,[
    16,[9,11],[30,12,25],[30,6],[16,30],
    [14,10],[42,42,84],[40,30,10],[14,16,30],[36,54],"A pie chart","A dual bar chart","A time series line graph","Only in the second interval",
    [150,100],[200,300],[40,40],[80,210],[350,400,750],
    "A waffle diagram",[6,15],"More practice generally goes with more hits",[16,2],[40,144],[15,15],[40,144],"Hours and hits for the same player",
    [6,6,8],"Scores span eight points, from two to ten",
    [17,29],135,"Players who practised longer tended to score more in this sample"
  ],[1,6,15,20,28,30],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],7);
});

test("the bar chart, proportion and score checks agree with the model data",()=>{
  assert.equal(deck.hour.length,deck.fullLesson.length);
  const volumes=readBars([5,1,2,0]).pairs;
  assert.deepEqual(volumes.map(([a,b])=>100*a/(a+b)),[60,40,40]);
  assert.deepEqual(volumes.map(([a,b])=>a+b),[250,200,300]);
  assert.equal(shares([40,30,30,0]).sector,144);
  const stats=sampleReadings([2,0]);
  assert.deepEqual([stats.mean,stats.median,stats.range],[6,6,8]);
});
