import test from "node:test";
import assert from "node:assert/strict";
import {integersReviewDeck as deck} from "../src/lib/public-s7-integers-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Chapter 1 · a mixed integer review across all six Stage 7 objectives",()=>{
  checkLesson(deck,[
    [-20,-25],[17,-17],
    [-11,3],[-40,-39,-156],
    [-15,-11,-3],[-8,-6,-4,-3],[4,-2],[-22,6],
    [3,5,15],[24,48,72],[40,120],[28,5],[21,2,3],
    "Seven layers of 49 give 343",[64,729],
    "Whether the digit sum is divisible by 3",[306,414,648,810],[336,396],
    [19,243],
    9,[4,60],[8,8]
  ],[1,3,5,9,14,16,19,20],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22],16);
});

test("The review reaches the whole chapter, with every problem included in the hour",()=>{
  assert.deepEqual(deck.hour,deck.fullLesson.map(item=>item.n));
  assert.equal(new Set(deck.groups.map(g=>g.reading)).size,3);
  for(let n=1;n<=6;n++)assert.ok(deck.codes.includes("7Ni.0"+n));
  const labels=Array.from({length:10},(_,n)=>306+10*n).filter(n=>n%12===0);
  assert.deepEqual(labels,[336,396]);
  const builds=Array.from({length:729},(_,n)=>n+1).filter(n=>n>1&&Number.isInteger(Math.sqrt(n))&&Math.round(Math.cbrt(n))**3===n);
  assert.deepEqual(builds,[64,729]);
});
