import test from "node:test";
import assert from "node:assert/strict";
import {recognisingCongruentDeck as deck} from "../src/lib/public-s7-recognising-congruent-shapes-deck";
import {checkLesson} from "./public-lesson-checks";
import {diamond,labelledTriangle,pairs} from "../src/lib/public-s7-recognising-congruent-shapes-tools";

test("Characterise congruent shapes by corresponding sides and angles",()=>{
  checkLesson(deck,[
    "Congruent","Slide it 8 cm|Turn it through 90°|Flip the tracing over",[3,4,2],
    "The corner angles differ",[2,8],[45,4],
    [3,4,5],[12,13,30],"Angle MNP",[30,60],[90,45,45],[20,96],
    "2 by 10 and 4 by 5","5 m by 7 m","They have matching angles but different sizes","Their perimeters agree|Their corresponding angles agree|Their corresponding sides agree|They cover equal areas",
    [6,8,0],[26,24,10],180
  ],[1,4,7,13,17],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],6);
});

test("A turn or flip preserves distances and follows the same named partners",()=>{
  const length=([x,y]:number[],[a,b]:number[])=>Math.hypot(a-x,b-y);
  for(let id=1;id<=4;id++)for(let i=1;i<=6;i++)for(let k=0;k<=360;k+=15)for(let f=0;f<=1;f++){
    const {first,second,edge}=labelledTriangle([id,i,k,f,3]);
    assert.equal(edge,pairs[i-1][2]+pairs[i-1][0]);
    for(let j=0;j<3;j++)assert.ok(Math.abs(length(first[j],first[(j+1)%3])-length(second[j],second[(j+1)%3]))<1e-10);
  }
  for(let a=45;a<=135;a+=5){
    const p=diamond(5,a);
    for(let i=0;i<4;i++)assert.ok(Math.abs(length(p[i],p[(i+1)%4])-5)<1e-10);
    assert.equal(Math.abs(length(p[0],p[2])-length(p[1],p[3]))<1e-10,a===90);
  }
});
