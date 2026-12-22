import test from "node:test";
import assert from "node:assert/strict";
import {averagesDeck as deck} from "../src/lib/public-averages-deck";
import {checkLesson} from "./public-lesson-checks";

import {averagesLabs as labs,central,extreme,missing,pool} from "../src/lib/public-averages-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";
test("Choose an average, investigate a change and recover the totals",()=>{
  checkLesson(deck,[
    7,4,3.6,"81/5",-1,"Total height|Number of bars|Mean height",
    9,8.5,8,4,[2,7],"There is no mode",[5,5,2],
    "Cycle","Swim|Run","Mean",21,2.1,[18,14,21],
    [5,5],20,[5,5],"It stays near the cluster of four small counts",5,4,"Include the verified bill",[4,6],
    7.6,3,12,8.4,4.5,8,"4|9.2|20",6,
    [4,3,3],8,[9,12],-3,9,3,"2, 2, 4, 5, 7",
    15,14,"It would require 21, above the limit",21,
    9,25.5,"Equal group sizes|Identical group means",22,
    12,20,13
  ],[1,7,14,20,28,36,43,47,51],[1,3,6,7,8,10,12,14,16,18,20,23,26,28,31,34,36,38,41,43,45,46,47,48,50,51,52,53],8);
  assert.ok(publicLessonsFor("statistics-averages-and-range").some(d=>d.id===deck.id));
  assert.match(labs.avStem.result([14,1]),/1.8 · modes 1.4 and 2.1/);
  assert.match(labs.avOrder.result([1,2,3,4,5,-1,0]),/mean 3 · median 3 · no mode/i);
  assert.match(labs.avOrder.result([6,14,3,9,12,8,1]),/median 8.5/);
  assert.match(labs.avVotes.result([0,0,0]),/No votes/);
  assert.deepEqual(central([8,2,7,8,2]).modes,[2,8]);
  assert.equal(missing(5,17,16),21);
});
test("The extreme can change the mean without changing the median. Pooled means use both counts.",()=>{
  for(let v=0;v<=80;v++){
    const {middle,mean,modes}=central(extreme(v));
    assert.equal(middle,5);
    assert.equal(mean,(20+v)/5);
    assert.equal(modes.length,v===4||v===6?2:1);
  }
  for(let n=1;n<=40;n++)for(let m=1;m<=40;m++){
    const {mean}=pool([n,12,m,18]);
    assert.equal(mean===15,n===m);
    assert.ok(mean>12&&mean<18);
    assert.equal(pool([m,18,n,12]).mean,mean);
  }
});
