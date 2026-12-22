import test from "node:test";
import assert from "node:assert/strict";
import {leadingDeck as deck} from "../src/lib/public-leading-deck";
import {checkLesson} from "./public-lesson-checks";

test("E2.2 signed cross-products, splitting, common factors and substitutions",()=>{
  checkLesson(deck,[
    [15,2,17],"(2x+3)(x+4)","(3x-2)(x+3)","(2x-5)(3x-1)",[11,14],
    "(2x+7)(x+1)","(3x+1)(x+6)","(4x+3)(x+5)","(5x+2)(x+7)","(3x+8)(x+3)",
    "(2x-3)(x+5)","(3x+5)(x-4)","(4x-7)(x+2)","(5x-3)(x-2)","(2x-7)(x-6)",
    "(2x+1)(3x+4)","(2x+3)(5x-2)","(3x-1)(4x+5)","(3x+2)(5x+1)","(3x-4)(4x-3)",
    "(3x+1)(2x+7)","(2x+3)(3x+5)","(4x+1)(3x+2)","(5x+3)(2x+3)","(3x+4)(3x+5)","(5x+1)(4x+3)",
    "(2x-3)(3x+2)","(3x-5)(2x+1)","(4x-1)(3x+5)","(5x-2)(2x-3)","(3x-1)(5x-2)",
    "(5x+4)(3x-2)","(6x+5)(x-3)","(3x-2)(4x+3)","(3x-2)(3x-2)","(4x+5)(3x-2)",[10,-3],
    "2(2x+1)(x+5)","3(3x-2)(x+4)","4(2x-3)(x-2)","5(2x+1)(3x-2)","6(3x+1)(2x+1)","7(2x+5)(x-3)",
    "x(3x+4)(x-2)","2x(2x-1)(x+6)","3x(3x+1)(2x-5)","(2x+3y)(x+2y)","(3x+y)(x-5y)","(2x-3y)(3x+5y)",
    "(2x^2+1)(x^2+3)",
    "(4x+1)(3x-5)","3(2x+3)(x+5)","The trial gives +5x in the middle.|Reversing both constant signs repairs it."
  ],[1,6,11,16,21,27,32,38,44,50,51],[1,2,4,5,6,10,11,14,16,20,21,23,26,27,31,32,36,37,38,42,44,47,50,51,52,53],5);
});
import {assessExpression} from "../src/lib/public-expression-check";
import {nextDivisor,product,splitTrial} from "../src/lib/public-leading-tools";
import {checkExact} from "../src/lib/exact-answer";

test("All factorisations reproduce the prompt exactly and require the correct form",()=>{
  for(const q of deck.fullLesson.filter(q=>q.format==="factorised")){
    const original=q.prompt.match(/(?:[0-9]+x[²³⁴])[^.]*?(?= fully| completely)/)?.[0];
    assert.ok(original,q.title);
    const variables=original.includes("y")?["x","y"]:["x"];
    const input=original.replaceAll("²","^2").replaceAll("³","^3").replaceAll("⁴","^4");
    assert.ok(checkExact({type:"polynomial",key:"rule",variables,expected:q.answer,label:"Product"},input),q.title);
    assert.ok(!assessExpression(q,[original]).correct,q.title);
    const parts=q.answer.match(/^([^()]*)\(([^()]+)\)\(([^()]+)\)$/);
    assert.ok(parts);
    const [,outer,u,v]=parts;
    assert.ok(assessExpression(q,[outer+"("+v+")("+u+")"]).correct);
    assert.ok(!assessExpression(q,[outer+"("+v+")("+u+"+1)"]).correct);
    if(q.model==="faPair"){
      const [a,b,c]=q.seed;
      const trial=Array.from({length:60},(_,i)=>i+1).find(d=>[0,1].some(sign=>splitTrial([a,b,c,d,sign]).ok));
      assert.ok(trial,q.title);
    }
  }
  assert.ok(assessExpression(deck.fullLesson[34],["(3x-2)^2"]).correct);
  assert.ok(!assessExpression(deck.fullLesson[37],["(4x+2)(x+5)"]).correct);
});
test("Every split has the correct product and swapping constants keeps the end terms",()=>{
  for(let p=1;p<=8;p++)for(let r=1;r<=8;r++)for(let q=-10;q<=10;q++)for(let s=-10;s<=10;s++){
    for(const flag of [0,1]){
      const z=product("faCross",[p,q,r,s,flag]);
      assert.equal(z.p*z.r,p*r);
      assert.equal(z.q*z.s,q*s);
      const m=z.p*z.s,n=z.q*z.r;
      assert.ok(m*n===p*r*q*s);
      for(const x of [-2,0,3])assert.ok((p*x+z.q)*(r*x+z.s)===p*r*x*x+(m+n)*x+q*s);
    }
  }
  assert.equal(nextDivisor([6,7,-5,3]),5);
  assert.equal(nextDivisor([6,7,-5,30]),1);
  assert.ok(splitTrial([6,7,-5,3,0]).ok);
  assert.ok(!splitTrial([6,7,-5,4,0]).whole);
});
