import test from "node:test";
import assert from "node:assert/strict";
import {bracketsDeck as deck} from "../src/lib/public-brackets-deck";
import {checkLesson} from "./public-lesson-checks";
import {bracketsLabs as labs,cubic,difference,expanded} from "../src/lib/public-brackets-tools";
import {assessExpression} from "../src/lib/public-expression-check";
import {publicLessonFor} from "../src/lib/public-lesson";

test("2.4 readers, timing, signed products, identity tests and explanations",()=>{
  for(const key of ["manipulation-single-brackets","manipulation-double-brackets","manipulation-extended-products"])
    assert.equal(publicLessonFor("igcse-0580-"+key)?.path,deck.path);
  checkLesson(deck,[
    "5x+15","3(x + 6)|3x + 18",28,"8x+20","27x+9","14x+8",15,7,
    "15x-10","-8x-12","-x+9","-18x+24","-15x+6","14x+12","15 − 5x|5(3 − x)",-7,"7x+3",
    "4x+12","7x-14","5x+25","9x-36","x+4",3,45,30,"6|10",
    "x^2+7x","6x^2-15x","-6x^2+2x","8x^2-12x","6x^2+8xy","5x^2-15xy","-6x^2+12xy","-4x^2-4xy","10xy",-4,
    "4x+8y+12","15x-6y+3","-8x-2y+10","3x-7y+8","6x-6y-12","6x-5y+15","y term",4,
    "7x+23","3x+1","-4x-8","-5x-26","10x","x-10",49,"2x+22",-8,"10x+8",
    "5x","2x²|−3x|10x|−15","x^2+9x+14","x^2+2x-24","x^2-11x+24","2x^2+11x+15","6x^2-x-2","8x^2-18x-5","x^2-49","9x^2-25","x^2+8x+16","4x^2-12x+9",8,
    [15,15],[24,22],8,"−2|1|4","Expand and cancel the two linear terms",12,0,5,"(x − 5)(x + 4)|(x + 4)(x − 5)",
    "2x^2-xy-6y^2","6x^2+13xy-5y^2","4x^2-12xy+9y^2","16x^2-9y^2","x^3+5x^2-4x-20",6,"x^3+6x^2+11x+6",24,"x^3+3x^2-10x-24",-3,
    "-12x^2+8xy","3x-3","2x^2+x-28"
  ],[1,9,18,27,37,45,55,68,77,87],[1,4,7,9,12,17,18,21,25,27,32,37,40,43,45,49,53,55,58,63,66,68,72,76,77,81,85,87,88,89],9);
});

test("2.4 each product matches its grid and the self-check requires collected terms",()=>{
  const norm=(s:string)=>s.replaceAll("−","-").replaceAll("²","^2").replaceAll("³","^3");
  for(const q of deck.fullLesson.filter(q=>q.format==="collected")){
    assert.equal(assessExpression(q,[q.answer+"+1"]).correct,false,"Q"+q.n);
    if(q.model==="expandGrid"||q.model==="pairVariables"){
      if(q.n===55)continue;
      assert.equal(norm(expanded(q.seed,q.model==="pairVariables")),q.answer);
    }else if(q.model==="chainBrackets"){
      assert.equal(norm(cubic(q.seed)),q.answer);
    }
  }
  const check=(n:number,answer:string)=>assessExpression(deck.fullLesson[n-1],[answer]).correct;
  assert.equal(check(63,"(x+7)(x-7)"),false);
  assert.equal(check(63,"-49+x²"),true);
  assert.equal(check(89,"2x^2-7x+8x-28"),false);
  assert.equal(check(89,"x-28+2x^2"),true);
  assert.equal(check(78,"-5y²+6x²+13yx"),true);
  assert.equal(check(85,"24-10x+3x^2+x^3"),false);
});

test("2.4 test the claim at and away from zero and reverse the width change",()=>{
  for(let x=-6;x<=6;x++){
    for(const [a,b,c] of [[3,5,6],[-2,7,9],[-4,1,3],[-6,6,0]]){
      const [p,q]=difference([a,b,c,x]);
      assert.equal(p+0,x*x+(a+b)*x+a*b);
      assert.equal(q,x*x+c*x+a*b);
      assert.match(labs.testIdentity.result([a,b,c,x]),a+b===c?/all coefficients agree/:x===0?/same here only/:/counterexample/);
    }
  }
  for(let h=1;h<=9;h++)for(let w=6;w<=16;w++)for(let change=-5;change<=5;change++){
    assert.ok(labs.cutStrip.result([h,w,change]).endsWith("= "+(h*w+h*change)+" square units"));
  }
  assert.equal(expanded([0,0,-3,2]),"0");
  assert.equal(expanded([1,-1,1,1],true),"x²−y²");
  assert.equal(cubic([0,0,0]),"x³");
});
