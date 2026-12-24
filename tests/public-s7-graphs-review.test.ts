import test from "node:test";
import assert from "node:assert/strict";
import {graphsReviewDeck as deck} from "../src/lib/public-s7-graphs-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {lineFamily,compareLines} from "../src/lib/public-s7-graphs-of-functions-tools";
import {vessel,steady} from "../src/lib/public-s7-interpreting-graphs-tools";

test("Use graph labels to separate readings, rates, distances and changes",()=>{
  checkLesson(deck,[
    [5,15,25,3],"It includes (0, 0)|It contains six points|It includes (5, 10)","x+3",
    [4,-1,1],[3,-2,16,16],[-2,-3,8],
    "(-3, -6)|(0, 2)|(4, -6)","They meet at (−2, 2)|At x = 0, B is higher|At x = −4, A is higher",[-9,-5,4,-1],"x+5",
    [12,3,15],[2,10,4],[1,3,1],[2,8,0],"A platform rises, waits and descends|A runner speeds up, keeps a steady speed and slows to rest",[2.5,4,9],
    [-4,-8,-1],[-2,-1,36],[-2,-3,3.5]
  ],[1,4,7,11,17],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],10);
});

test("Graph comparisons, tank depths and signed changes agree with the models",()=>{
  const [a,b]=lineFamily(deck.fullLesson[8].seed);
  assert.equal(compareLines(a,b),"Meet at (-1, -3)");
  assert.equal(vessel([2,1,5]).depth,2.5);
  assert.equal(vessel([2,1,7]).depth,4);
  assert.deepEqual(steady(deck.fullLesson[18].seed),[7,5,3,1,-1,-3,-5]);
});
