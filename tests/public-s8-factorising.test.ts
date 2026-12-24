import test from "node:test";
import assert from "node:assert/strict";
import {commonTermsDeck as deck} from "../src/lib/public-s8-factorising-deck";
import {checkLesson} from "./public-lesson-checks";
import {factorRow} from "../src/lib/public-s8-factorising-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Stage 8 factorising including the shared variable",()=>{
  checkLesson(deck,[
    6,"4(2x+3)","5(3x-7)","9(x+6)","8(4x-1)",
    [9,2,3],[4,5,-4],[11,3,5],[9,3,-5],[7,2,7],[12,3,-2],[8,5,7],[12,4,-5],[12,18],
    "3(4x+7)","7(3x-2)","22(x+2)","5(5x-8)","13(2x+3)","4(7x-4)","6(5x+8)","5(7x-10)","18(2x+3)","14(3x-4)","15(3x+4)","18(3x-2)",
    [6,2],"5x(2x+3)","8x(2x-3)","5x^2(3x+7)","One more x","3x^2(3x+4)","8x(x-1)","17x(x+2)","9x^2(3x-4)","7x(2x+5)","8x^2(5x-4)",
    "3(2x^2+3x+4)","6(2x^2-3x+5)","5(4x^2+6x+3)","7(2x^2-3x+5)","2x(3x^2+5x+7)","5x(3x^2-4x+5)","4x(6x^2+4x+3)","9x(2x^2-3x+5)",
    "Four still divides both terms inside","6x(3x-5)","3x+5","4x²(3x + 4)","Change +2 to −2",6,"Expand the product and compare every coefficient","4x-3",
    "6(7x-5)","6x^2(4x+7)","4x(3x^2-2x+5)"
  ],[1,6,15,27,38,46,54],[1,2,4,5,6,8,10,13,14,15,17,20,22,24,26,27,28,30,31,33,35,38,39,41,43,45,46,48,49,51,53,54,55,56],5);
});

test("HCF of three terms and full product check",()=>{
  assert.equal(factorRow([24,36,18,0,12]).exact,false);
  assert.equal(factorRow([12,-8,20,1,4]).result,"4x(3x²−2x+5)");
  assert.equal(factorRow([12,-8,0,1,4]).result,"4x²(3x−2)");
  assert.equal(factorRow([12,0,0,1,4]).result,"12x³");
  const q=deck.fullLesson[54];
  assert.ok(assessExpression(q,["6x²(7+4x)"]).correct);
  for(const bad of ["6x(4x²+7x)","24x³+42x²","6x²(4x-7)"])assert.ok(!assessExpression(q,[bad]).correct);
});
