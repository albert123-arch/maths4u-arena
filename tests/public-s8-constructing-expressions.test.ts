import test from "node:test";
import assert from "node:assert/strict";
import {buildExpressionsDeck as deck} from "../src/lib/public-s8-constructing-expressions-deck";
import {checkLesson} from "./public-lesson-checks";
import {routeSteps,measureFrame,buildExpressionsLabs} from "../src/lib/public-s8-constructing-expressions-tools";

test("Stage 8 operations, fractional coefficients and price rules",()=>{
  checkLesson(deck,[
    "x+17","9s",[5,-8,22],"11x","5p+6","6x+15","12x-8",[21,7],[36,9],[-12,-2],[-15,-3],"x ≤ 13",
    "T",[14,29],"4n + 1 = 21","4k+12","p-9","40-x",[56,7],"2x + 9",
    "3(x-7)","3x-7","32-5x","8(n+3)",[12,26],"(y+12)/2","y/2+12","(m-9)/4","(2t+5)/3",[9,15],
    [20,4],[-8,-4],[36,12],[24,6],[-24,-4],[30,6],"Add eight, then divide the result by five",[9,18],"48-3h","7(t-2)","7t-2","(6n+12)/4",[56,68],
    "3x/4 + 5",[11,29],[10,17],"3r/5","n/3+4","(n+4)/3","3a/4+1","2(b-6)/3","Two less than three fifths of x","2x/3 + 4","Both 0 and 8","3c/5","7w/2","3w^2/4","Area in square centimetres","3w+6",
    "2x+4","6x+3y","8x+2y+5","5(x+2)","5s/2+6","4p-13",[26,29],[32,40],[14,60],[32,128],"An extra two credits on each x item","Start with 60 and spend four per visit for n visits",
    "3(x+7)/4","12w/5","2x+7y+9"
  ],[1,13,21,31,44,60,72],[1,3,6,9,12,13,15,17,19,20,21,23,25,26,28,30,31,34,37,38,41,43,44,46,48,52,54,56,57,60,62,64,66,68,70,71,72,73,74],6);
});

test("operation order, geometry and charge scope",()=>{
  for(let x=-10;x<=10;x++)for(const [i,y] of [(3*x+5)/2,3*(x+5)/2,3*x/2+5,5-3*x/2].entries()){
    assert.equal(routeSteps([x,3,5,2,i]).output,y);
  }
  const frame=measureFrame([16,3,4,2]);
  assert.deepEqual([frame.h,frame.perimeter,frame.area],[14,60,224]);
  for(const [i,total] of [29,47,35].entries())assert.ok(buildExpressionsLabs.s8Costs.result([6,2,3,4,3,i]).endsWith("total "+total));
});
