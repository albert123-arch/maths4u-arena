import test from "node:test";
import assert from "node:assert/strict";
import {factorisingDeck as deck} from "../src/lib/public-factorising-deck";
import {checkLesson} from "./public-lesson-checks";
import {assessExpression} from "../src/lib/public-expression-check";
import {commonBracket,factorisingLabs,grouping,isFactorisingModel,splitSquare,takeOut} from "../src/lib/public-factorising-tools";

test("6.3 both routes, all forms and re-expansion of every lab answer",()=>{
  checkLesson(deck,[
    12,"5(3x+7)","14(2x-3)","8(4x-1)","~6(3x+5)~|~6(5+3x)~",-4,"7(3x-7)",
    "3x(3x+2)","5x(4x-1)",3,"6x^2(3x-4)","~x~","x^2(11x+14)","9x^3(3x-4)",
    "4xy(2x+3y)","5x^2y(3x-5y)","~6xy^3~","14xy^3(x-y)",-3,"7x^2y^2(5x+3y)",
    "(x+5)(2x+3)","(x-2)(5x-7)",3,"3(x-4)(2x+3)","(x-6)^2","(x-5)(3x-2)",
    "(a+2b)(x+3y)","(a-3b)(x+2y)",8,"(a+5b)(x-2y)","~a(x-3y)+4b(x-3y)~|~x(a+4b)-3y(a+4b)~",
    "x(x-5)(x+5)","4x(x-3)(x+3)","~2x(x-4)(x+4)~","5x(x-7)(x+7)",384,
    "6x(7x-5)","2(x+7)(2x-3)",3
  ],[1,8,15,21,27,32,37],[1,3,5,7,8,10,12,14,15,17,20,21,23,24,26,27,29,31,32,34,36,37,38,39],6);
  for(const q of deck.fullLesson.filter(q=>q.format==="factorised")){
    assert.ok(isFactorisingModel(q.model));
    const label=factorisingLabs[q.model].result(q.seed).split(" · ").at(-1)!;
    assert.ok(assessExpression(q,[label]).correct,"Q"+q.n);
    assert.equal(assessExpression(q,[q.prompt.split("~")[1]]).correct,false,"Q"+q.n);
  }
});

test("same factors in either order, signs, powers and incomplete products",()=>{
  const check=(n:number,answer:string)=>assessExpression(deck.fullLesson[n-1],[answer]);
  assert.ok(check(7,"-7(7-3x)").correct);
  assert.ok(check(8,"(3x+2)*3x").correct);
  assert.ok(check(15,"(3y+2x)4yx").correct);
  assert.ok(check(25,"(6-x)(6-x)").correct);
  assert.ok(check(27,"(3y+x)(2b+a)").correct);
  assert.ok(check(35,"5*x*(x+7)*(x-7)").correct);
  for(const [n,s] of [[3,"7(4x-6)"],[8,"3(3x^2+2x)"],[24,"(x-4)(6x+9)"],[33,"4x(x²−9)"]] as const){
    assert.equal(check(n,s).correct,false);
    assert.match(check(n,s).message,/every common factor/);
  }
  assert.equal(check(8,"3x(3x-2)").correct,false);
  assert.equal(check(8,"3x(3x+2)=9x²+6x").correct,false);
});

test("common divisors, shifts and grouping directions",()=>{
  for(let a=1;a<=60;a++)for(let b=1;b<=60;b++){
    const {g}=takeOut("facNumber",[a,b,0,1]);
    assert.equal(a%g+b%g,0);
    for(let j=g+1;j<=Math.min(a,b);j++)assert.ok(a%j||b%j);
  }
  assert.equal(commonBracket([4,5,3,-3,1]).match,false);
  assert.equal(commonBracket([4,5,3,3,1]).answer,"(x+3)(4x−5)");
  assert.equal(commonBracket([1,6,-6,-6,1]).answer,"(x−6)²");
  assert.equal(grouping([3,4,1,0,0]).answer,grouping([3,4,1,0,1]).answer);
  assert.equal(splitSquare([5,1,7]).formula,"5x³−245x");
});
