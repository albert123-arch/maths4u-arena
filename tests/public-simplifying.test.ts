import test from "node:test";
import assert from "node:assert/strict";
import {simplifyingDeck as deck} from "../src/lib/public-simplifying-deck";
import {checkLesson} from "./public-lesson-checks";
import {assessExpression} from "../src/lib/public-expression-check";
import {simplifyingLabs as labs,matched,quotient,termKinds} from "../src/lib/public-simplifying-tools";
import {publicLessonFor} from "../src/lib/public-lesson";

test("2.3 two readers, full route, signed terms, quotients and timed coverage",()=>{
  assert.equal(publicLessonFor("igcse-0580-manipulation-collect-like-terms")?.path,deck.path);
  assert.equal(publicLessonFor("igcse-0580-af-factorise-and-restrict")?.path,deck.path);
  checkLesson(deck,[
    "3x|8x","x|−2x|11x","−8|0.4","−yx|5xy|2yx","−x²|3 × x × x",-1,"yx²|−8x²y|4xyx",4,"3y","1|3|4",
    3,3,-6,1,0,1,-8,-1,9,6,-11,-4,
    "-3x","6x","-4y","-p","u","-9t","-m","12d","7v","-15k","-3x","8r",
    "8x+3y","2x-6y","-3x-4y","y","-7x+8y","7x+7y","x-y","-6x",9,"-x+y",[6,-8],"x − y + y − x|3x − 4y + 4y − 3x",
    "x^2+7x","-4x^2+x","2x^2+5","2x^2-3x+2","-x^2-8","-2x+4","-3x^2+7x+3","3x^2-6x-3",12,4,
    "14x+2","14x+10","20x+8","20x","8x+14",7,"18x+4",6,"Perimeter","14x+8",
    "21xy","-20xy","12xy","-8xy","xy","11xy","-54xy","-48xy","4x + 6y|24xy",-7,0,"3x × (−6y)|−2y × 9x","24xy","(-2, -6)|(1, 12)|(3, 4)",
    "12x^2","-10x^3","-7y^2","12x^2y^2","8x^3y","-6x^4","8x^3y^3","-15xy^3","-x^4y^2","15x^4y^2","6y^5","-2x^6",3,"-6x^2y^3",
    "14xy","20xy","24xy","6xy","25x^2","9y","15xy",6,"25xy","42xy",168,
    "4x","-4x^2","-2x","3x","x","-x^2","3x^2","-4x^3",3,"2 / x²","3/4","3x / 4","3x^2y","2y^2",
    2,-3,-5,4,"Undefined",-7,"None","−2|4",-4,"They agree for every non-zero x","x only",5,
    "3x+2","4x-5","-2x+7","-3x-2","x-6","6x+1","-x+9","3x-1",2,"10x^2-35x","6x² − 4x|x + x³",4,"x+2",[12,-20],0,"−4x + 5",
    "4x-5y","-12x^3y^2",[0,-8]
  ],[1,11,23,35,47,57,67,81,95,106,120,132,148],[1,7,11,19,24,32,35,43,47,55,57,62,66,67,75,81,90,95,103,106,115,120,127,132,140,146,148,149,150],11);
});

test("2.3 check collected form separately from polynomial equivalence",()=>{
  const check=(n:number,input:string)=>assessExpression(deck.fullLesson[n-1],[input]);
  for(const [n,alt,unfinished] of [
    [23,"−3*x","6x-11x+2x"],[35,"3y + 8x","3x+4y+5x-y"],[47,"7x+x²","x*x+7x"],
    [57,"2+14x","2(7x+1)"],[67,"21yx","3x*7y"],[81,"12x²","12xx"],[89,"-y²x⁴","-x^3xy^2"],
    [90,"15*y^2*x^4","5*3*x^4*y^2"],[118,"3yx²","x*x*3y"],[144,"2 + x","x+4-2"]
  ] as const){
    assert.equal(check(n,alt).correct,true,n+" "+alt);
    assert.equal(check(n,unfinished).correct,false,n+" "+unfinished);
    assert.match(check(n,unfinished).message,/Collect like terms/);
  }
  for(const q of deck.fullLesson.filter(q=>q.format==="collected")){
    assert.equal(check(q.n,q.answer+"+1").correct,false);
    assert.equal(check(q.n,q.answer+"+x-x").correct,false);
    assert.equal(check(q.n,"?").correct,false);
  }
});

test("2.3 signed totals, groups of factors and gaps in rational expressions",()=>{
  const powers=(k:string)=>k.replace(/(.)²/g,"$1$1").split("").sort().join("");
  for(const [i,left] of termKinds.entries())for(const [j,right] of termKinds.entries())
    assert.equal(matched(i,j),powers(left)===powers(right));
  for(const q of deck.fullLesson.slice(10,18))assert.equal(q.seed.reduce((a,b)=>a+b),+q.answer);
  for(const q of deck.fullLesson.slice(105,113)){
    const [a,b,m,n]=q.seed;
    for(const x of [-3,2,5]){
      const [,sign,coefficient,power]=/^(-?)(\d*)x(?:\^(\d))?$/.exec(q.answer)!;
      const expected=(sign?-1:1)*Number(coefficient||1)*x**Number(power||1);
      assert.equal(a*x**m/(b*x**n),expected);
    }
  }
  for(const q of deck.fullLesson.slice(131,139)){
    const [a,b,c]=q.seed;
    assert.equal(q.answer,(a===1?"":a===-1?"-":a)+"x"+(b>0?"+":"")+b);
    for(const x of [-3,1,4])assert.equal((a*c*x*x+b*c*x)/(c*x),a*x+b);
  }
  assert.match(quotient([-12,-4,2,2]),/3 · x ≠ 0$/);
  assert.match(quotient([0,3,2,1]),/· 0 · x ≠ 0/);
  assert.match(quotient([8,0,3,1]),/No value/);
  assert.match(quotient([6,-8,1,3]),/−3 \/ \(4x²\)/);
  assert.match(quotient([-9,3,1,0]),/−3x · all real x/);
  for(let k=-5;k<=5;k++){
    assert.match(labs.missingPoint.result([0,k,k]),/No value/);
    assert.match(labs.missingPoint.result([0,k,k+1]),/Value 0/);
  }
});
