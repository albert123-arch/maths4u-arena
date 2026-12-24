import test from "node:test";
import assert from "node:assert/strict";
import {sampleReviewDeck as deck} from "../src/lib/public-s8-collecting-data-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {shotTrial,squads} from "../src/lib/public-s8-collecting-data-review-tools";

test("Stage 8 basketball study, matched comparisons and sampling bias",()=>{
  checkLesson(deck,[
    [1,3,2],"Each player tries both lines under matched conditions","Select at random from each class register",[60,120],
    [70,50],4,[24,14],2,"Five scored from eight attempts, with the interruption noted",
    [48,62],"The far group can contain more experienced players",[38,10],10,
    [8,24],40,"Agree a rule and try it on the same practice shots","9 baskets from 8 attempts",
    "These six scored a higher total near","Attempts and successes recorded separately at both distances",
    "Discrete","To balance possible practice and fatigue effects",46
  ],[1,5,10,14,18,20],[1,2,3,5,6,7,9,10,11,12,14,15,16,18,20,21,22],8);
});

test("Order groups partition the pilot and a matched group always gains ten baskets near",()=>{
  for(let n=2;n<=6;n++){
    const all=shotTrial([n,0]),odd=shotTrial([n,1]),even=shotTrial([n,2]);
    for(const k of ["near","far","attempts"] as const)assert.equal(odd[k]+even[k],all[k]);
  }
  for(let a=0;a<=10;a++)for(let b=0;b<=10;b++){
    const {near,far,difference}=squads([a,b]);
    assert.equal(near,40+4*a);
    assert.equal(far,30+4*b);
    assert.equal(difference,10+4*(a-b));
  }
});
