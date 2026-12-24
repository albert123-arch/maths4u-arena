import test from "node:test";
import assert from "node:assert/strict";
import {measureReviewDeck as deck} from "../src/lib/public-s7-shapes-area-and-volume-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {matchedFaces} from "../src/lib/public-s7-calculating-the-surface-area-of-cubes-and-cuboids-tools";

test("Stage 7 area and volume review includes all 14 measures and three decisions",()=>{
  checkLesson(deck,[
    [725,35],[2700,0.24],[72,0.0072],
    [4600,460000],[28000,2.8],[300,840],[4.5,31.5],[65000,60800,4200],[6.4,8000],
    [18,63],[5,40,152],
    [56,5],[256,196],[240,20],
    "The six faces cover 52 m².|The space inside is 24 m³ if thickness is ignored.",[600,700,100],[2.5,25000]
  ],[1,4,10,12,15],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17],7);
});

test("removing the lid and comparing equal-volume boxes",()=>{
  const face=matchedFaces(deck.fullLesson[12].seed);
  assert.equal(face.total-face.face[0],196);
  const long=matchedFaces(deck.fullLesson[15].seed);
  assert.equal(long.volume,10**3);
  assert.equal(long.total-6*10**2,100);
  assert.equal(deck.groups.length,5);
  assert.equal(deck.hour.length,deck.fullLesson.length);
});
