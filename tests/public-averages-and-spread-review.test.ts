import test from "node:test";
import assert from "node:assert/strict";
import {averagesReviewDeck as deck} from "../src/lib/public-averages-and-spread-review-deck";
import {checkLesson} from "./public-lesson-checks";

import {areas,densityLabs,surveys} from "../src/lib/public-density-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";
test("Review centre, spread and grouped displays in context",()=>{
  checkLesson(deck,[
    [13,5],"Mode",26,3.8,
    [20,41],2.05,12.5,4,
    2.1,[43.5,27],
    "10 ≤ t < 20",8,18.5,"Number under 10 minutes|Number of meetings",
    [11,10.5],"A has the shorter median|B has less central spread|B has the smaller maximum",[13,0],
    [4,3,1],"First tallest, second most people",65,
    [12,7],[3,4],21.5,
    [3.5,1.5,2],18,"95/7","Exactly 39 waits are under 18 min|The median lies in the second class",
    "1,4/3",[0,4],90
  ],[1,5,9,11,15,18,21,24,28],[1,2,4,5,7,9,10,11,13,14,15,16,18,19,21,22,23,24,25,27,28,29,30],17);
  assert.equal(publicLessonsFor("statistics-histograms")[0].id,deck.id);
  assert.equal(publicLessonsFor("statistics-averages-and-range")[0].id,"organising");
});
test("Histogram frequencies equal rectangle areas even for unequal widths",()=>{
  for(const [i,expected] of [[4,3,1],[2,4,3],[3.5,1.5,2]].entries()){
    const seed=[i+1,...expected,0];
    const rows=areas(seed);
    assert.deepEqual(rows.map(r=>r.area),surveys[i].counts);
    assert.equal(rows.reduce((s,r)=>s+r.width,0),30);
    assert.match(densityLabs.densityTrial.result(seed),/3 of 3 correct/);
    for(let h=0;h<=5;h+=.5){
      const trial=[...seed];
      trial[2]=h;
      assert.equal(areas(trial)[1].area,h*(surveys[i].edges[2]-surveys[i].edges[1]));
      assert.match(densityLabs.densityTrial.result(trial),h===expected[1]?/3 of 3 correct/:/2 of 3 correct/);
    }
  }
});
