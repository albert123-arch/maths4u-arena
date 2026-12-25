import test from "node:test";
import {positionReview8Deck as deck} from "../src/lib/public-s8-position-and-transformation-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Stage 8 position and transformation review with all six objectives",()=>{
  checkLesson(deck,[
    "009","104","323",94,
    [-1.5,3],[-4,9],
    [6,-5],[8,-4],[-2,3],"The two moves differ",[8,7],[-2,6],
    [0,-2],[-1,6],[8,-1],[-2,1],
    "y = x","Reflection","Enlargement by factor 3",[-4,2],[2,2],
    "083",[5,-4],[4,21]
  ],[1,5,7,13,17,22],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24],14);
});
