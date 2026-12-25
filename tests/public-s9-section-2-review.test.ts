import test from "node:test";
import {sectionTwo9Deck as deck} from "../src/lib/public-s9-section-2-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Stage 9 Section 2 review links eight readers and checks reasoning across eleven objectives",()=>{
  checkLesson(deck,[
    [83.5,84.5],0.7,
    17,5,
    [7,-7],
    "7/6","5/6",
    "9x+33",
    "3/7","5/14","15/28",
    30,[6,120],
    "(2x − 3)²",4,
    108,0.05,
    8,
    3.75,"x^2+9x+18",60
  ],[1,3,5,6,8,9,12,14,16,18,19],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21],12);
});
