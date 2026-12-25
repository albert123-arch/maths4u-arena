import test from "node:test";
import assert from "node:assert/strict";
import {walk9Deck as deck} from "../src/lib/public-s9-polygons-deck";
import {checkLesson} from "./public-lesson-checks";
import {honey9,walkTurns9} from "../src/lib/public-s9-polygons-tools";

test("derive polygon angle sums and track signed turns and shared edges",()=>{
  checkLesson(deck,[
    2,3,900,"n-3","The n − 2 triangles account for every interior angle exactly once",15,
    360,53,-35,2340,15,156,84,
    [540,1080,1620],[45,30,18],40,4.5,36,119,
    6,36,"No, 360 divided by 14 is not an integer",0,12,
    13,24,90
  ],[1,7,14,20,25],[1,2,3,4,6,7,8,9,10,12,13,14,15,17,18,19,20,21,22,23,24,25,26,27],7);
});

test("Signed turns cover a revolution and the geometric edge count agrees with the honeycomb boundary",()=>{
  for(let n=4;n<=12;n++)for(const kind of [1,2,3]){
    const {turns,sum}=walkTurns9([n,kind,n]);
    assert.ok(Math.abs(sum-360)<1e-7);
    assert.ok(Math.abs(turns.reduce((a,b)=>a+180-b,0)-(n-2)*180)<1e-7);
    assert.equal(turns[0]<0,kind===3);
  }
  for(let n=0;n<=6;n++){
    const {tiles,edges}=honey9([n,2]);
    const counts=new Map<string,number>();
    for(const hex of tiles)hex.forEach(([x,y],i)=>{
      const [p,q]=hex[(i+1)%6];
      const key=[Math.round((x+p)*100),Math.round((y+q)*100)].join();
      counts.set(key,(counts.get(key)??0)+1);
    });
    assert.equal(edges,[...counts.values()].filter(m=>m===1).length);
  }
});
