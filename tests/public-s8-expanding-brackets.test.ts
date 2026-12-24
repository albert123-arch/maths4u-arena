import test from "node:test";
import assert from "node:assert/strict";
import {expandTermsDeck as deck} from "../src/lib/public-s8-expanding-brackets-deck";
import {checkLesson} from "./public-lesson-checks";
import {expandPair} from "../src/lib/public-s8-expanding-brackets-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Stage 8 distributive law and corrections",()=>{
  checkLesson(deck,[
    "8x + 3","10x+14","9x-36","15x-10","24x+18","14x-35","-12x+32","-15x-21",
    "6x-9","14x+15","12x","5x+11","2x-3","10x^2+35","6x^2+5x-8",[-18,-3],
    "x^2+6x","4x^2-9x","6x^2+15x","12x^2-4x","-6x^2+14x","5x^2-20x","x^3+8x","6x^3-10x","-6x^3+3x","x^3-3x^2","6x^3+14x^2","8x^3-20x^2","-5x^3+30x^2","-12x^3-6x^2",
    [56,38],"12x³","Replace 15 by 15x","5x^2+6x","6x^2","12x^2","5x^3+5x",
    "−3x + 8","-7x-4","6x+9",[-14,-34],"-15x+12","8x-28","-6x^2+12x","6x^3-15x",
    "The constant should be −8","7x+17","They agree at zero but their x coefficients differ","x = 3","The multiplier applies to the whole sum",
    "6x^3-21x^2","3x+11",[24,20]
  ],[1,9,17,31,38,46,51],[1,2,4,6,8,9,11,14,16,17,19,21,23,26,28,30,31,32,34,36,38,39,41,42,44,45,46,47,49,50,51,52,53],4);
});

test("signed products carry each copy of x and preserve zero",()=>{
  assert.equal(expandPair([4,1,3,1,-2]).expanded,"12x²−8x");
  assert.equal(expandPair([-3,1,-2,2,5]).expanded,"6x³−15x");
  assert.equal(expandPair([0,1,2,1,3]).expanded,"0");
  const q=deck.fullLesson[50];
  assert.ok(assessExpression(q,["6x³-21x²"]).correct);
  for(const answer of ["3x^2(2x-7)","6x^3-21x","6x^3+21x^2"])assert.ok(!assessExpression(q,[answer]).correct);
});
