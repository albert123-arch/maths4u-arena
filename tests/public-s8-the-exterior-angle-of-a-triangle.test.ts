import test from "node:test";
import assert from "node:assert/strict";
import {triangleTurnsDeck as deck} from "../src/lib/public-s8-the-exterior-angle-of-a-triangle-deck";
import {checkLesson} from "./public-lesson-checks";
import {starPath,triangleTurnsLabs} from "../src/lib/public-s8-the-exterior-angle-of-a-triangle-tools";

test("Stage 8 exterior angles, parallel cuts and a five-tip proof",()=>{
  checkLesson(deck,[
    [63,117],"a + b = e",[97,107],[111,41],[78,46],
    [73,34],[61,58],[60,120],[84,96],[46,69],
    [53,75],[33,99],[47,75,58],"Left and middle",126,
    [141,65],[60,74],46,"A relationship involving the third line",
    145,15,[114,138,108],[54,109],[132,118],"It stays the same",
    85,[100,80],82,
    210,90,[3,540],[900,360],[102,78],
    36,42,[68,66,46],
    117,65,105
  ],[1,6,11,16,20,26,29,34,37],[1,2,3,5,6,8,9,11,13,14,15,16,18,19,20,22,23,25,26,28,29,31,33,34,36,37,38,39],7);
});

test("Each measured star tip agrees with the turn model from regular to uneven point spacings",()=>{
  for(let c=-18;c<=18;c+=2)for(let d=-18;d<=18;d+=2){
    const {positions,tips,turned}=starPath([c,d,5,1]);
    const p=positions.map(a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)]);
    for(const [i,[x,y]] of p.entries()){
      const bearing=(j:number)=>Math.atan2(p[j%5][1]-y,p[j%5][0]-x);
      const measured=Math.acos(Math.cos(bearing(i+2)-bearing(i+3)))*180/Math.PI;
      assert.ok(Math.abs(measured-tips[i])<1e-8);
    }
    assert.equal(turned,720);
  }
  assert.match(triangleTurnsLabs.s8Exterior.result([74,106,0,0]),/No triangle/);
  assert.match(triangleTurnsLabs.s8Exterior.result([74,105,1,1]),/ACD = 179°/);
});
