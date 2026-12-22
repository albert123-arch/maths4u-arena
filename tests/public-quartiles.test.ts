import test from "node:test";
import assert from "node:assert/strict";
import {quartilesDeck as deck} from "../src/lib/public-quartiles-deck";
import {checkLesson} from "./public-lesson-checks";

import {nearestRank,oddLists,quarters,quartilesLabs as labs,tailSample} from "../src/lib/public-quartiles-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";
test("Quartile conventions and an explicit nearest-rank experiment",()=>{
  checkLesson(deck,[
    "4, 7, 8, 10",7.5,[11,18],10.5,[15,18.5,23],5,
    "75th",17,39,42,"30th|31st|35th",
    [13,5.5],32,"Median|Lower quartile|Interquartile range",5,
    10,[4,19],[5,17],3,"Whether the central observation was included in the halves",12,
    [3,7],[1,5],"5/6","Only eight of the twelve scores are strictly below 7",
    [9,8],[7.5,10.5],3,"A because its IQR is smaller","Time comparable deliveries across districts and times of day",
    1,[6,5],[9,9],8,"A has the smaller IQR|B has the smaller range|The medians agree",
    34,15,"A has a higher median and a wider middle half"
  ],[1,7,12,16,22,26,31,36],[1,3,5,6,7,8,10,12,14,15,16,18,20,22,24,25,26,28,30,31,33,35,36,37,38],6);
  assert.equal(publicLessonsFor("statistics-quartiles-and-spread")[0].id,deck.id);
  assert.equal(quarters(oddLists[0]).iqr,15);
  assert.equal(quarters(oddLists[0],true).iqr,12);
  assert.match(labs.qtRule.result([2,1,3]),/Q1 9 · median 12 · Q3 19.5/);
  assert.match(labs.qtTies.result([7,0]),/Count 8 of 12/);
  assert.match(labs.qtTies.result([7,1]),/Count 11 of 12/);
  for(let p=1;p<=100;p++){
    const r=nearestRank(20,p);
    assert.ok((r-1)*5<p&&p<=r*5);
  }
});
test("Moving endpoints can leave the IQR unchanged. Moving position four need not.",()=>{
  for(let lo=0;lo<=7;lo++)for(let hi=14;hi<=50;hi++){
    const u=quarters(tailSample([lo,hi,1,8]));
    assert.equal(u.range,hi-lo);
    assert.equal(u.iqr,5.5);
    assert.equal(u.q2,10);
    assert.equal(quarters(tailSample([lo,hi,1,9])).iqr,5);
  }
});
