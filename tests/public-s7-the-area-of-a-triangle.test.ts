import test from "node:test";
import assert from "node:assert/strict";
import {triangleMeasureDeck as deck} from "../src/lib/public-s7-the-area-of-a-triangle-deck";
import {checkLesson} from "./public-lesson-checks";
import {baseProof,roofShape} from "../src/lib/public-s7-the-area-of-a-triangle-tools";

test("Stage 7 perpendicular height, triangle area and compound shapes",()=>{
  checkLesson(deck,[
    "A half-turn matches the pieces.",[84,42],[6,24],[12,30,30],[45,22.5],[10,15,25],[24,24],
    [36,9,27],[16,22],[8,40],[91,45.5],[30,15],[108,9],[77,11],[36,6],[3.5,14,1400],[30,60,2],[54,7.2],
    [18,30,48],[18,36,8],[12,114],[60,15,75],[4,24,84],[120,24,96],[25,5,12],
    [30000,15000,1.5],[300,2100],[63,378],[20,150,0.015],[24,136],"Both designs cover 56 square units.|Each uses half the extra strip.",
    40,16,[27,99]
  ],[1,8,19,26,32],[1,2,3,5,6,7,8,9,10,11,13,14,16,18,19,20,22,23,24,25,26,27,28,29,31,32,33,34],3);
});

test("the construction still gives the half-product outside the base",()=>{
  for(const b of [1,7.5,24])for(const h of [1,8.5,18])for(let x=-10;x<=30;x+=0.5){
    const p=baseProof([b,h,x]);
    assert.equal(p.whole-p.excess,b*h/2);
    assert.equal(p.excess>0,x<0||x>b);
  }
  for(const w of [2,9,24])for(const rise of [1,6,12]){
    const full=roofShape([w,8,rise,0]),cut=roofShape([w,8,rise,1]);
    assert.equal(full.area,cut.area);
    assert.equal(cut.area+cut.triangle,w*(8+rise));
  }
});
