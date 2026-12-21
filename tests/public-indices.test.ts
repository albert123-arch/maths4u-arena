import test from "node:test";
import assert from "node:assert/strict";
import {indicesDeck as deck} from "../src/lib/public-indices-deck";
import {checkLesson} from "./public-lesson-checks";
import {exponentAnswer,indicesLabs as labs,positivePowers,rootStatus,scopeValue} from "../src/lib/public-indices-tools";
import {publicLessonFor} from "../src/lib/public-lesson";

test("2.5 all nine reader links, both route lengths, formulas, typed answers and model limits",()=>{
  for(const key of ["indices-integer-laws","indices-zero-negative","indices-mixed-integer","indices-fractional-extended","indices-ii-products-quotients","indices-ii-zero-negative-powers","indices-ii-direct-index-equations","indices-ii-algebraic-fractional","indices-ii-common-base-equations"])assert.equal(publicLessonFor("igcse-0580-"+key)?.path,deck.path);
  checkLesson(deck,[
    27,[7,5],"6⁴|36²|1296",81,125,256,11,729,"2",81,1024,4,198,
    36,-36,-64,-64,81,-81,-32,64,-9,"2|4|6",128,"Negative",0,
    54,196,225,224,286,198,675,343,585,392,748,462,5,6,"2² × 3² × 7|7 × 3 × 3 × 2 × 2",
    72,300,2160,1125,1600,4,"2⁴ × 3²|3² × 5⁴",18,6,360,
    7,6,8,7,9,13,6,9,"12x^5","-10a^5",12,"x² × x⁴|x × x⁵","6⁴|16 × 81",8,[6,9],5,128,
    5,1,6,2,4,3,4,"3a^4","6x^3",7,16,7,[2,2],72,144,0,1,
    1,1,-1,12,1,-8,"4⁰|(x² + 1)⁰",4,[0,1],"The divisor is zero",
    6,6,15,16,12,5,[9,4],[16,6],[-8,9],[1,20],[125,6],[48,144],"x⁷ × x⁵|(x⁴)³|(x³)⁴",4,
    [6,8],[7,6],[7,7],[12,16],[7,2],[4,7],[6,1],[0,5],[5,0],[1,1],[-15,5,5],"4x^2y",[6,4],"x = 0|y = 0","x^4",36,
    "1/4","1/9","1/125","1/10000","1/64","1/81","1/81","1/8",0.001,"~3^{-2}~","~(-2)^{-3}~|~-2^{-2}~","25/4","-1/27","3/2",0,-3,
    4,2,-8,0,-7,7,-5,5,0,-2,"~x^{-4}~|~1/x^4~","~3/x^2~","1/36",16,"5x^5",[2,4],"12x^2y^3","~b^6/a^5~",0,
    7,5,4,3,216,36,27,16,3125,4,"1/8","1/3","1/25","1/8","1/64",
    -5,"~\\sqrt[3]{-27}~|~\\sqrt{0}~|~\\sqrt[5]{-32}~",6,"x > 0",81,2,"3x^2","x^2",9,
    3,5,2,0,6,5,-2,-5,5,5,-2,
    "3/2",5,4,-1,2,4,-5,"5/2",0,"All real x",
    588,"3x^5",5
  ],[1,14,27,42,52,69,86,96,110,126,142,161,176,185,196,206],[1,9,14,23,27,50,52,63,79,86,92,104,117,124,126,137,149,158,166,174,182,192,196,201,206,207,208],13);
});

function rational(value:string){
  const [p,q=1]=value.split("/").map(Number);
  return p/q;
}
test("2.5 independently verify integer and fractional powers, negative signs and missing inputs",()=>{
  const questions=deck.fullLesson;
  for(const q of questions.slice(13,22)){
    const [b,n,inside]=q.seed;
    const product=Array(n).fill(inside?-b:b).reduce((s:number,v:number)=>s*v,inside?1:-1);
    assert.equal(+q.answer,product);
    assert.equal(scopeValue(b,n,inside),q.answer);
  }
  assert.equal(scopeValue(0,0,1),"Undefined");
  assert.equal(scopeValue(9,0,0),"-1");
  for(const q of questions.slice(41,46)){
    const [a,b,c]=q.seed;
    assert.equal(+q.answer,2**a*3**b*5**c);
  }
  for(const q of questions.slice(125,134)){
    const [b,n]=q.seed;
    assert.equal(rational(q.answer)*b**(-n),1);
  }
  for(const q of questions.slice(141,151)){
    const [a,b,d]=q.seed;
    assert.equal(2**Number(q.answer),d?2**a/2**b:2**a*2**b);
  }
  for(const q of questions.slice(160,175)){
    const [r,n,m]=q.seed;
    const expected=Math.pow(Math.pow(r,n),m/n);
    assert.ok(Math.abs(expected-rational(q.answer))<1e-10,q.title);
  }
  assert.equal(rootStatus(-125,3),"Root -5");
  assert.equal(rootStatus(81,4),"Root 3");
  assert.equal(rootStatus(-45,3),"Root between -4 and -3");
  assert.equal(rootStatus(-4,2),"No real root");
  assert.equal(rootStatus(0,4),"Root 0");
  assert.equal(positivePowers(0,0),"1");
  assert.equal(positivePowers(-3,2),"y² / (x³)");
  assert.equal(positivePowers(0,-1),"1 / (y)");
  assert.match(labs.cancelPowers.result([3,3]),/Index 0 · 1 · x ≠ 0/);
});

test("2.5 substitute each answer into the original exponential equation, including changed bases",()=>{
  const equations=((x:number)=>[
    [4**x,64],[3**x,243],[8**x,64],[7**x,1],[2**x,64],[10**x,100000],[5**x,1/25],[2**x,1/32],
    [3*2**x,96],[5**x/25,125],[7**4,49*7**(-x)],
    [3**(2*x),27],[2**(x+5),4**x],[8**x,4**(x+2)],[5**(2*x-1),1/125],
    [16**x,2**(x+6)],[9**(x-1),3**(x+2)],[4**(x+3),2**(x+1)],[2**(3*x+1),2**(x+6)]
  ]);
  deck.fullLesson.slice(184,203).forEach((q,i)=>{
    const [left,right]=equations(rational(q.answer))[i];
    assert.equal(left,right,q.title);
    assert.equal(exponentAnswer(q.seed),"x = "+q.answer);
  });
  assert.equal(exponentAnswer(deck.fullLesson[203].seed),"No solution");
  assert.equal(exponentAnswer(deck.fullLesson[204].seed),"All real x");
  assert.equal(exponentAnswer(deck.fullLesson[207].seed),"x = 5");
});
