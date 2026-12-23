import test from "node:test";
import assert from "node:assert/strict";
import {fractionsReviewDeck as deck} from "../src/lib/public-s7-fractions-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {digitsOf} from "../src/lib/public-s7-ordering-fractions-tools";
import {tiles} from "../src/lib/public-s7-fraction-division-tools";

test("Compare exact fractions and justify operations from estimates and models",()=>{
  checkLesson(deck,[
    "3,3,1/24",[235,235,0],[3,1,2],"1/12,2/25",[280,279],"1/40,1/24",
    "7,6,5/12","3,19/24,5/24",
    "21,40,21/40","2,0.2,5/8",
    [54,9,153],"9/8,48,54",[15,45,330],
    "1/40","5/12,27/20",22
  ],[1,7,9,11,14],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],11);
});

test("Rounded displays can agree even though exact jump lengths differ",()=>{
  assert.equal(digitsOf(47,12,1,1).label,digitsOf(98,25,1,1).label);
  assert.ok(47*25<98*12);
  const {whole,part,answer}=tiles(deck.fullLesson[9].seed);
  assert.deepEqual([whole,part,answer],[2,"5/8","21/8"]);
});
