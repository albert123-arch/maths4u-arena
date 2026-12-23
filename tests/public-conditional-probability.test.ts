import test from "node:test";
import assert from "node:assert/strict";
import {conditionalProbabilityDeck as deck} from "../src/lib/public-conditional-probability-deck";
import {checkLesson} from "./public-lesson-checks";
import {conditionalPaths} from "../src/lib/public-conditional-probability-tools";

test("Filter paths and reverse a condition in surveys and sequential draws",()=>{
  checkLesson(deck,[
    "25","RR|RB","1/3","5/8",
    "4/7,3/7","5/7","5/14","15/56","15/28","25/28",[0,0],
    [12,20,12],"2/9","1/2","3/8",
    "3/5,5/9","1/3","4/15","2/15","7/15","8/15,12/25",
    "1/8","1/36","2/9","7/18","7/8",
    [16,13],"13/24",[20,11],"39/70","39/59",
    [6,6,6,2],"1/2","1/3","1/2","1/7","Undefined",
    "1/3","4/5","6/7","8/9",1,
    "1/4","1/5,3/4","12/25","29/50","The routes have different chances",
    "3/10,6/25","4/9","5/23","1/6","7/24","4/7",
    "7/15","1/5","15/23"
  ],[1,5,12,16,22,27,32,38,43,48,54],[1,2,4,5,7,9,12,14,15,16,18,21,22,24,26,27,28,31,32,34,36,38,40,42,43,45,46,48,50,53,54,55,56],6);
});

test("Without replacement, enumerate individual pairs with a red anywhere and a red finish",()=>{
  for(let a=1;a<=9;a++)for(let b=1;b<=9;b++){
    const tiles=Array.from({length:a+b},(_,i)=>i),pairs=tiles.flatMap(x=>tiles.filter(y=>y!==x).map(y=>[x,y]));
    const result=conditionalPaths("cpDraw",[a,b,5,5]);
    assert.equal(result.total,pairs.length);
    assert.equal(result.n,pairs.filter(([x,y])=>x<a||y<a).length);
    assert.equal(result.k,pairs.filter(([,y])=>y<a).length);
  }
  assert.equal(conditionalPaths("cpDraw",[1,1,1,8]).probability,null);
});
test("Use path weights across unequal forks and handle empty rows",()=>{
  for(let pool=0;pool<=8;pool++)for(let mask=0;mask<=15;mask++){
    const v=[1,3,2,1,1,5],p=conditionalPaths("cpRoutes",[...v,mask,pool]);
    assert.equal(p.k+conditionalPaths("cpRoutes",[...v,15-mask,pool]).k,p.n);
    assert.equal(p.total,72);
  }
  assert.equal(conditionalPaths("cpRoutes",[1,3,2,1,1,5,1,3]).probability,"4/7");
  assert.equal(conditionalPaths("cpTable",[0,0,6,8,1,1]).probability,null);
  assert.equal(conditionalPaths("cpTable",[0,0,6,8,1,3]).probability,"0");
});
