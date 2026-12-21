import test from "node:test";
import assert from "node:assert/strict";
import {rearrangementDeck as deck} from "../src/lib/public-rearrangement-deck";
import {checkLesson} from "./public-lesson-checks";
import {assessExpression} from "../src/lib/public-expression-check";
import {rational,root,rule,square,triangle} from "../src/lib/public-rearrangement-tools";

test("6.4 subject, domain, both parts, root scope and final checks",()=>{
  checkLesson(deck,[
    "q","y-b","(y+9)/4","b-y","~x=\\frac{y-b}{5}~","(7-y)/3",
    "y/2-b","y/6+4",[8,4],"~a\\ne0~","No real values","y-7x",
    "~b=\\frac{2A}{h}~",9,88,"p/2-l",17,
    7,"~\\frac by-c~",-12,"No, the numerator is non-zero","Every real x except −4",
    "~(y-a)x=b-cy~","5/2","None","No solution because −3 is excluded",
    [-6,6],9,1,"8|10|17","~x=\\pm\\sqrt{y-b}~",
    "((y-3)/4)^2","(y-3)^2/4",[16,32],"No real solution",20,
    "(8-y)/5",5,25
  ],[1,7,13,18,23,27,32,37],[1,3,5,7,9,10,12,13,15,16,18,19,21,23,24,26,27,29,31,32,34,35,36,37,38,39],6);
  const valid=(n:number,input:string)=>assessExpression(deck.fullLesson[n-1],[input]).correct;
  assert.ok(valid(6,"(y-7)/(-3)"));
  assert.ok(valid(16,"(p-2l)/2"));
  assert.ok(valid(32,"(y-3)^2/16"));
  assert.ok(!valid(32,"(y-3)^2/4"));
  assert.ok(valid(33,"(y-3)^2/4"));
  assert.ok(!valid(33,"(y-3)^2/16"));
  assert.ok(!valid(37,"8-y/5"));
});
test("reject a forbidden candidate and never divide by zero",()=>{
  assert.equal(rule([0,5,5,0]).answer,"All real x");
  assert.equal(rule([0,5,5,1]).answer,"No solution");
  assert.equal(rational("rrDiv",[0,4,0]).answer,"All real x except -4");
  assert.equal(rational("rrDiv",[8,1,0]).answer,"No solution");
  assert.equal(rational("rrCollect",[2,6,3,5]).answer,"No solution");
  assert.equal(rational("rrCollect",[2,6,3,2]).answer,"All real x except -3");
  for(let a=-2;a<=2;a++)for(let b=-9;b<=9;b++)for(let c=-5;c<=5;c++)for(let y=-7;y<=7;y++){
    const r=rational("rrCollect",[a,b,c,y]);
    if(y===a)assert.equal(r.answer,b===a*c?"All real x except "+(-c):"No solution");
    else if(b===a*c)assert.equal(r.answer,"No solution");
    else{
      const [n,d=1]=r.answer.slice(4).split("/").map(Number);
      assert.notEqual(n+c*d,0);
      assert.equal((a*n+b*d)||0,(y*(n+c*d))||0);
    }
  }
});
test("slide an apex, isolate either radical and choose signs",()=>{
  for(let t=0;t<=100;t++)assert.equal(triangle([14,9,t,0]).area,63);
  assert.equal(root([2,5,13,0]).answer,"x = 16");
  assert.equal(root([2,5,13,1]).answer,"x = 32");
  assert.equal(root([2,5,4,0]).answer,"No solution");
  assert.equal(square([-5,31,0]).answer,"x = ±6");
  assert.equal(square([-5,31,1]).answer,"x = 6");
  assert.equal(square([8,8,0]).answer,"x = 0");
  assert.equal(square([8,7,0]).answer,"No real solution");
});
