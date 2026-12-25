import test from "node:test";
import {distanceReview8Deck as deck} from "../src/lib/public-s8-distance-area-and-volume-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Stage 8 exhibition review distinguishes trips, cuts, capacity and covering",()=>{
  checkLesson(deck,[
    24,"Yellow","Miles",
    30.75,48,
    135,1.36,
    192,288,312,
    240,5,
    2,112,4,27,16,"5/9",
    54.4,11,16
  ],[1,4,6,8,11,13,19],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,19,20,21],10);
});
