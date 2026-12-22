import test from "node:test";
import assert from "node:assert/strict";
import {rationalExpressionsDeck as deck} from "../src/lib/public-rational-expressions-deck";
import {checkLesson} from "./public-lesson-checks";

test("E2.3 and E2.5.3 complete route with four operations and original restrictions",()=>{
  checkLesson(deck,[
    "5","3x/5","3y/(5x)","2x^2/(3y)","-2/3",
    "2x/3","3/(5x^2)","2/3","4x^3","-3x/4","1/(3x^3)","3x^2/2","2x^5/3","-3/(x^2)","1/(x^5)",
    "2x/(3y)","3x^2y^2/2","2/(5x^2y)","3y^4/4","2/(3x^2)","-5y^3/(7x^2)","4xy","2y^3/(3x^3)","5y^2/(8x^2)","2/5",
    "2(x+3)/3","2/(5(x-2))","3/4","2/(3(x-5)^2)","3(x+2)^2/2","1/(3(x-3))","4(x+1)","4(x-1)^3/5","3/(2(x+6)^3)","7/5",4,
    "(x+4)/(x+7)","(x-3)/(x+6)","(x+2)/(x-5)","(x-8)/(x-3)","(x-3)/(x+5)","(x+1)/(x+4)","(x+6)/(x-1)","(x+7)/(x-2)",
    "(x+5)/(x+7)","(x+4)/(x-1)","(x+3)/(x-2)","(x+5)/(x-2)","(x+7)/(x-2)","(x+3)/(x+2)","(x)/(x-3)",
    "x+8","x-7","x-4","x-7",5,"No solution",[-3,2],
    "3/(2x)","-2xy/3","3xy/2","(x+5)/(x-3)",
    "2x/3","x","5/(12x)","3y^2/4","3x^2y/2","1/(6xy)","(x+4)/(x+7)","(x+1)/(x+6)","1","(x+5)/(x-3)","(x+1)/(x+6)","(x-7)/(x-5)",
    "2x/3","6/y","x^3/(4y)","-4xy","(x-4)/(x+1)","(x-5)/(x+4)","1","(x+3)/(x-7)",1,
    "5x/6","(11-x)/12","(7x-11)/((x+2)(x-3))","2",
    "11x/15","-7x/20","(7x+1)/12","3x/10","5/6","(13x+5)/24","(17-x)/10","x","(x-5)/6","(x+1)/3",
    "(3x+4)/(x+2)","(2x+2)/x","6/(x-5)","(3x+6)/(x+3)","3","-2",
    "(2x+4)/((x+1)(x+3))","(2x-5)/((x+2)(x-1))","(5x-8)/((x)(x-4))","12/((x-5)(x+1))","(5x-9)/((x+3)(x-3))","(-3x+6)/((x-1)(x+2))",
    "(x^2+4x+2)/((x+2)(x+3))","(x^2+3x+10)/((x-3)(x+4))","(x^2+3x+12)/((x+3)(x))","(-x^2+4x-10)/((x+1)(x-2))","(8x+1)/((x-1)(x+2))","(2x^2+6x+5)/((x+2)(x+1))","(-x^2-10x-1)/((x+3)(x-1))","(2x^2+2)/((x-1)(x+1))","(3x^2-3x)/((x+1)(x-2))","(x^2+10x+1)/((x-1)(x+3))","(8x-1)/((x+1)(x-2))","4x/((x-3)(x+3))","(-x^2-11x-3)/((x+2)(x-1))",
    "(x+4)/(x-5)","(x+1)/(x-2)","(x-8)/((x+1)(x-2))"
  ],[1,6,16,26,37,45,52,59,63,75,84,88,98,104,110,123],[1,4,6,21,34,37,41,49,56,59,61,70,80,83,85,94,102,108,115,123,124,125],9);
});
import {adding,cancelling,domain,reducePowers} from "../src/lib/public-rational-expressions-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Reduced form allows equivalent signs and expanded denominators but rejects ambiguous or uncancelled factors",()=>{
  const correct=(n:number,v:string)=>assessExpression(deck.fullLesson[n-1],[v]).correct;
  assert.ok(correct(4,"-2x²/(-3y)"));
  assert.ok(!correct(4,"2x²/3y"));
  assert.ok(!correct(4,"12x^3y/(18xy^2)"));
  assert.ok(!correct(4,"2x²/(3y+1)"));
  assert.ok(!correct(4,"2x²/(3y-3y)"));
  assert.ok(correct(37,"(x+4)/(x+7)"));
  assert.ok(!correct(37,"(x²+4x)/(x²+7x)"));
  assert.ok(!correct(37,"x+4/(x+7)"));
  assert.ok(correct(107,"12/(x²-4x-5)"));
  assert.ok(correct(107,"-12/((5-x)(x+1))"));
  assert.ok(correct(108,"(5x-9)/(x²-9)"));
  assert.ok(correct(125,"(x-8)/(x²-x-2)"));
  assert.ok(!correct(125,"3/(x+1)-2/(x-2)"));
  assert.ok(correct(102,"3"));
  assert.ok(!correct(102,"6/2"));
});

test("All original denominator restrictions persist after cancellation and division",()=>{
  const cards=deck.fullLesson;
  for(const q of cards){
    const model=q.model;
    if(model!=="arJoin"&&model!=="arCancel"&&model!=="arSingle")continue;
    const [a,b,c,d,op]=q.seed;
    for(let x=-9;x<=9;x++){
      const v=q.seed.slice();v[model==="arJoin"?5:model==="arSingle"?2:3]=x;
      const z=cancelling(model,v);
      const blocked:boolean=model==="arJoin"?x===-b||x===-d||!!op&&x===-c:x===-a||model==="arCancel"&&x===-c;
      assert.equal(z.original==="not defined",blocked);
      if(blocked)continue;
      assert.equal(z.original,z.reduced);
      const [n,k=1]=z.original.split("/").map(Number);
      const y=model==="arSingle"?x+b:model==="arCancel"?(x+b)/(x+c):
        op?(x+a)/(x+b)/((x+c)/(x+d)):(x+a)/(x+b)*((x+c)/(x+d));
      assert.ok(Math.abs(y-n/k)<1e-10);
    }
  }
  assert.deepEqual(domain(cancelling("arJoin",[-1,4,-1,6,1,1]).holes),[-6,-4,1]);
  assert.equal(cancelling("arSingle",[3,-5,-3,-8]).reduced,"-8");
  assert.equal(reducePowers([12,18,3,1,1,2],false).shared,"6xy");
});

test("Common denominator, two signs and identical factors agree with direct substitution",()=>{
  for(const q of deck.fullLesson){
    const m=q.model;
    if(m!=="arNumber"&&m!=="arTwin"&&m!=="arSum")continue;
    for(const sign of [0,1]){
      const v=[...q.seed.slice(0,-1),sign];
      for(const same of [false,true]){
        if(same&&m!=="arTwin")v[5]=v[2];
        const z=adding(m,v);
        const [a,b,h,c,d,k]=m==="arTwin"?[v[0],v[1],v[4],v[2],v[3],v[4]]:v;
        for(let x=-10;x<=10;x++){
          const p=m==="arNumber"?h:x+h,r=m==="arNumber"?k:x+k;
          if(!p||!r)continue;
          const full=m==="arNumber"?Number(z.bottom):p===r?p:p*r;
          const [l,n,o]=z.top;
          assert.ok((l*x*x+n*x+o)*p*r===((a*x+b)*r+(sign?1:-1)*(c*x+d)*p)*full);
        }
      }
    }
  }
});
