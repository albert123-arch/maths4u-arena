import test from "node:test";
import assert from "node:assert/strict";
import {trialRecordsDeck as deck} from "../src/lib/public-s7-experimental-probabilities-deck";
import {checkLesson} from "./public-lesson-checks";
import {mysteryBag,digitLog} from "../src/lib/public-s7-experimental-probabilities-tools";

test("Pool experiments and compare short and long records with a known model",()=>{
  checkLesson(deck,[
    "Use the same drop height and surface|Record either end as a hit|Count side landings as trials too","29,11/40,27.5",[25,0.32,0.68],[5,10,0.5],"6,15,3/5","17,13,17/30",
    "2/5,3/5,20",[66,0.175,0.825],[60,56,4],[18,102,85],[40,24,60],[20,20,0.5],[40,10,13],"1/25,16,384",[3,14,28],
    [0.8,0.4,0.5],"The win fraction is 9/20|The team avoided defeat in 60% of the matches|The next result remains uncertain","Visitors using other gates may be missed|Time of day could affect the result|Observing every gate over several times could improve the estimate",[1,0.375,0.5],[60,60,115],"4/5,3/20,1/20","The overlap is four days|The count for sunny or windy is 18|The observed fraction for neither is 2/5",
    [1,0.6,0.5],"3/8,13/40,1/20","The observed frequency of six is zero|A fair die can give this record|A longer well-controlled test could give more evidence","1/3,40,3/8",[0.275,0.32,0.025,0.02],[7,0.7,0.06],
    "Draw without looking|Put each counter back and mix|Record a prediction before looking inside",[0,0.6,0.4],[0.24,0.45,0.31,39],[4,5,1],"1/5,1/2,3/10,100",[0.5,0.52,0.504,0.004],
    [3,0.3,0.1],"3/11,1/3,4",[0.25,0.18,4],[10,14,4],"The latest digit was a miss|The cumulative hit count stayed unchanged|At least one earlier digit was a hit","The digits of pi in these positions are fixed|Changing a simulation run can change a count|A count in 100 positions cannot prove a pattern for all later digits","2,10,1/10",
    "3/8,20,30",[21,30,70],[0.9,0.5,20]
  ],[1,7,16,23,29,35,42],[1,2,4,6,7,9,11,13,15,16,17,18,20,22,23,24,25,28,29,30,31,33,34,35,36,38,40,41,42,43,44],8);
});

test("Extending any mystery bag run preserves the prefix and all trial counts",()=>{
  for(let bag=1;bag<=4;bag++)for(let run=1;run<=100;run++){
    const full=mysteryBag([bag,run,500]);
    for(const n of [1,10,100,500]){
      const {record,counts}=mysteryBag([bag,run,n]);
      assert.deepEqual(record,full.record.slice(0,n));
      assert.deepEqual(counts,[0,1,2].map(i=>record.filter(x=>x===i).length));
      assert.equal(counts.reduce((s,x)=>s+x,0),n);
    }
  }
  assert.deepEqual(mysteryBag([1,8,10]).counts,[0,6,4]);
  assert.deepEqual(mysteryBag([1,8,100]).counts,[24,45,31]);
  assert.deepEqual([10,100,500].map(n=>mysteryBag([1,3,n]).counts[1]),[5,52,252]);
  assert.deepEqual([10,12,20,50,100].map(n=>digitLog([4,n,7,0]).hits),[3,4,5,9,14]);
  assert.deepEqual([20,100].map(n=>digitLog([4,n,7,1]).hits),[2,10]);
  for(const pi of [0,1]){
    const records=Array.from({length:10},(_,i)=>digitLog([i,100,7,pi]));
    for(let j=0;j<100;j++)assert.equal(records.reduce((s,r)=>s+r.totals[j],0),j+1);
  }
});
