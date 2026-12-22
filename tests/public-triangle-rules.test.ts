import test from "node:test";
import assert from "node:assert/strict";
import {triangleRulesDeck as deck} from "../src/lib/public-triangle-rules-deck";
import {checkLesson} from "./public-lesson-checks";

test("15.6 follows every opposite pair, admissibility, hinge and return-bearing prompt",()=>{
  checkLesson(deck,[
    40,44,5,16.9,5,[45.6,134.4],[62.1,117.9],[29,19],15,86,134.4,"22.86","9.54","44.57","24.08","41.70","36.66",14.5,
    33.9,[62.4,117.6],[56.8,123.2],[46.9,133.1],[65.5,114.5],[85.5,94.5],130,"5.69",0,"30°",23.5,"12.57",1,9.3,"6.88",[5,10],
    17,"BAC","13.06","16.00",0,0.6,53.1,"Obtuse",115,0.9,
    [208,14.4],73.8,[48.2,73.4],"15.85",44.1,83.9,126.9,28.1,25.1,65,"15.42","202","3.25",
    38.1,[77,103],110
  ],[1,19,35,45,58],[1,3,4,6,10,17,19,21,25,28,30,34,35,36,38,41,43,45,49,52,54,55,56,58,59,60],5);
});
import {swing,triangle,hinge,opposite,voyage} from "../src/lib/public-triangle-rules-tools";

const rad=Math.PI/180;
test("open-ray intersections agree with independently filtered sine solutions",()=>{
  for(let A=1;A<180;A++)for(const a of [3,5,7,8,10,12,15,20])for(const b of [5,8,10,12,14]){
    const ratio=b*Math.sin(A*rad)/a,B=Math.asin(Math.min(1,ratio))/rad;
    const angles=ratio>1+1e-9?[]:(Math.abs(ratio-1)<1e-9?[90]:[B,180-B]).filter(x=>x+A<180-1e-9);
    const {solutions}=swing([A,a,b]);
    assert.equal(solutions.length,angles.length);
    solutions.forEach((t,i)=>{
      assert.ok(Math.abs(t.B-angles[i])<1e-5);
      assert.ok(Math.abs(triangle([a,b,t.c])!.A-A)<1e-5);
    });
  }
  assert.equal(triangle([4,9,13]),null);
  assert.equal(opposite([42,138,11]),null);
});

test("sine proportions, hinge lengths and return geometry agree without premature rounding",()=>{
  for(const q of deck.fullLesson){
    const [x,y,z,e]=q.seed;
    if(q.model==="srPair"){
      const {b,c}=opposite(q.seed)!;
      assert.ok(Math.abs(triangle([z,b,c])!.B-y)<1e-7);
    }
    if(q.model==="srHinge"){
      const a=Math.sqrt(x*x+y*y-2*x*y*Math.cos(z*rad));
      assert.ok(Math.abs(hinge(q.seed).a-a)<1e-8);
    }
    if(q.model==="srVoyage"){
      const {included,back}=voyage(q.seed);
      const turn=Math.min(Math.abs(x-z),360-Math.abs(x-z));
      assert.equal(included,180-turn);
      const distance=Math.sqrt(y*y+e*e+2*y*e*Math.cos(turn*rad));
      assert.ok(Math.abs(back!.length-distance)<1e-8);
      if(q.n===56)assert.equal(Math.round(235-Math.asin(10*Math.sin(70*rad)/distance)/rad),Number(q.answer));
    }
  }
  assert.equal(voyage([25,18,205,18]).back,null);
});
