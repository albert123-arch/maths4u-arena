import test from "node:test";
import assert from "node:assert/strict";
import {finalStructuredDeck as deck} from "../src/lib/public-units-4-6-structured-questions-deck";
import {checkLesson} from "./public-lesson-checks";
import {drive,limitsOfTriangle,spring,twoBlue} from "../src/lib/public-units-4-6-structured-questions-tools";
import {assess} from "../src/lib/public-number-tools";

test("Structured questions for Units 4–6 preserve the full route and a focused hour",()=>{
  checkLesson(deck,[
    [5.5,6.5],20.625,114.5,"9.30",
    "(-1, 1)",[-1,5],[-1,3],
    "F = 2x",0.01,0.81,"Force doubles|Energy quadruples","11 cm","17/11",
    [112,85],"Opposite angles in a cyclic quadrilateral sum to 180°",[30,100],"DCE",
    "y = x and x + y = 4",[2,2],"(0, 4)|(1, 2)|(2, 2)",
    "4/(n + 4)","3/(n + 3)","(n + 4)(n + 3) = 72",[5,9],6,
    [45,60,75],[22,264],
    "T pays 0.80 B more",[8.5,248],[40,280],"3/40,60",
    "x = 1","(1, 4)",
    [-5,-9,-5],"Opens up with minimum (-1, -9)","x = -1",[-4,0],[-5,3],
    "(0, 0), (20, 12), (30, 12), (60, 0)",[30,12],[36,24],[6,18],"The distance from home is decreasing",
    [20,25],[76,82.8],[113.4,36.6],
    [90,90],104,38,[15,28.1],
    "x² − 2x − 15",[-3,5],[2,-6],"(x + 5)/(x + 1), excluding 2 and −1",
    "−2","Scale by −0.5 about (2, 1)","(-1, 5)","(0, 0)",
    59.375,5,[-2,3]
  ],[1,5,8,14,18,21,26,28,32,34,39,44,47,51,55,59],[1,4,6,9,12,16,19,20,22,24,27,28,31,33,34,38,42,44,48,50,52,54,58,59,60,61],30);
});

test("Independent triangle limits, precision and spring work",()=>{
  const lower=limitsOfTriangle([6,8,0,0]),upper=limitsOfTriangle([6,8,2,2]);
  assert.equal(lower.area,20.625);
  assert.equal(lower.length.toPrecision(3),"9.30");
  assert.equal(upper.square,114.5);
  assert.equal(upper.limit,true);
  assert.equal(assess(deck.fullLesson[3],["9.3"]).correct,false);
  assert.equal(assess(deck.fullLesson[3],["9.30"]).correct,true);
  for(let k=1;k<=10;k++)for(let x=0;x<=12;x++){
    const {energy,force}=spring([x,k]);
    assert.ok(Math.abs(energy-force/2*(x/100))<1e-10);
  }
});
test("A target with exactly one red count and a physical trip with two distance readings",()=>{
  for(const [b,d,answer] of [[4,6,5],[3,12,6]]){
    const candidates=Array.from({length:18},(_,i)=>i+1).filter(r=>twoBlue([r,b,d]).delta===0);
    assert.deepEqual(candidates,[answer]);
  }
  for(let t=0;t<=120;t++){
    const {away,travelled}=drive([12,20,10,30,t]);
    assert.ok(Math.abs(away+travelled-2*Math.min(.6*t,12))<1e-10);
    assert.ok(away>=0&&away<=12&&travelled>=away&&travelled<=24);
  }
  assert.equal(drive([12,20,10,30,45]).travelled,18);
  assert.equal(drive([12,20,10,30,120]).away,0);
});
