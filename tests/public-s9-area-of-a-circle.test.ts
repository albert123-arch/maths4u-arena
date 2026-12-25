import test from "node:test";
import assert from "node:assert/strict";
import {circleArea9Deck as deck} from "../src/lib/public-s9-area-of-a-circle-deck";
import {checkLesson} from "./public-lesson-checks";
import {badge9,gridCount9} from "../src/lib/public-s9-area-of-a-circle-tools";

test("Estimate circular area and design a compound logo",()=>{
  checkLesson(deck,[
    8,"The edges become less wavy and the area stays the same.",46,4,50,
    81,169,"63.62",78.5,24,6400,
    32,"78.5",108,[128,8],[180,18],25,39,
    16,25,128,[64,32],75,"162.3",91,"Two rectangles|Four triangles|One rectangle and two triangles",
    49,27,[100,25]
  ],[1,6,12,19,27],[1,2,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29],5);
});

test("Grid bounds enclose disc area and logo components fit within their frame",()=>{
  for(let r=2;r<=14;r++){
    const {full,part,cells}=gridCount9(r);
    assert.equal(cells.length,4*r*r);
    assert.ok(full<Math.PI*r*r&&full+part>Math.PI*r*r);
    assert.equal(part%4,0);
  }
  for(let code=0;code<256;code++){
    const choices=Array.from({length:4},(_,i)=>1+(code>>(2*i)&3));
    const {area,frame}=badge9([8,...choices]);
    const check=64+choices.reduce((total,item)=>total+[0,16,32,8*Math.PI,0][item],0);
    assert.ok(Math.abs(check-area)<1e-10);
    assert.ok(area>=64&&area<=.75*frame);
  }
});
