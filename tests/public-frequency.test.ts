import test from "node:test";
import assert from "node:assert/strict";
import {frequencyDeck as deck} from "../src/lib/public-frequency-deck";
import {checkLesson} from "./public-lesson-checks";

import {frequencyLabs as labs,frequencyRows,records} from "../src/lib/public-frequency-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";
test("Frequency data, missing counts, records and split stems",()=>{
  checkLesson(deck,[
    20,14,35,1.75,[2,8],2,
    [10,11],[6,10],12.5,10,10,[9,10],[5,15],"100 ÷ 10",
    5,6,4,1.5,"No, the equation gives a non-integer frequency",[2,4],
    3,"Count rises by 1 and sum stays fixed",[2,3,2],34,2.125,[2,3],"The frequency count fits but the product total is 33",
    [15,10],1.8,2.5,2.12,[4,3],"More members belong to the lower-mean group",
    13,26,21,[21,3],23,[2.1,2.6],[14,21],
    "Second row of stem 4, leaf 5",16,43.5,[35,55],27,4.35,"Mean|Median|Mode or modes|Range",
    1.5,7.5,[2.1,3]
  ],[1,7,15,21,28,34,41,48],[1,3,5,7,9,12,14,15,17,20,21,24,27,28,31,33,34,36,38,40,41,43,46,48,49,50],7);
  assert.ok(publicLessonsFor("statistics-frequency-tables").some(item=>item.id===deck.id));
  for(let i=0;i<=records.length;i++){
    const {sum,n}=frequencyRows("frqFeed",[i,0]);
    assert.equal(sum,records.slice(0,i).reduce((a,b)=>a+b,0));
    assert.equal(n,i);
  }
  assert.match(labs.frqRows.result([0,0,0,0,0,1]),/Empty table/);
  assert.match(labs.frqTrial.result([3,4,2,2,4,2]),/target met/);
  assert.match(labs.frqTeams.result([3,1]),/mean 53\/25/);
  assert.match(labs.frqStems.result([14,1,1]),/modes 1.4 and 2.1/);
  assert.match(labs.frqSplit.result([1,1,1]),/median 4.35/);
});
test("Rank intervals include both middle observations even across empty rows",()=>{
  for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)for(let c=0;c<=6;c++){
    const counts=[0,a,b,0,c];
    const values=counts.flatMap((n,i)=>Array(n).fill(5*i));
    const {middle,n,rows}=frequencyRows("frqRanks",counts);
    assert.equal(n,values.length);
    assert.equal(middle,n?(values[Math.floor((n-1)/2)]+values[Math.floor(n/2)])/2:null);
    for(const row of rows)assert.equal(row.hit,values.length>0&&[values[Math.floor((n-1)/2)],values[Math.floor(n/2)]].includes(row.x));
  }
});
