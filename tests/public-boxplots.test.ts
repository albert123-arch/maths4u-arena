import test from "node:test";
import assert from "node:assert/strict";
import {boxplotsDeck as deck} from "../src/lib/public-boxplots-deck";
import {checkLesson} from "./public-lesson-checks";

import {batches,boxplotsLabs as labs,five,trials,twins} from "../src/lib/public-boxplots-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";

test("Linear scales, widths, comparison and target judgements",()=>{
  checkLesson(deck,[
    11,[10,23],3,57.5,[23,10],
    11,[6,16],[3,9],"6, 8, 11, 17, 24","Both",
    "Range|Median|IQR",0.8,"It can lie between two scores",
    2,[6,8],8,"B only","A has a lower median|B has a smaller range",
    "Median|Midpoint of the extremes","2/3","The two sample sizes",[23,8],14,
    "Team B",11,"Every sampled B repair met 13 h",[14,10],
    [4,5],30,12,"Number finished within 7 min",
    [6,13],[11,9],"A then B"
  ],[1,6,11,14,19,24,28,32],[1,2,4,5,6,7,9,10,11,13,14,15,18,19,21,24,26,28,31,32,33,34],5);
  for(const key of ["statistics-quartiles-and-spread","statistics-averages-and-range"])
    assert.ok(publicLessonsFor(key).some(l=>l.id===deck.id));
  assert.deepEqual(batches.map(five),[[3,6,11,16,25],[6,8,11,17,24],[2,2,6.5,9,9]]);
  for(let i=0;i<=30;i++){
    assert.ok(labs.bpProbe.result([2,i,1]).startsWith("Ruler "+(50+i/2)+" ·"));
    assert.ok(labs.bpProbe.result([3,i,0]).startsWith("Ruler "+(i-15)+" ·"));
  }
});
test("Identical summaries need not give identical means or service rates",()=>{
  assert.deepEqual(five(twins[0]),five(twins[1]));
  assert.match(labs.bpTwin.result([0,1]),/mean 10.5$/);
  assert.match(labs.bpTwin.result([1,1]),/mean 11.3$/);
  for(const sample of trials)assert.deepEqual(five(sample),[2,5,9,15,19]);
  for(let i=0;i<2;i++)for(let t=0;t<=20;t++){
    const expected=trials[i].findIndex(v=>v>t);
    assert.ok(labs.bpStandard.result([t,i,1]).startsWith("Within limit "+(expected<0?10:expected)+" of 10"));
  }
});
