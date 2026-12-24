import test from "node:test";
import assert from "node:assert/strict";
import {contextFunctionsDeck as deck} from "../src/lib/public-s7-functions-deck";
import {checkLesson} from "./public-lesson-checks";
import {contextRows,sideRule,stories} from "../src/lib/public-s7-functions-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Translate situations into rules with a constant difference or a constant rate",()=>{
  checkLesson(deck,[
    [-3,4],[-2,-2],[-4,5,0],
    [2,7,12],[-12,0,8],[9,-6],[4,2,0,-2],[-4,1,9],[4,14,-4],[-4,14,-9],[9,12,3],
    "Distance from a gate on an out-and-back walk|Height of a raised platform above the floor","Length in metres and the same length in centimetres|Time and volume collected from an empty start at constant flow",
    [14,17,5],[24,56,12],"7x",[72,132,15],[12,23],[2,6,11],[16,24,1.5],[15,25,31],"x+9","x-11",[3,15,9],"Multiply the group count by three|Four groups give twelve metal tokens|The output increases by three per new group","3x",
    [-2,17,-6],[30,63,62],[-1,13,-2],[13,38,37],[17,20,3],"x+3","x-8",
    [6,12,18],[21,27,6],"Every input is tripled|One extra unit per side adds three to the perimeter|A perimeter of 30 means a side of 10","3s","(3, 7)|(8, 12)|(12, 16)","x+6","Length divided by width is 4|Doubling the width doubles the length","5w","8x","A width of 8 gives length 11|A length of 10 gives width 7|Both sides increase by the same amount when the width grows","The addition rule predicts 10|The multiplication rule predicts 12|The two predictions differ by 2","5, 6, 7|−2, −1, 0|1, 2, 3","y = −3x","(4, 12)",
    [5,45,14],"12n",[108,16,18],"h/6",[3,14,7.5],[60,150,25],[20,14,3],"(1, 6), (2, 6), (3, 6)|(1, 3), (2, 2), (3, 1)",
    "x+7",[9,63,15],[18,30,0]
  ],[1,4,12,14,27,34,48,56],[1,3,4,7,9,11,12,13,14,16,18,21,23,26,27,31,33,34,37,38,41,44,47,48,49,52,54,55,56,57,58],6);
});

test("The step in the outputs distinguishes some rules that agree at one input",()=>{
  for(let x=-15;x<=50;x++)for(let k=-12;k<=20;k++){
    const sums=contextRows([x,k,0]),products=contextRows([x,k,1]);
    assert.deepEqual(sums.map(row=>row.output-row.input),[k,k,k]);
    assert.equal(products[2].output-products[0].output,2*k);
    assert.equal(products[1].output,k*x);
  }
  for(let x=1;x<=16;x++)for(let k=1;k<=10;k++){
    assert.equal(sideRule([x,k,0]).area,x*k);
    assert.equal(sideRule([x,k,1]).perimeter,4*x+2*k);
    assert.equal(sideRule([x,k,2]).other/x,k);
  }
  assert.deepEqual(stories[0].slice(2,5),[4,4,4]);
  assert.ok(stories[2].every((v,i)=>i===v));
  const kits=deck.fullLesson[50];
  assert.ok(assessExpression(kits,["2h/12"]).correct);
  assert.ok(!assessExpression(kits,["6h"]).correct);
});
