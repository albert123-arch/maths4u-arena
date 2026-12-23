import test from "node:test";
import assert from "node:assert/strict";
import {likeTermsDeck as deck} from "../src/lib/public-s7-like-terms-deck";
import {checkLesson} from "./public-lesson-checks";
import {assessExpression} from "../src/lib/public-expression-check";
import {stripSum,termPyramid} from "../src/lib/public-s7-like-terms-tools";

test("Stage 7 · like terms, product order, sum pyramids and fractional pieces",()=>{
  checkLesson(deck,[
    "8x","x = 2","7x","6x+3y","8x+7","3x+5y",
    "6x+8","5x+4","10x","10x+6","4x+8","4x",
    [5,5],[2,7],[-4,6],[0,7],[5,-5],[-1,-2],
    "3x","-3x","-x","2x","-3x","8x",
    "4x+6y","-8x-2y","5x+5y","-7y","x+y","-3x-4y",
    "6x","6x-6y",[5,6],[5,7],[0,8],[-2,1,-1],[4,3],
    "2xy","8xy","6xy","-5xy","9xy+x","2xy+3y","5xy+5x","4y","3xy+3x-2y","-5xy+x-y",
    "5xy","7xy","5xy","5xy+2x","-2xy+3y","2x^2+7x","5x^2-2x","4x+5","x = 2 and y = 3",
    "5x-3y","6xy-3x","7x","4x","-4y",
    "3x/5","x/2","5x/6","7x/12","3x/2","-x/2","7x/12",
    "-3x+5y","7xy+2x","4x-4y"
  ],[1,7,13,19,25,31,38,48,57,62,69],[1,2,4,6,7,10,12,13,16,18,19,22,24,25,28,30,31,32,36,38,42,47,48,50,53,56,57,59,61,62,64,67,69,70,71],8);
});

test("Collected answers accept reordering and reject unfinished sums and wrong letter parts",()=>{
  const check=(n:number,s:string)=>assessExpression(deck.fullLesson[n-1],[s]).correct;
  for(const [n,ok,bad] of [[1,"8*x","3x+5x"],[22,"2x","11x-8x-x"],[32,"-6y+6x","6x-3y-3y"],
    [38,"2yx","xy+yx"],[53,"7x+2x²","2x+7x"],[69,"5y-3x","-3x+5x"],[70,"2x+7yx","7x+2xy"]] as const){
    assert.ok(check(n,ok),ok);
    assert.ok(!check(n,bad),bad);
  }
  assert.ok(check(66,"1.5x"));
  assert.ok(!check(67,"x/2"));
  assert.equal(termPyramid([7,-4,-2,1])[5],"5x−8y");
  assert.equal(termPyramid([5,-3,1,0])[5],"0");
});

test("Every pair of signed fraction strips agrees with exact cross multiplication",()=>{
  for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)for(let d=2;d<=12;d++)for(let e=2;e<=12;e++)for(const sub of [0,1]){
    const {num,den}=stripSum([a,d,b,e,sub]);
    assert.ok(den>0);
    assert.equal(num*d*e,den*(a*e+(sub?-b:b)*d));
  }
});
