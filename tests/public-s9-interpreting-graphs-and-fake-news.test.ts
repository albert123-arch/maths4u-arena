import test from "node:test";
import assert from "node:assert/strict";
import {graphNews9Deck as deck} from "../src/lib/public-s9-interpreting-graphs-and-fake-news-deck";
import {checkLesson} from "./public-lesson-checks";
import {carShares9,newsBars9,newsPoll9,newsSeries9} from "../src/lib/public-s9-interpreting-graphs-and-fake-news-tools";

test("Evidence, chart repairs, short surveys and matching age groups",()=>{
  checkLesson(deck,[
    20,3,20,1.2,"May sales rose by 20 kits compared with April","Perfect positive","Weekly customer count at each shop",
    4,16,2,60,45,18,15,50,2.5,"Yes share by group, with 60 replies in A and 120 in B",
    "Age group and whole journey on foot, yes or other","Draw randomly from complete lists in each age group",[12,21],[40,30],"The younger pilot group had a higher walking share",12,
    77,7,[5,6],12.5,25,"50,1/7",
    [100,160],"The books were sorted by length, with no publication dates",26,19,7,"Fleet A",[20,25],5,
    [4,1.25],60,"Orders peaked in week 4 and ended above week 1"
  ],[1,8,18,24,30,38],[1,2,3,5,7,8,10,11,13,15,17,18,19,20,21,22,23,24,26,27,28,29,30,31,33,35,37,38,39,40],6);
});

test("Changing a baseline cannot change counts and a matched comparison reverses the pooled ranking",()=>{
  for(let base=0;base<200;base++)assert.equal(newsBars9([100,120,base]).change,20);
  assert.equal(newsBars9([100,120,90]).ratio,3);
  assert.equal(newsPoll9([36,24,54,66]).pooled,50);
  assert.equal(newsSeries9([2,1,6]).change,10);
  assert.equal(newsSeries9([2,6,4]).change,-30);
  assert.deepEqual(carShares9([20,80]).map(g=>g.combined),[26,19]);
  for(let n=0;n<=100;n+=5){
    const [a,b]=carShares9([n,n]);
    assert.equal(b.combined-a.combined,5);
  }
});
