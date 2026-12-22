import test from "node:test";
import assert from "node:assert/strict";
import {graphsReviewDeck as deck} from "../src/lib/public-lines-and-quadratics-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Chapter 10 review covers both lessons with 33 mixed and seven original exam-style items",()=>{
  checkLesson(deck,[
    [-6,3],[8,2,-7],"(-1, 2)|(0, 2)|(5, 2)",[3,1],"A vertical line four units left of the y-axis",
    "-5/8,6","8,8/3","3x+7",[8,14],"-5/4,-3/2",
    "-5/12,13",[7,-6],"x/3+1","-2x+1","It contains the midpoint|It makes a right angle with the segment",
    [4,-17,-15],[-7,-29],"−2|1|3","4x+14",
    "9x^2-24xy+16y^2","12x-24",-13,[12,9],"x^3+x^2-16x-16",
    "7x(2x-3)","(x+10)(x-9)","x² − 12x + 36|4x² + 12x + 9","3x(x-7)(x+7)",297,
    [0,-3],4,[-3,5],4,
    "-4/3,-3","-7,-7/2","-4/3,4/3",[-8,15],
    "5x(x-4)(x+4)",[-4,8,4],[7,72],
    -7,13,[-8,5]
  ],[1,6,11,16,20,25,30,34,38,41],[1,3,4,6,8,11,14,16,18,20,21,24,25,28,30,32,34,36,38,40,41,42,43],23);
  assert.equal(deck.groups.find(g=>g.title.startsWith("Exam-style"))?.start,34);
  assert.equal(deck.fullLesson.at(-1)?.n,43);
});
