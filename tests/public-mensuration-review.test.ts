import test from "node:test";
import assert from "node:assert/strict";
import {mensurationReviewDeck as deck} from "../src/lib/public-mensuration-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("7.R original mixed, exam-style and exit tasks for all three sections",()=>{
  checkLesson(deck,[
    [25,125],"0.24 m²|240 000 mm²","No · height 15 m",204,[228,627],
    [85,34],"19.79","0.16",3,"6π − 12",
    [9,27,11],8,"E|F","A top left|D top right",
    7.5,640,250,1,"Volume",
    [260,400],12,"1024/3",280,[2,8],
    [180,67],[96,392],[24,17],"63/200",7.7,"485/512",
    625,"A","104,464/3"
  ],[1,6,11,15,20,25,31],[1,3,5,6,8,10,11,13,15,17,19,20,22,24,25,26,27,28,30,31,32,33],18);
  assert.equal(deck.fullLesson.slice(0,24).length,24);
  assert.equal(deck.groups.at(-2)?.title,"Exam-style problems");
});
test("Review checks conversion factors, inconsistent measurements and similar solids",()=>{
  assert.equal(2400*100,240000);
  const height=77-27-15-20;
  assert.equal(height,15);
  assert.notEqual((27-15)**2+height**2,20**2);
  assert.equal((24**3-9**3)*512,485*24**3);
  assert.equal(3*16*7+2*4**3,464);
});
