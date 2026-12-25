import test from "node:test";
import assert from "node:assert/strict";
import {hypotenuse9Deck as deck} from "../src/lib/public-s9-the-hypotenuse-deck";
import {checkLesson} from "./public-lesson-checks";
import {arcPosition9,triples9} from "../src/lib/public-s9-the-hypotenuse-tools";

test("Test whole-number triples and solve for a hypotenuse",()=>{
  checkLesson(deck,[
    10,25,"~\\sqrt{162}~",[9,10],"20.6","98.5",
    29,8,
    "Right-angled","A triangle without a right angle","No triangle",
    50,"Odd squares add in pairs to an even number.",24,37,
    26,122,37,15,
    61,"10, 24, 26|12, 16, 20",15
  ],[1,7,9,12,16,20],[1,2,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22],7);
});

test("Independent exhaustive search by hypotenuse and analytic semicircle construction",()=>{
  const all:number[][]=[];
  for(let c=5;c<=65;c++)for(let a=1;a<c;a++)for(let b=a;b<c;b++){
    if(c*c===a*a+b*b)all.push([a,b,c]);
  }
  for(const n of [5,18,25,37,50,65]){
    const matches=all.filter(t=>t[2]<=n);
    assert.deepEqual(triples9([n,0]),matches);
    assert.deepEqual(triples9([n,1]),matches.filter(t=>t.every(x=>x%2===0)));
    assert.deepEqual(triples9([n,2]),[]);
    for(const gap of [1,2])assert.deepEqual(triples9([n,gap+2]),matches.filter(t=>t[2]-t[1]===gap));
  }
  for(let a=1;a<=50;a++)for(let b=1;b<=50;b++){
    const {diameter:d,x,y}=arcPosition9([a,b]);
    assert.ok(Math.abs(Math.hypot(x,y)-a)<1e-10);
    assert.ok(Math.abs(Math.hypot(d-x,y)-b)<1e-10);
    assert.ok(Math.abs(Math.hypot(d/2-x,y)-d/2)<1e-10);
  }
});
