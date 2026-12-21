import test from "node:test";
import assert from "node:assert/strict";
import {substitutionDeck as deck} from "../src/lib/public-substitution-deck";
import {checkLesson} from "./public-lesson-checks";
import {bill,entries,plugValue,quadratic,reciprocalValue,sideLengths,substitutionLabs as labs,triangleOK} from "../src/lib/public-substitution-tools";

test("2.2 substitution, perimeter, table and context keys with time and topic links",()=>{
  checkLesson(deck,[
    43,-13,-39,-13,20,"~6-5(-2)~|~6+(-5)(-2)~",-13,10,[23,-17],"−3|0",
    -4,-18,21,6,4.5,0,[-16,16],[36,18],[8,24],25,"~(-3)^2~","−2|3",
    26,0,5,7,12,-22,[23,13],33,"~2a+b~|~b+2a~|~a+(a+b)~",1,
    [13,6,38],60,30,"~2(12+7)~|~2\\times12+2\\times7~|~12+7+12+7~",55,330,16,
    32,24,"No, the sides lie in a straight line","7|9",12,0.54,10,
    80,42,34,10,24.75,8,[36,51],10,63,7,
    [-5,-2,1],[4,2,0],[5,4,5],[0,-1,0],[2,5,6],[-2,-3,0],
    [1,-1],"~(2,-2)~",[-1,3],-12,-4,[25,9],
    3,-7,[-18,18],0,"There is no defined value","−5|−3","7/6",3,5,5,
    "19.50","25.50","33.05","7.80","7.00",9,50,28,"8.30","5.50",
    58,16,-2,27,91,14,[24,35,11],"1|4",24,9,
    5,53,"-1/5",2.6,[-15,36],"~(2,2)~|~(-3,-3)~|~(0,0)~","4/3",3,[0.25,0.25],
    16,50,[-4,-8]
  ],[1,11,23,33,47,57,69,79,89,99,108],[1,7,11,17,22,23,31,33,40,46,47,54,57,63,68,69,74,79,85,89,95,99,103,106,108,109,110],10);
  for(const q of deck.fullLesson.slice(10,16))assert.equal(quadratic(q.seed),Number(q.answer));
  for(const q of deck.fullLesson.slice(56,62)){
    assert.deepEqual(entries(q.seed).slice(1,4).map(v=>v[1]),q.answer.split(",").map(Number));
  }
  for(const q of deck.fullLesson.slice(78,83))assert.equal(bill(q.seed).toFixed(2),q.answer);
});

test("2.2 signed products, triangle, fees and undefined quotients",()=>{
  assert.equal(plugValue(-10,1.8,32),14);
  assert.equal(plugValue(0.75,0.1,0.25),0.325);
  assert.deepEqual(sideLengths([5,2,3,1]),[13,6]);
  for(const v of [[5,6,11],[13,1,8],[1,7,3]])assert.equal(triangleOK(v),false);
  assert.ok(triangleOK([5,6,10.5]));
  assert.equal(reciprocalValue(0,0),"No value");
  assert.equal(reciprocalValue(0,-5),"0");
  assert.equal(reciprocalValue(14,-12),"-7/6");
  assert.equal(reciprocalValue(-15,-5),"3");
  for(let i=-12;i<=12;i++){
    const value=labs.cancelRatio.result([i,5,3]);
    assert.match(value,i===5?/No value/:/Quotient 3/);
  }
  assert.match(labs.unitBill.result([35,0.18,1.5]),/6.30.*7.80/);
});
