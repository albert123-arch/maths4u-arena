import test from "node:test";
import assert from "node:assert/strict";
import {expandAreas9Deck as deck} from "../src/lib/public-s9-expanding-the-product-of-two-algebraic-expressions-deck";
import {checkLesson} from "./public-lesson-checks";
import {productCells9,splitShape9} from "../src/lib/public-s9-expanding-the-product-of-two-algebraic-expressions-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("expand double brackets using signed products and perpendicular heights",()=>{
  checkLesson(deck,[
    "6x+24","x^2+10x+24","x^2+11x+24","2x^2+13x+15","x^2+5x-24","x^2-11x+28","Every coefficient stays the same",
    "x^2+10x+21",96,"x^2+13x+36",84,"x^2+11x+30",90,"x^2+13x+42",72,"10x+38",78,
    "x^2+14x+49","6x^2-11x-10","10x+34"
  ],[1,8,18],[1,2,3,4,5,6,7,8,10,11,12,14,16,17,18,19,20],2);
});

test("All four products and all five outlines reproduce the area",()=>{
  for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++){
    const {coeff:[u,v,w]}=productCells9([2,a,3,b,4]);
    for(const x of [-3,0,5])assert.equal(u*x*x+v*x+w,(2*x+a)*(3*x+b)+0);
  }
  for(let x=1;x<=12;x++){
    const areas=[(x+8)*(x+5),(x+8)*(x+5),(2*x+16)*(x+5)/2,(2*x+16)*(x+5)/2,10*x+38];
    areas.forEach((y,i)=>assert.equal(splitShape9([i+1,8,5,x]).area,y));
  }
  const card=deck.fullLesson[1];
  assert.ok(assessExpression(card,["24+10x+x²"]).correct);
  for(const answer of ["(x+6)(x+4)","x^2+6x+4x+24","x^2+10x-24"])assert.ok(!assessExpression(card,[answer]).correct);
});
