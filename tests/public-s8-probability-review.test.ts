import test from "node:test";
import {probabilityReview8Deck as deck} from "../src/lib/public-s8-probability-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Stage 8 probability review checks evidence and ordered samples",()=>{
  checkLesson(deck,[
    0.33,
    [31,34,38],"5/12","1/3","1/6",
    [24,9],"1/6","1/8",3,
    [60,0.38],[0.408,0.008],
    "1/6,1/6","3/8","40,3/20",0.019,"Fix 200 spins and record every result",18,
    0.024,"1/8",[51,60]
  ],[1,2,6,10,12,18],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],8);
});
