import test from "node:test";
import {lowerBook} from "../src/lib/public-lower-lessons";
import assert from "node:assert/strict";
import {dataSampling9Deck as deck} from "../src/lib/public-s9-data-collection-and-sampling-deck";
import {checkLesson} from "./public-lesson-checks";
import {bookDraw9,journeyTrial9,pilotMinutes9} from "../src/lib/public-s9-data-collection-and-sampling-tools";

test("Plan a statistical enquiry and improve a trial form",()=>{
  checkLesson(deck,[
    "Do sampled fiction pages have fewer words on average than sampled information pages?","Which format did you use most last month?","Complete loan records for the term","Categorical","Continuous","Shelf category|Word count for each sampled page",
    "How would you rate the new reading space?","Two opinions share one answer",0,
    [9,6],0,[6,58],52,18,"Draw ten well-mixed identical slips with different IDs, without replacement.",
    46,"Draw from a list of the whole year.|Follow up sampled learners who were absent.","Time each journey to the nearest second.",
    3,3,[3,4,5],7,"Specify the start, end and unit.","Do response rates differ by travel mode?",
    "Discrete",8,"Third"
  ],[1,7,10,16,19,25],[1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27],7);
});

test("Book draws have no duplicates. Proportions and all twelve pilot responses are accounted for",()=>{
  for(let method=1;method<=4;method++)for(let groups=1;groups<=4;groups++)for(let trial=1;trial<=24;trial++){
    const r=bookDraw9([method,groups,trial]);
    assert.equal(r.picked.length,5*groups);
    assert.equal(new Set(r.picked).size,5*groups);
    assert.ok(r.picked.every(i=>i>=1&&i<=60));
    if(method===4)assert.equal(r.fiction,3*groups);
    if(method===2)assert.equal(r.picked[1]-r.picked[0],12/groups);
  }
  for(let width=5;width<=20;width++){
    const hits=pilotMinutes9.filter(t=>t===width||t===2*width).length;
    assert.equal(journeyTrial9([1,width]).twice,hits);
    assert.equal(journeyTrial9([2,width]).missed,hits);
    const final=journeyTrial9([3,width]);
    assert.equal(final.missed+final.twice,0);
    assert.equal(final.totals.reduce((a,b)=>a+b),12);
  }
});

test("Lower Secondary chapters open exactly once at their first listed lesson, including the investigation introduction",()=>{
  for(const stage of [7,8,9] as const){
    const {chapterStarts,course}=lowerBook(stage);
    const chapters=[...new Set(course.map(c=>c.section.split(".")[0]))];
    assert.deepEqual(chapterStarts,chapters.map(n=>course.find(item=>item.section.startsWith(n+"."))));
    if(stage!==9)assert.deepEqual(chapterStarts,course.filter(c=>c.section.endsWith(".1")));
    else assert.equal(chapterStarts[2].section,"3.0");
  }
});
