import test from "node:test";
import assert from "node:assert/strict";
import {reverse9Deck as deck} from "../src/lib/public-s9-formulae-deck";
import {checkLesson} from "./public-lesson-checks";
import {inverseChain9,outlineArea9,cubeStack9,shiftedFace9,sheet9} from "../src/lib/public-s9-formulae-tools";

test("recover dimensions and choose appropriate inverse operations",()=>{
  checkLesson(deck,[
    "V",5,"Square root of (A/6)",9,"Add 9",-65,-2,75,
    "y-11","y+8","y/9","6x","(y-7)/4","(y+12)/5","(y-12)/3","7y+3","2+e-f",12,7,12,
    "v/a",18,4,200,"V divided by (πr²)",12,"Divide by πh and take the positive square root",18,20,
    [-4,4],1,7,"Cube root of ((y − 5)/2)",-3,11,"Square root of (c² − a²)",15,"No real length is possible",0.5,
    "2A divided by (a + b)",9,13,"2rL + πr²","(A − πr²) divided by 2r",18,"(P − 2L) divided by 2π",6,
    27,"27x^3",4,"3s²/4",4,16,"3√3 s²/2",6,"1/2",
    "(y+3)/8",0.4,5
  ],[1,9,21,30,40,48,57],[1,3,7,8,11,13,15,17,20,21,23,27,30,34,36,39,42,44,47,50,51,54,55,57,58,59],8);
});

test("Inverse power inputs, regular hexagon dissections and separated cube volumes agree",()=>{
  for(let x=-12;x<=12;x++)for(const k of [1,2,3]){
    const r=inverseChain9([x,5,-3,k]);
    assert.equal(5*r.back**k-3,r.y);
  }
  for(let x=1;x<=30;x++){
    const h=Math.sqrt(x*x-(x/2)**2);
    assert.ok(Math.abs(outlineArea9([3,x,1,1]).area-(2*h*x+2*h*x/2))<1e-8);
  }
  for(let n=1;n<=4;n++)for(const angle of [0,33,90,260]){
    const {blocks,edge,mesh}=cubeStack9([n,3,50,angle]);
    assert.equal(new Set(blocks.map(b=>b.shift.join())).size,n**3);
    assert.equal(edge**3,blocks.length*27);
    for(const b of blocks)assert.ok(shiftedFace9(mesh,b.shift,angle,10).length>=2);
  }
  for(let t=1;t<=30;t++){
    const r=sheet9([18,t]);
    assert.ok(Math.abs(Math.sqrt(18/r.score)-r.t)<1e-8);
  }
});
