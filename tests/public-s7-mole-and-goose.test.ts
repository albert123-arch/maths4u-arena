import test from "node:test";
import assert from "node:assert/strict";
import {moleGooseDeck as deck} from "../src/lib/public-s7-mole-and-goose-deck";
import {checkLesson} from "./public-lesson-checks";
import {trails,trailCheck} from "../src/lib/public-s7-mole-and-goose-tools";

test("Distinguish a shared marker from a simultaneous arrival",()=>{
  checkLesson(deck,[
    [9,3,21],
    [4,17,15],[3,12,0],
    [14,3,2,32],
    "One trail is always even and the other always odd","They share mark 12|Goose stays 10 ahead|They never finish a round together",
    [3,4,21],[9,21,12],[10,16]
  ],[1,2,4,5,7],[1,2,3,4,5,6,7,8,9],2);
});

test("Compare cycle predictions with direct enumeration over every pair of starts and steps",()=>{
  for(let a=0;a<=12;a++)for(let b=0;b<=12;b++)for(let d=1;d<=9;d++)for(let e=1;e<=9;e++){
    const {common,sync,always,repeat}=trailCheck([a,d,b,e]);
    const {mole,goose,both}=trails([a,d,b,e,180]);
    assert.equal(common,both[0]??null);
    if(common!==null)assert.equal(both[1]-common,repeat);
    assert.equal(always,a===b&&d===e);
    const round=mole.findIndex((x,i)=>x===goose[i])+1;
    assert.equal(always?1:sync,round||null);
  }
});
