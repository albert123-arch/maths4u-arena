import test from "node:test";
import assert from "node:assert/strict";
import {linkedTriangles9Deck as deck} from "../src/lib/public-s9-linked-triangles-deck";
import {checkLesson} from "./public-lesson-checks";
import {linkedSpan9} from "../src/lib/public-s9-linked-triangles-tools";

test("Keep a shared squared length when linking two triangles",()=>{
  checkLesson(deck,[
    [5,13],[13,7],
    20,20,
    "12.88",
    [2,6],
    13,15,"~\\sqrt{26+49}~"
  ],[1,3,5,6,7],[1,2,3,4,5,6,7,8,9],3);
});

test("The added leg stays perpendicular to the shared hypotenuse and has the requested length",()=>{
  for(let a=1;a<=35;a++)for(let b=1;b<=35;b++)for(const d of [1,3,19,35]){
    const {shared,final,x,y}=linkedSpan9([a,b,d]);
    assert.ok(Math.abs((x-a)*a+(y-b)*b)<1e-9);
    assert.ok(Math.abs(Math.hypot(x-a,y-b)-d)<1e-9);
    assert.ok(Math.abs(x*x+y*y-final)<1e-9);
    assert.equal(final-shared,d*d);
  }
});
