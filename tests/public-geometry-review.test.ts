import test from "node:test";
import assert from "node:assert/strict";
import {geometryReviewDeck as deck} from "../src/lib/public-geometry-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {publicLessonsFor} from "../src/lib/public-lesson";
import {anglesLabs} from "../src/lib/public-angles-tools";
import {intersections} from "../src/lib/public-construction-tools";

test("3.R full revision, original solutions and timed route",()=>{
  checkLesson(deck,[
    [132,48],113,52,47,[116,64],
    74,73,[84,96],"The lines are not parallel","The co-interior angles sum to 180°",
    "9 cm|18 cm",53,70.5,72,82,
    [113,67],79,"Kite",161,87,
    "Square","Equal lengths, neither bisected",2,"Rhombus",9,
    [14,2160],146,30,144,4,
    "Major segment",243,14.7,"OA and OB",
    56,60,"OT",[2,0],
    [63,52],83,"38 mm|60 mm",80,
    15,112,213,
    83,9,1
  ],[1,6,11,16,21,26,31,35,39,43,46],[1,4,6,10,12,15,16,20,21,24,27,30,31,34,36,39,41,43,44,45,46,47,48],31);
  for(const g of deck.groups)assert.ok(publicLessonsFor("igcse-0580-"+g.reading).some(x=>x.section!=="3.R"));
});
test("3.R independent numerical results and marked geometric conditions",()=>{
  const values=[
    [132,180-132],360-247,180-128,360-103-84-126,[116,180-116],180-106,73,[84,180-84],
    124-71,(180-39)/2,180-62-46,(180-16)/2,[180-67,67],180-101,360-32-57-47-63,(360-82-91-13)/2,
    2,18/2,[12+2,12*180],720-97-121-136-102-118,360/(180-168),4*360/10,360/(180-(360-120-150)),
    360-117,2*7.35,90-34,2*90/3,[2,0],[63,52],96-13,2*intersections(60,50,50).h,
    3*360/72,4*((180-8-16)/6)+8,360-65-82,180-97,360/40,intersections(92,46,46).count
  ];
  assert.deepEqual(deck.fullLesson.filter(q=>!q.choices).map(q=>q.answer),values.map(String));
  assert.match(anglesLabs.parallelTest.result(deck.fullLesson[8].seed),/A 92° · E 89° · corresponding · not parallel/);
  assert.match(anglesLabs.parallelTest.result(deck.fullLesson[43].seed),/D 112° · E 68° · co-interior · parallel/);
  const answer=deck.fullLesson[40].answer.split("|");
  assert.deepEqual([28,37,38,60].filter(r=>intersections(74,r,r).count===2).map(n=>n+" mm"),answer);
});
