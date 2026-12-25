import test from "node:test";
import assert from "node:assert/strict";
import {bearingsStage8Deck as deck} from "../src/lib/public-s8-bearings-deck";
import {checkLesson} from "./public-lesson-checks";
import {lakeDistance8,waypoint8} from "../src/lib/public-s8-bearings-tools";
import {assess} from "../src/lib/public-number-tools";

test("Stage 8 navigation, reverse directions and clockwise turns",()=>{
  checkLesson(deck,[
    56,313,8,5.5,
    [3,4],[-2,2],[-4,4],[5,2],[3,-4],[9,1],"South-west",
    "At the camp","028","006","063","128","148","194","249","303","343","135","270","000","15° north of west",12,8,"Circle of radius 6 cm",
    "232","066","It works here but fails for 030°",15,7.5,[12,8],[4,90],
    "125","023","315","180","000",36,"Left 56°","299,226","121,054","000","303","163,238",
    "They are parallel",39,"219","334,154",43,"317",[28,28],"028",11,"101",132,64,"093",2,"177","From 000° to 179°","The reversed ray points north",
    "086","033,213",[18,11.25]
  ],[1,5,12,29,36,48,65],[1,2,4,5,8,10,12,14,17,21,24,26,28,29,32,34,35,36,37,40,43,47,48,50,53,56,60,64,65,66,67],7);
});

test("turning across north keeps all bearings in range and does not change the distance scale",()=>{
  for(let n=0;n<360;n++){
    const reverse=n<180?n+180:n-180;
    for(const right of [0,1]){
      const route=waypoint8([n,112,right]);
      assert.equal(route.back,reverse);
      assert.equal(route.inside,68);
      assert.equal(route.end,(n+(right?112:248))%360);
    }
    assert.equal(lakeDistance8([n,7.5,2]).miles,9.375);
  }
  assert.ok(!assess(deck.fullLesson[13],["6"]).correct);
  assert.ok(assess(deck.fullLesson[13],["006°"]).correct);
  assert.ok(!assess(deck.fullLesson[65],["213","033"]).correct);
});
