import test from "node:test";
import assert from "node:assert/strict";
import {numberPropertiesDeck as deck} from "../src/lib/public-s7-number-properties-deck";
import {checkLesson} from "./public-lesson-checks";
import {boardEvidence,pairBoard,pairTests,propertyLetter} from "../src/lib/public-s7-number-properties-tools";

test("Stage 7 project · distinguish a possible match from a forced placement",()=>{
  checkLesson(deck,[
    "F",
    "C then B",
    [2,9,8],
    "D",
    "E A C / D F I / B H G",
    "A",[144,12,0],2
  ],[1,2,3,4,5,6],[1,2,3,4,5,6,7,8],3);
});

test("The original grid has one complete assignment and the exit substitution gives exactly two",()=>{
  const candidates=pairBoard.map(([a,b])=>pairTests(a,b).map((ok,i)=>ok?propertyLetter(i):"").join(""));
  assert.deepEqual(candidates,["EGH","AB","CF","DEGH","F","GHI","BC","CGH","AG"]);
  const solutions=(cells:string[],word=""):string[]=>word.length===cells.length?[word]:
    [...cells[word.length]].filter(x=>!word.includes(x)).flatMap(x=>solutions(cells,word+x));
  assert.deepEqual(solutions(candidates),["EACDFIBHG"]);
  candidates[0]=candidates[3];
  assert.deepEqual(solutions(candidates),["DACEFIBHG","EACDFIBHG"]);
  for(let cell=1;cell<=9;cell++)for(let rule=1;rule<=9;rule++){
    const [a,b]=pairBoard[cell-1];
    assert.equal(boardEvidence(cell,rule).includes(" fits"),pairTests(a,b)[rule-1]);
  }
});
