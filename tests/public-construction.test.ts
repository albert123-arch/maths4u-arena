import test from "node:test";
import assert from "node:assert/strict";
import {constructionDeck as deck} from "../src/lib/public-construction-deck";
import {checkLesson} from "./public-lesson-checks";
import {arcSetup,constructionResult,intersections} from "../src/lib/public-construction-tools";

test("3.6 original paper constructions, worked methods and the timed route",()=>{
  checkLesson(deck,[
    6.7,4,"The distance between the tips",
    48,[42,57],2,21,
    "Extend both arcs without changing the openings","They touch on AB",0,
    "39 mm|55 mm|76 mm",43.5,"PA = PB and QA = QB","Use the same opening at both ends",
    60,224,
    "The perpendicular bisectors of AB and CD","The centre lies somewhere on this line",
    69,"Centre B, opening 54 mm",46
  ],[1,4,8,11,15,17,19],[1,3,4,6,9,11,13,15,17,19,20,21],6);
  const answers=deck.fullLesson.filter(q=>!q.choices).map(q=>q.answer);
  assert.deepEqual(answers,[(84-17)/10,63-59,48,[42,57],2,(84+59+67)/10,0,87/2,2*Math.sqrt(50**2-40**2),4*56,93-24,90/2+1].map(String));
  assert.equal(constructionResult("rulerMark",[24,93]),"69 mm · 6.9 cm");
  assert.equal(constructionResult("compassCopy",[64,61,3]),"Copy 3 mm too short");
  assert.equal(constructionResult("compassCopy",[64,66,3]),"Copy 2 mm too long");
  assert.equal(constructionResult("sssBuilder",[80,35,45,4]),"One contact on the baseline · no triangle");
});
const close=(x:number,y:number)=>assert.ok(Math.abs(x-y)<1e-7);
test("3.6 all possible base lengths and compass openings agree with the triangle inequality and Euclidean distances",()=>{
  for(let base=25;base<=100;base++)for(let a=25;a<=100;a++)for(let b=25;b<=100;b++){
    const hit=intersections(base,a,b);
    const spare=base+a+b-2*Math.max(base,a,b);
    assert.equal(hit.count,spare<0?0:spare===0?1:2);
    if(!hit.count)continue;
    close(Math.hypot(hit.x,hit.h),a);
    close(Math.hypot(base-hit.x,hit.h),b);
    if(spare===0)assert.equal(hit.h,0);
    else assert.ok(hit.h>0);
  }
});
test("3.6 equal arcs retain both crossings, bisect AB and keep the whole construction visible",()=>{
  for(let base=25;base<=100;base++)for(let r=25;r<=100;r++){
    const frame=arcSetup("rhombusBuilder",[base,r,4]);
    const {ratio,a,b,c,h,hit}=frame;
    assert.equal(hit.count,2*r===base?1:2*r>base?2:0);
    assert.ok(a-r*ratio>=33&&b+r*ratio<=487&&h<121);
    if(hit.count!==2)continue;
    close(c,(a+b)/2);
    close(Math.hypot(a-c,h)/ratio,r);
    close(Math.hypot(b-c,h)/ratio,r);
    close(frame.h,arcSetup("bisectorBuilder",[base,r,4]).h);
  }
  const example=arcSetup("rhombusBuilder",[80,50,4]);
  close(2*example.h/example.ratio,60);
});
