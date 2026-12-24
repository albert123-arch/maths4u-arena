import test from "node:test";
import assert from "node:assert/strict";
import {fourStepsDeck as deck} from "../src/lib/public-s7-four-steps-deck";
import {checkLesson} from "./public-lesson-checks";
import {follow,routeLayers} from "../src/lib/public-s7-four-steps-tools";

test("Justify exactly which finishes are possible and distinguish them from routes",()=>{
  checkLesson(deck,[
    "West, north, east, west|North, north, west, south|South, west, north, north",
    [1,2,3,4,5],"(2, −2)|(−1, −1)|(0, 0)","Each unit step changes the colour|Four steps return to a dark square|Some dark squares are too far away|Two opposite steps use time without changing the finish",
    "The finishing point|The number of vertical steps|The total length walked",[3,3,6],
    [10,5,25,4],
    [2,0,-1,2],"(−4, 1)|(2, 1)|(0, −1)",[1,3,4,6]
  ],[1,2,5,7,8],[1,2,3,4,5,6,7,8,9,10],3);
});

test("Compare every route up to five moves with row counts and spare-step pairs",()=>{
  for(let n=0;n<=5;n++){
    const counts=routeLayers(n),seen=new Map<string,number>();
    for(let i=0;i<4**n;i++){
      const steps=Array.from({length:n},(_,j)=>1+Math.floor(i/4**j)%4);
      const point=follow(steps).at(-1)!.join(",");
      seen.set(point,1+(seen.get(point)??0));
    }
    assert.deepEqual(counts,seen);
    assert.equal(counts.size,(n+1)**2);
    for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++){
      const spare=n-Math.abs(x)-Math.abs(y);
      assert.equal(counts.has(x+","+y),spare>=0&&spare%2===0);
    }
  }
  assert.equal(routeLayers(4).get("2,2"),6);
  assert.equal(routeLayers(4).get("0,0"),36);
});
