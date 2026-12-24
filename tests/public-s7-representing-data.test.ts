import test from "node:test";
import assert from "node:assert/strict";
import {representDataDeck as deck} from "../src/lib/public-s7-representing-data-deck";
import {checkLesson} from "./public-lesson-checks";
import {samplePairs,waitingTimes} from "../src/lib/public-s7-representing-data-tools";

test("Stage 7 chooses displays and checks grouped counts, time records and scatter plots",()=>{
  checkLesson(deck,[
    "A bar chart with a gap between categories","A scatter graph with one point for each pupil","A waffle diagram","A line graph with days in order","One household's two readings","A two-way table with totals","Dual bar chart","(3, 9)","Compound bar chart","Pie chart",
    "Discrete numerical",2,"Number of courts","Continuous numerical","Third group","Touching, since the intervals meet",3,5,2,2,[18,8,6],[1,2,3],"A tally beside each colour, then a frequency column",
    12,[6,15],"Hits generally rise, with some exceptions.",12,[3,10,8],8,"The depth changed at a constant rate all day.",
    "Choose your single favourite format.",32,108,[9,45,5],"Class A","The total responses for each chart","A Venn diagram with an overlap","Higher temperatures tend to go with fewer heater hours.","Locker number gives no clear guide to travel time here.","The estimate lies outside the data and exceeds the possible score.",
    "A line graph in time order",5,[6,15,1]
  ],[1,11,24,31,41],[1,2,3,4,5,6,8,10,11,13,14,16,17,18,20,21,22,24,25,26,27,28,30,31,32,34,36,38,39,40,41,42,43],8);
});

test("every wait goes into one interval and paired points retain their order",()=>{
  for(let n=1;n<=18;n++){
    const fine=waitingTimes([0,n]),wide=waitingTimes([1,n]);
    assert.equal(fine.counts.reduce((a,b)=>a+b),n);
    wide.counts.forEach((f,i)=>assert.equal(f,fine.counts[i*2]+fine.counts[i*2+1]));
  }
  assert.deepEqual(waitingTimes([1,18]).counts,[3,5,4,4,2]);
  assert.deepEqual(samplePairs(2)[5],[6,15]);
  assert.deepEqual(samplePairs(1)[2],[3,10]);
});
