import test from "node:test";
import assert from "node:assert/strict";
import {expandingBracketsDeck as deck} from "../src/lib/public-s7-expanding-brackets-deck";
import {checkLesson} from "./public-lesson-checks";
import {boxTerms,compareExpansion,twinAngles} from "../src/lib/public-s7-expanding-brackets-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Stage 7 · expand with signed constants and check counterexamples",()=>{
  checkLesson(deck,[
    "3x and 15","2x+8","5x+10","7x+42","4x+12","6x+6","6x+15","12x+8",
    "6x + 24","2(4x + 3) = 8x + 6","Both x and 7","2x + 12",
    "3x-12","8x-8","2x-18","35-5x","30-6x","8x-12",
    "24x+4","15x-20","30x+30","10x-35","28x-56","18-27x",
    "-x-6","8-x","-3x-12","-6x-10","8-4x","6x-14",
    "4x+4y","6x-3y","5x+10y+5","8x-6y-12","-18x+6y+12","-2x+y-4",
    "5x+14","7x-13","3x-3","10x",[26,26],
    "4x+36","12x+18","10x-15","-2x+10",
    "x = 1",[6,14],"21x+14","24-4x",
    "5x+35","6x+8","164-2x","4x + 12","5x+24","2x+6","x+2",
    "18x-12","-3x+21","7x+5"
  ],[1,9,13,19,25,31,37,42,46,50,57],[1,2,5,8,9,10,12,13,16,18,19,22,24,25,26,29,31,33,36,37,39,41,42,44,46,47,49,50,52,55,57,58,59],7);
});

test("Both products count even when a trial input masks an error",()=>{
  assert.equal(boxTerms([4,3,-2]).total,"12x−8");
  for(let k=-10;k<=10;k++){
    for(let a=-12;a<=12;a++)for(let b=-12;b<=12;b++){
      const result=boxTerms([k,a,b]);
      assert.equal(result.total,boxTerms([1,a*k,b*k]).total);
      const trial=compareExpansion([k,a,b,k*a+1,k*b,0]);
      assert.ok(trial.match&&!trial.equivalent);
      assert.equal(compareExpansion([k,a,b,k*a+1,k*b,1]).match,false);
    }
  }
  assert.ok(!assessExpression(deck.fullLesson[49],["5(x+7)"]).correct);
  assert.ok(assessExpression(deck.fullLesson[49],["35+5x"]).correct);
});
test("Each angle matches the drawn incline and the angle sum",()=>{
  for(let x=20;x<=65;x++)for(let extra=1;extra<=12;extra++){
    const {base,top,height,half}=twinAngles([x,extra]);
    assert.ok(height<=180.001&&half<=122&&top>0);
    assert.ok(Math.abs(Math.atan2(height,half)*180/Math.PI-base)<1e-8);
    assert.equal(top,180-2*x-2*extra);
  }
});
