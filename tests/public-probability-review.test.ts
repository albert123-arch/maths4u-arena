import test from "node:test";
import assert from "node:assert/strict";
import {probabilityReviewDeck as deck} from "../src/lib/public-probability-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("8.R probability review includes every model family, 31 mixed and 14 original exam-style tasks, then three exit checks",()=>{
  checkLesson(deck,[
    "0|7/8|100%","3/5","3/8","1/7","The physical sectors have equal areas but the labels occur different numbers of times","2/9",
    "9/25","7/20",84,"B",96,"A larger sample can still depart from the model",
    "7/200","41/60","17/22",[235,15],"24/25","7/18,11/18",
    "18,1/6","1/9","3/10","1/3","2/5","11/36,1/36",32,
    "31/45","19/26","The events are independent and can occur together","12/25","Nine discs remain and the dot count depends on the first result","49/50",
    "35,7/24","24,54,39/100",16,"47/50,799","The recorded counts total two more than the number of spins",15,[3,5,2],
    "3/20,24","8|3","1/6","54/125","2/9","5/16","9/20,108",
    "13/20","5/12","2/25"
  ],[1,7,13,19,26,32,39,46],[1,3,5,7,8,12,13,16,18,19,22,24,26,28,31,32,35,37,39,42,45,46,47,48],18);
  assert.deepEqual(deck.groups.filter(g=>g.title.startsWith("Exam-style")).map(g=>g.start),[32,39]);
  assert.equal(new Set(deck.groups.map(g=>g.reading)).size,5);
  const products=Array.from({length:24},(_,i)=>(1+Math.floor(i/4))*(1+i%4));
  const q=deck.fullLesson[39];
  assert.deepEqual(q.choices!.filter(p=>products.filter(n=>n===Number(p)).length===2),q.answer.split("|"));
});
