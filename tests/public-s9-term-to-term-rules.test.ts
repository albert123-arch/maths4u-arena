import test from "node:test";
import assert from "node:assert/strict";
import {step9Deck as deck} from "../src/lib/public-s9-term-to-term-rules-deck";
import {checkLesson} from "./public-lesson-checks";
import {termSteps9,priorTerm9} from "../src/lib/public-s9-term-to-term-rules-tools";

test("Stage 9 compares feedback, positions and inverse branches",()=>{
  checkLesson(deck,[
    65,"Term-to-term",5,"Multiply n by 5 and add 1",[35,48],33,37,
    [-3,-9],5.5,3,63,"0",11,7,14,[-7,7],-3,0,
    11,-5,4,28,9,[2,38],
    7,-8,[20,30]
  ],[1,8,19,25],[1,2,4,5,6,7,8,10,11,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27],5);
});

test("the plot follows growing steps and stops before displaying unsafe powers",()=>{
  assert.deepEqual(termSteps9([3,1,5,6,3]).terms,[3,8,15,24,35,48]);
  assert.deepEqual(termSteps9([2,2,2,3,0]).terms,[2,6,38]);
  assert.deepEqual(termSteps9([2,2,2,3,1]).terms,[3,6,11]);
  assert.match(termSteps9([50,3,10,10,0]).report,/beyond display limit/);
  for(let power=2;power<=3;power++)for(let x=-8;x<=8;x++){
    const result=priorTerm9([x**power+4,4,power]);
    assert.equal(result.values.length,power===3||!x?1:2);
    assert.ok(result.values.some(z=>Math.abs(x-z)<1e-8));
  }
  assert.deepEqual(priorTerm9([2,4,2]).values,[]);
});
