import test from "node:test";
import assert from "node:assert/strict";
import {circleSymmetryDeck as deck} from "../src/lib/public-circle-symmetry-deck";
import {checkLesson} from "./public-lesson-checks";
import {chord,chordDepth,touchPair} from "../src/lib/public-circle-symmetry-tools";

test("19.3 covers all three symmetry facts for circles",()=>{
  checkLesson(deck,[
    [9,9],[12,24],[7,14],[8,15],
    [12,34],[90,17],[32,116],[54,72],
    [17,34],[8,90],[3,3],"OM is perpendicular to AB|OM bisects angle AOB","AB is longer than CD|Both perpendicular bisectors contain O",
    [8,4],[25.5,51],[12,30],[15,7,8],
    [24,48],[52,38],[15,18],
    [12,24],[16,20],[26,24]
  ],[1,5,9,14,18,21],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],4);
});

test("chords, tangents and true arc depths satisfy independent right triangles",()=>{
  for(let r=5;r<=30;r++)for(let d=0;d<=26;d++){
    const half=chord(r,d);
    if(d>=r)assert.equal(half,null);
    else assert.ok(Math.abs(half!**2+d*d-r*r)<1e-8);
  }
  for(let h=3;h<=24;h++)for(let d=1;d<=12;d++){
    const {r,offset}=chordDepth([h,d]);
    assert.ok(Math.abs(Math.hypot(h,offset)-r)<1e-8);
    assert.ok(Math.abs(r-offset-d)<1e-8);
  }
  function check(p:ReturnType<typeof touchPair>){
    const {r,x,y,length,op}=p;
    assert.ok(Math.abs(Math.hypot(x,y)-r)<1e-8);
    assert.ok(Math.abs(Math.hypot(op-x,y)-length)<1e-8);
    assert.ok(Math.abs(x*(op-x)-y*y)<1e-8);
  }
  for(let r=4;r<=25;r++)for(let l=3;l<=30;l++)check(touchPair("csTangent",[r,l]));
  for(let angle=30;angle<=130;angle+=2){
    const p=touchPair("csAngle",[angle]);
    check(p);
    assert.ok(Math.abs(360*Math.atan2(p.y,p.op-p.x)/Math.PI-angle)<1e-8);
  }
});
