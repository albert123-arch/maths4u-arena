import test from "node:test";
import assert from "node:assert/strict";
import {congruenceDeck as deck} from "../src/lib/public-congruence-deck";
import {checkLesson} from "./public-lesson-checks";

import {congruenceLabs as labs,rayIntersections} from "../src/lib/public-congruence-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";
test("Exact matches, dissection and optional triangle reasoning",()=>{
  checkLesson(deck,[
    "Congruent and similar",3,"Translate it|Rotate it through 37°|Reflect it in a line","Similar but not congruent","No, the whole boundary must coincide","V","RP",[7.8,106],
    "10 by 6|6 by 10",2,12,"2 by 10 and 4 by 8",7,"Congruent because the radii are equal",14.5,"Perimeter|Area|Lengths of corresponding diagonals",
    7,22,"A half turn",[24,36],"1 and 9|6 and 4|5 and 5",24,3,15,
    "SSS","ABC","SAS","ASA","RHS",12,75,"They are similar and might be different sizes","AC = PR",[12,15],
    0,8,2,16,"The given angle is at P, while the sides meet at Q",
    "TO","Each is a right angle","ROT",20,
    "SSS",62,"OR = 7",
    "Congruent",[11,72],"Equal areas but different side lengths"
  ],[1,9,17,25,35,40,44,47],[1,3,6,8,9,12,14,16,17,19,22,24,25,27,29,32,35,37,39,40,41,43,44,46,47,48,49],6);
  assert.ok(publicLessonsFor("geometry-plane-figures").some(d=>d===deck||d.id===deck.id));
  assert.match(labs.cgMove.result([0,0,100,1]),/on the screen/);
  assert.match(labs.cgMove.result([0,1,95,1]),/different sizes/);
  assert.match(labs.cgMeasure.result([5,9,9,5]),/· congruent$/);
  assert.match(labs.cgMeasure.result([3,12,6,6]),/not congruent$/);
  assert.match(labs.cgFacts.result([5,1]),/similarity/);
  assert.match(labs.cgFold.result([5,7,8,1]),/30 and 42/);
  for(let a=0;a<=10;a++)for(let b=0;b<=10;b++){
    const test=labs.cgCut.result([a,b,1]);
    assert.equal(test.includes("congruent"),a+b===10);
  }
});
test("Compass experiment allows a tangent and excludes a zero base",()=>{
  for(let r=4;r<=12;r++){
    const pts=rayIntersections(r);
    assert.equal(pts.length,[0,0,1,2,2,2,1,1,1][r-4]);
    for(const x of pts)assert.ok(x>0&&Math.abs(Math.hypot(x-8,6)-r)<1e-9);
  }
  assert.deepEqual(rayIntersections(10),[16]);
});
