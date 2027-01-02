import assert from "node:assert/strict";
import test from "node:test";
import {p2ParametricDeck as deck} from "../src/lib/public-p2-parametric-deck";
import {p3ParametricDeck as original} from "../src/lib/public-p3-parametric-deck";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

test("9709 P2 4.4 · preserve the shared paths and replace just the inverse tangent task",()=>{
  checkAdvancedHour(deck,"p2","parametric",21,[
    2,1,[-7,0],-2,1,"1/2",[-1,1],"7,2,3/2","5/3","-1/4",
    2,"-1/4",18,0,"-1/2","x = 3",[-2,2],"-2/3",[2,-4],2,
    [-1,1],[-1,1],90,"-1/2",-1,"1/2","1/3",[2,-5],0,"-11/4"
  ]);
  assert.equal(deck.groups,original.groups);
  assert.equal(deck.examples,original.examples);
  assert.notEqual(deck.id,original.id);
  assert.doesNotMatch(JSON.stringify(deck),/arctan|inverse tangent/i);
  assert.match(original.fullLesson[14].prompt,/arctan/);
  assert(deck.hour.includes(15));
  for(const q of deck.fullLesson)if(q.n!==15)assert.equal(q,original.fullLesson[q.n-1]);
  const q=deck.fullLesson[14],t=Math.log(2),h=1e-5;
  const x=(u:number)=>2*u-Math.exp(2*u),y=(u:number)=>u+Math.exp(u);
  const m=(y(t+h)-y(t-h))/(x(t+h)-x(t-h));
  assert(Math.abs(m+.5)<1e-8);
  assert(assess(q,["-0.5"]).correct&&assess(q,["-3/6"]).correct);
  for(const value of ["2","0.5","-2","-3","-6"])assert(!assess(q,[value]).correct);
});
