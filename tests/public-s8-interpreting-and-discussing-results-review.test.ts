import test from "node:test";
import {resultsReview8Deck as deck} from "../src/lib/public-s8-interpreting-and-discussing-results-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Stage 8 reviews a report using both frequency data and original observations",()=>{
  checkLesson(deck,[
    "10 ≤ t < 15","10 < t ≤ 15",4,
    8,3,29,15,240,1,
    "Morning",30,"A","Mean|Median",
    "Scatter graph",2,-7,26,
    3.5,"Sample on different days",
    18,"15 only",2
  ],[1,4,10,14,18,20],[1,2,3,4,5,6,7,10,11,12,13,14,15,16,17,18,19,20,21,22],10);
});
