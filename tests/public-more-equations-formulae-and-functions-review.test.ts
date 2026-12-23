import test from "node:test";
import assert from "node:assert/strict";
import {mappingReviewDeck as deck} from "../src/lib/public-more-equations-formulae-and-functions-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Connect modelling, formulae, mappings and domain checks in chapter 22",()=>{
  assert.equal(deck.section,"22.R");
  checkLesson(deck,[
    [12,204],2.25,[12,24],
    "t/8+3",49,[7,5],
    [15,-1],"-31/4",5.5,-33,9,
    3,"2m-17",7,21,
    [-2,14],[-3,-4],"(11-x)/5",-5,10,
    [15,11],[7,55],[8,8],
    -11,1,[-3,10],-5,
    [2,-9],[-1,5],[-1,6],"t^2-9","~2+\\sqrt{x+9}~",
    6,"−3","5/2",2,[-14,9],
    "~x=(y-1)^2/4,\\ y\\ge1~","−6 and 6",
    3,27,[-7,1],[-4,4],"~x\\ge-1~",7,
    "9/4",81,"~x^4~","~x\\ge0~",
    [-1,0,1,2],
    90,"(y-7)/14",[3,6]
  ],[1,4,7,12,16,21,24,28,33,38,40,46,50,51],[1,3,4,5,7,11,12,15,16,20,21,22,24,26,28,30,32,34,36,37,38,39,43,44,47,49,50,51,52,53],15);
});
