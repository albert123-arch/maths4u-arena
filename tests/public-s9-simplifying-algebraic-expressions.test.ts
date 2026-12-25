import test from "node:test";
import assert from "node:assert/strict";
import {monomials9Deck as deck} from "../src/lib/public-s9-simplifying-algebraic-expressions-deck";
import {checkLesson} from "./public-lesson-checks";
import {parts9,sideValues9,monoShape9} from "../src/lib/public-s9-simplifying-algebraic-expressions-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("separate coefficients from powers and use them for lengths and areas",()=>{
  checkLesson(deck,[
    [-7,3,1],"15x^3y^3","-24x^5","6x^3y^2","4x^3y","-6y^2",1,"8x^5",
    48,24,"x/4",4,216,2,"0 < x < 4","x^3","x^5","9x^4y^2","-8x^3y^3","2xy^3",3,
    "6x^3y",144,"12xy^3",288,"15x^3y^2",120,"10x^3y",160,
    "4x^2y^2",-4,8
  ],[1,9,22,30],[1,2,3,5,6,8,9,11,12,13,15,16,17,19,21,22,23,24,26,28,29,30,31,32],5);
});

test("Each area follows its scaling law and the two measured sides meet only once",()=>{
  for(let x=1;x<=6;x++)for(let y=1;y<=6;y++){
    [6*x**3*y,12*x*y**3,15*x**3*y**2,10*x**3*y].forEach((v,i)=>assert.equal(monoShape9([i+1,x,y]).area,v));
    assert.equal(sideValues9([12,2,3,3,x]).left===sideValues9([12,2,3,3,x]).right,x===4);
  }
  assert.equal(parts9([1,0,0,0,0,0,1]).report,"Cannot divide by zero");
  assert.equal(parts9([-6,3,2,-4,2,3,1]).report,"Coefficient 3/2 · x index 1 · y index -1");
  assert.ok(assessExpression(deck.fullLesson[1],["15y³x³"]).correct);
  assert.ok(!assessExpression(deck.fullLesson[1],["8x³y³"]).correct);
});
