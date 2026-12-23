import test from "node:test";
import assert from "node:assert/strict";
import {expressionWordsDeck as deck} from "../src/lib/public-s7-expression-words-deck";
import {checkLesson} from "./public-lesson-checks";
import {assessExpression} from "../src/lib/public-expression-check";
import {operationPath,triangle24,twoLengths} from "../src/lib/public-s7-expression-words-tools";

test("Stage 7 · from arithmetic to letters, ordered instructions and length expressions",()=>{
  checkLesson(deck,[
    [5,1],[9,-3],[9,7],[17,-5],[-21,-12],[-5,-15],[-24,-4],[0,-7],
    [7,35],[20,23],[24,8],[6,12],[3,48],[9,-6],[18,7],[7,13],
    [12,-5],[8,-5],[27,9],[7,2],[7,28],[18,9],[-5,7],[-20,-8],[20,22],"A variable such as x",
    [7,13],"n+7","x-5","30-p","8b","t/4","3x+2","5y-4","z/2+6",
    [10,25],"An unknown with one required value","k is constant and n is variable",
    "4s","42-a","2x+7","24-2x","24-a-b","2(m+4)",[8,6,8],
    "2(n+9)","2n+9","4(p-3)","4p-3","(p+12)/3","p/3+12",
    "50-2t","18-x/2","(v-30)/3","90-5r","2t-4",[10,28],"Take 2 from x and multiply the difference by 5","13-w/5",
    "6 + 4x|4 × x + 6","At x = 3 the outputs are 10 and 11","3c+1","3(c+1)","3n+5","4(m-2)","2b+6","8+4h",
    "3x+11","3r","3x+4","4p+4","d+10","2(3x+14)","3s+5",
    "An unknown input","(q+6)/4","2x+6"
  ],[1,9,17,27,36,39,46,52,60,68,75],[2,7,10,15,19,26,27,29,32,34,36,37,38,39,42,45,46,47,50,52,55,57,58,60,61,64,66,68,71,74,75,76,77],9);
});

test("Changing the operation order changes the rule, while equivalent spellings grade alike",()=>{
  const check=(n:number,s:string)=>assessExpression(deck.fullLesson[n-1],[s]).correct;
  for(const [i,yes,no] of [
    [30,"30 - p","p - 30"],[32,"0.25t","4/t"],[43,"24-(a+b)","24-a+b"],
    [46,"2n+18","2n+9"],[50,"4+p/3","p+12/3"],[54,"v/3-10","v/3-30"],
    [71,"(6p+9)-(2p+5)","6p+9-2p+5"],[77,"4x+9-(2x+3)","2x+12"]
  ] as const){
    assert.ok(check(i,yes),yes);
    assert.ok(!check(i,no),no);
  }
  assert.deepEqual([0,1,2,3,4,5].map(k=>operationPath([7,3,5,k])[3]),["26","36","4","22/3","-16","8/3"]);
  assert.deepEqual(twoLengths([8,7,11,4,6]),{first:67,second:38});
});

test("All 24 cm triangle settings have three valid sides and retain the stated classification",()=>{
  for(let a=7;a<=11;a++)for(let b=7;b<=11;b++){
    const {along,height,c,kind}=triangle24([a,b]);
    assert.equal(a+b+c,24);
    assert.ok(height>0&&Math.abs(Math.hypot(along,height)-a)<1e-8);
    assert.ok(Math.abs(Math.hypot(c-along,height)-b)<1e-8);
    assert.equal(kind,a===b&&a===c?"Equilateral":a===b||b===c||a===c?"Isosceles":"Scalene");
  }
});
