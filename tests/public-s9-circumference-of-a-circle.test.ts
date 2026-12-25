import test from "node:test";
import assert from "node:assert/strict";
import {circumference9Deck as deck} from "../src/lib/public-s9-circumference-of-a-circle-deck";
import {checkLesson} from "./public-lesson-checks";
import {lanes9} from "../src/lib/public-s9-circumference-of-a-circle-tools";

test("Circumference, perimeter, full revolutions and circular lane differences",()=>{
  checkLesson(deck,[
    16,"0.16","285.9",
    "23.25",13,110,"1.162","13.69",
    [20,10],[24,6],"80.0",[64,18],"28.27",0,"Remove the 10 cm internal join.",
    "94.25",587,"28.3","~2\\pi~ m",
    16,"17.85",24
  ],[1,4,9,16,20],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22],5);
});

test("Equal angular journeys give an extra distance independent of starting radius",()=>{
  for(const radius of [2,5.5,22,80])for(const gap of [.5,1.5,10])for(const angle of [0,45,90,180,360]){
    const {inner,outer,extra}=lanes9([radius,gap,3,angle]);
    assert.ok(Math.abs(outer-inner-extra)<1e-10);
    assert.ok(Math.abs(extra-(1080+angle)*Math.PI/180*gap)<1e-10);
  }
});
