import test from "node:test";
import assert from "node:assert/strict";
import {rationalityDeck as deck} from "../src/lib/public-rationality-deck";
import {checkLesson} from "./public-lesson-checks";
import {align,brackets,denominator,divide,gaps,interval} from "../src/lib/public-rationality-tools";

test("9.2 terminating, recurring and irrational values and open intervals",()=>{
  checkLesson(deck,[
    6,"0.2747474…","1,3","100x and x","1000x and 10x",9,7,"A repeated remainder fixes every later digit",
    "2/9","7/9","5/11","4/99","31/99","41/333","1/27","11/6",
    "1/6","19/45","12/55","11/75","2285,457/198",1,"The tails after the decimal points do not match",
    [4,2],"~0.4\\dot6~",[3,6,2],[1,7],6,"~0.\\dot48\\dot1~",1,
    0.425,5,3,"21/56|18/45|14/35",[20,2],[13,0],9,3,[3,4],
    "−12|0.125|~0.\\dot5~|~\\sqrt{49}~","303/1000","It is rational because its recurring block is fixed","Irrational","The displayed finite decimal is rational, but the original number may be irrational","Rational and non-terminating","49/200","Twos separated by one, two, three and then ever more zeros","−3/8|27/8|0.04",
    "~\\sqrt{121}~|~\\sqrt0~|~\\sqrt{0.49}~","9/10","5/4",1.2,"4/9",[13,14],"Yes, the fraction reduces to 25/9",53,
    "8.49 is a rounded value|The exact root is irrational",17,10,12,"If the sum were rational, subtracting 3 would make √5 rational","~\\sqrt{11}+(-\\sqrt{11})~",2,5,
    "4.3,4.4",[7,8],8,"~\\sqrt2~|29/20","The root equals the excluded upper endpoint",2.9,"2.5,2.6",38,
    "53/90",[20,2],[13,14,15]
  ],[1,9,17,24,31,40,49,57,65,73],[2,5,8,12,14,19,22,24,30,34,38,40,43,47,49,52,56,57,61,68,72,73,74,75],6);
  assert.ok(deck.groups.slice(0,4).every(g=>g.title.startsWith("Extended")));
});
test("Leading zero blocks and non-zero prefixes agree with long division",()=>{
  const r=align([2,3,8,2]);
  assert.equal(r.tail,"08");
  assert.equal(r.num,2285);
  assert.equal(r.den,990);
  assert.equal(divide([457,198,12]).digits,"308");
  assert.equal(divide([457,198,12]).start,2);
  assert.equal(divide([3,7,12]).period,6);
  assert.equal(divide([16,4,2]).rows.length,0);
  assert.deepEqual(gaps([7,1,1,3]),["70","700","7000"]);
});
test("Cancellation determines termination for every fraction with a small denominator",()=>{
  for(let d=1;d<=100;d++)for(let n=0;n<=d;n++){
    const reduced=denominator([n,d]),actual=divide([n,d,120]);
    assert.equal(actual.r===0,reduced.rest===1);
    if(!actual.r)assert.equal(actual.rows.length,reduced.places);
  }
});
test("Exact endpoint tests survive zoom and reversed bounds",()=>{
  assert.ok(brackets([75,48,2]).exact);
  assert.ok(brackets([16,81,3]).rational);
  assert.equal(brackets([16,81,3]).exact,false);
  assert.ok(interval([36,60,50]).onEdge);
  assert.equal(interval([36,50,60]).inside,false);
  assert.ok(interval([2,15,14]).inside);
  for(let n=0;n<=400;n++)for(const d of [1,3,8,16,81,100])for(let k=0;k<=3;k++){
    const x=brackets([n,d,k]),target=n*x.scale**2;
    assert.ok(x.a**2*d<=target&&target<(x.a+1)**2*d);
    assert.equal(x.exact,x.a**2*d===target);
  }
});
