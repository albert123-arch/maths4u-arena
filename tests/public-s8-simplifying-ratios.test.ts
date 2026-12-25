import test from "node:test";
import assert from "node:assert/strict";
import {simplifyRatios8Deck as deck} from "../src/lib/public-s8-simplifying-ratios-deck";
import {checkLesson} from "./public-lesson-checks";
import {assess} from "../src/lib/public-number-tools";
import {splitParts8,matchUnits8} from "../src/lib/public-s8-simplifying-ratios-tools";

test("Stage 8 simplifying and comparing ratios including readiness and similar rectangles",()=>{
  checkLesson(deck,[
    [8,12],[2,3],[2,3],[4,1],[1,5],[7,5],[7,12],[36,54],
    [135,90],[45,90],[720,480],[375,1250],[60,42],[84,126],
    [3,5],[2,3],[3,5],[1,1],[8,5],[5,7],[2,3],[7,11],[49,50],[6,1],[3,1],
    [2,3,5],[4,3,2],[12,18,25],[3,1,4],[6,10,15],[2,3,2],[7,4,9],[3,4,7],[5,3,2],[4,10,15],[18,5],[24,30],"Divide all three by 3",[3,14],
    "4 to 3","Convert both masses to the same unit",[20,7],[6,25],[2,3],[3,5],[12,5],[2,5],[10,7],[3,8],[12,5],[1,4],[7,3],[4,15],[5,8],[3,5],[10,3],
    "12 and 21",[5,8],[21,20],[28,27],[80,75],3.5,"B",[14,14],"No, the cross-products differ",
    [3,4],[3,8],[2,5],[25,2],[4,7,11],[3,5],[5,6],[4,5,3],"Multiply both original terms by 100",21,[3,7],
    "Divide all three by the same positive number","The first as a fraction of the second","A straight line through the origin",[3,2],
    [4,6,5],[21,32],[36,48]
  ],[1,9,15,26,40,57,66,77,81],[1,2,3,5,7,8,9,10,12,14,15,16,18,20,23,25,26,28,30,34,36,38,40,41,42,46,50,53,56,57,59,60,62,65,66,68,70,73,75,76,77,79,80,81,82,83],6);
});

test("Only factors of all terms produce whole groups",()=>{
  assert.equal(splitParts8([24,36,50,12]).valid,false);
  assert.equal(splitParts8([6,10,15,2]).divisor,1);
  for(let a=1;a<=30;a++)for(let b=1;b<=30;b++)for(const c of [0,7,12,25]){
    const {parts,divisor,list}=splitParts8([a,b,c,1]);
    assert.deepEqual(parts.map(x=>x*divisor),list);
    assert.equal(divisor,Array.from({length:a},(_,i)=>a-i).find(n=>list.every(x=>x%n===0)));
  }
  assert.equal(assess(deck.fullLesson[2],["14","21"]).correct,false);
});
test("The unit model uses exact hundredths and respects the requested order",()=>{
  assert.deepEqual(matchUnits8([.35,49,1,0]).parts,[3,7]);
  assert.deepEqual(matchUnits8([.35,49,1,1]).parts,[7,3]);
  assert.deepEqual(matchUnits8([.01,1,4,0]).parts,[6,25]);
  for(const i of [41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,75,81]){
    const card=deck.fullLesson[i];
    assert.equal(matchUnits8(card.seed).parts.join(","),card.answer);
  }
});
