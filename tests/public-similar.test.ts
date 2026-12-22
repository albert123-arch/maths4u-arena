import test from "node:test";
import assert from "node:assert/strict";
import {similarDeck as deck} from "../src/lib/public-similar-deck";
import {checkLesson} from "./public-lesson-checks";

import {similarLabs as labs} from "../src/lib/public-similar-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";
test("Similar triangles from correspondence to indirect measurement",()=>{
  checkLesson(deck,[
    "R","PR","QRP","LM and VU|MN and UT","A rotation|A reflection|Scaling every length by 1.2",
    [63,79],"No, the other angles may differ","9, 12, 15|15, 20, 25|3, 4, 5","Similar, but their sizes may differ",18,
    "7/2,35/2","15/2",13.2,24,
    "Angle A is shared|Angle ADE equals angle ABC",9,25,14,[9,6],
    "OD",18,21,20,[14,21],
    12,30,9.6,"The angle of the sunlight may have changed",
    9,2,10.2,75,
    "QR",7,22.5
  ],[1,6,11,15,20,25,29,33],[1,2,5,6,8,10,11,13,14,15,17,19,20,22,24,25,27,28,29,31,33,34,35],6);
  assert.deepEqual(publicLessonsFor("geometry-parallel-line-angles").map(x=>x.section),["3.1","3.2","3.3","11.2"]);
  assert.match(labs.simMatch.result([210,1,75,0]),/3\/4/);
  assert.match(labs.simMatch.result([210,1,75,1]),/Different shapes/);
  assert.match(labs.simNest.result([4,6,22.5]),/= 9$/);
  assert.match(labs.simMirror.result([170,3,18]),/51\/5 m/);
});
test("Both parallel constructions give the required length ratios",()=>{
  const parse=(s:string)=>{const [a,b=1]=s.split(" = ").at(-1)!.split("/").map(Number);return a/b;};
  for(let a=2;a<=10;a++)for(let b=2;b<=10;b++)for(let d=2;d<=80;d++){
    const cut=parse(labs.simNest.result([a,b,d/2]));
    assert.ok(Math.abs(cut*(a+b)-a*d/2)<1e-8);
    if(d%2===0)assert.ok(Math.abs(parse(labs.simCross.result([a,b,d/2]))*a-b*d/2)<1e-8);
  }
});
