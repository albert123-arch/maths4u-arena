import test from "node:test";
import assert from "node:assert/strict";
import {statisticsReviewDeck as deck} from "../src/lib/public-statistics-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {scoreCounts} from "../src/lib/public-charts-tools";
import {assess} from "../src/lib/public-number-tools";
import {times,stems} from "../src/lib/public-organising-tools";

test("4.R all chapter review and challenge answers, including the exact ratio",()=>{
  checkLesson(deck,[
    "Route code","Race time|Distance","Two proposals are combined",60,7,
    6,32,25,30,[28,30],
    [3,6,3],5,[2,6],9,2,
    2,[4,4],25,15.31,"The total number of waits",
    [32,3.2],2,10,0.5,4,
    [2.5,3.75,1.25],6,"It halves",[2.25,162],32.4,
    "2,7/6","Start both bars at zero",36,4,"B has a larger yes share",
    5,[17.5,16.5],40,24,"The range is 12|Exactly three days exceed 15",
    5,30,175,
    12,[36,24],24,
    "Choose randomly from a complete register",2.4,55
  ],[1,6,11,16,21,26,31,36,41,44,47],[2,4,5,7,9,11,13,15,16,19,21,22,25,26,29,31,34,37,39,41,43,44,45,46,47,48,49],22);
  const q=deck.fullLesson[30];
  assert.ok(assess(q,["16/8","56/48"]).correct);
  assert.ok(!assess(q,["2","1.17"]).correct);
});

test("grouped estimate and facing stems recover the intended statistics",()=>{
  assert.equal(times.filter(n=>n===10).length,2);
  assert.deepEqual(times.reduce((counts,n)=>{counts[Math.floor(n/5)]++;return counts;},[0,0,0,0,0,0]),[1,3,4,4,2,2]);
  const mean=times.reduce((sum,n)=>sum+Math.floor(n/5)*5+2.5,0)/times.length;
  assert.equal(mean.toFixed(2),"15.31");
  const [a,b]=stems.map(v=>[...v].sort((x,y)=>x-y));
  assert.equal((b[4]+b[5]-a[5]-a[6])/2,0.5);
  assert.equal(b[9]-b[0]-(a[11]-a[0]),4);
  assert.equal([...a,...b].filter(v=>20<=v&&v<30).length,10);
});

test("recover an axis and check the sector difference after a recount",()=>{
  for(let n=1;n<=8;n++){
    const f=scoreCounts(n);
    assert.equal(f.reduce((a,b)=>a+b),16*n);
    assert.equal(f.reduce((sum,k,score)=>sum+k*score,0),35*n);
  }
  assert.deepEqual(scoreCounts(5),[5,15,30,20,10]);
  const matches:number[][]=[];
  for(let a=0;a<=90;a++)for(let b=0;b<=90-a;b++){
    if((90-a-b)*4===120&&(a-b)*4===48)matches.push([a,b]);
  }
  assert.deepEqual(matches,[[36,24]]);
  const [[a,b]]=matches;
  assert.equal(((a-3)-(b+3))*4,24);
});
