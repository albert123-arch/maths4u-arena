import test from "node:test";
import assert from "node:assert/strict";
import {patternsReviewDeck as deck} from "../src/lib/public-sequences-and-sets-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("9.R mixed chapter review, original exam-style problems and exit checks",()=>{
  checkLesson(deck,[
    [13,9],[30,49],"8n-11",27,"No, it falls between positions 12 and 13","2/5,2/25",
    [21,24],"4n+1","4n+4",32,3,"n^2+3n",45,
    "3n^2-4","2n^3+3",89,"3/5",[42,28],"Multiply by 3 each time",
    "27/45|14/56|33/120",3,"21/250","Irrational because the gaps grow without bound","7/4",[5,6,7],2,
    [-3,-1,1,3],[5,6,10,15],[1,3],[2,5],4,"(−2, 5)|(0, 1)|(2, −3)",
    "A only|B only|Neither",12,3,[18,21,42],"C ∩ (A ∪ B)′",18,
    "5n+9",[49,1],9,"3n^2+3n",[7,384],"n^2+5n+4",[2,3],
    [900,215],"18/55","7/111","~0.5\\dot6~","62/99",
    [20,60],[33,6],[-1,1,3],[19,18],28,"B only|C only|B and C only",
    "28-6n","~\\sqrt{18}~|~\\pi/4~",18
  ],[1,7,14,20,27,33,39,46,51,57],[1,3,5,7,10,11,14,16,20,23,25,27,32,33,35,39,42,45,46,48,50,51,54,56,57,58,59],24);
  assert.deepEqual(deck.groups.filter(g=>g.title.startsWith("Exam-style")).map(g=>g.start),[39,46,51]);
  assert.equal(deck.fullLesson.filter(q=>q.format==="expression").length,10);
});
