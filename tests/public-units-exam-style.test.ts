import test from "node:test";
import assert from "node:assert/strict";
import {unitsExamDeck as deck} from "../src/lib/public-units-exam-style-deck";
import {checkLesson} from "./public-lesson-checks";

import {conditionalLabs,filterSurvey} from "../src/lib/public-conditional-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";

test("Original mixed questions for Units 1–3",()=>{
  checkLesson(deck,[
    6,[9,4],"Sport only|Neither",1,
    "2/5","3/5","9/14","5/9",
    [7,25],"~3n+1~|~4+3(n-1)~|~2n+(n+1)~",51,1,
    5,"One is not prime and every larger square has a factor between 1 and itself",[18,6],
    [-27,6],[5,-2],-7,
    "7/12",12,8
  ],[1,5,9,13,16,19],[1,2,4,5,6,8,9,10,12,13,14,15,16,17,18,19,20,21],10);
  assert.equal(publicLessonsFor("prob-conditional-groups")[0].id,deck.id);
});
test("Condition first, count favourable records second",()=>{
  const result=conditionalLabs.givenGroup.result;
  assert.match(result([6,9,4,5,2,2]),/6 of 15 · probability 2\/5/);
  assert.match(result([6,9,4,5,4,1]),/6 of 10 · probability 3\/5/);
  assert.match(result([0,0,3,2,2,2]),/Empty group/);
  for(let n=0;n<16;n++)for(let g=1;g<=5;g++)for(let t=1;t<=5;t++){
    const counts=[1,2,4,8].map(k=>n&k?k:0);
    const sample=counts.flatMap((s,i)=>Array.from({length:s},()=>[i<2,i%2===0]));
    const inside=sample.filter(([a,b])=>[true,a,!a,b,!b][g-1]);
    const hits=inside.filter(([a,b])=>[a,b,a&&b,a!==b,!a&&!b][t-1]);
    const check=filterSurvey([...counts,g,t]);
    assert.equal(check.n,inside.length);
    assert.equal(check.hits,hits.length);
  }
});
