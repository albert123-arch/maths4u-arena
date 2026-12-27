import assert from "node:assert/strict";
import test from "node:test";
import {amUnitVectorsDeck as deck} from "../src/lib/public-am-unit-vectors-deck";
import {unitTrial,rootLabel} from "../src/lib/public-am-unit-vectors-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 13.2 · position vectors, lengths and exact unit components",()=>{
  checkAdditionalHour(deck,"vectors-length",21,[
    [-2,1],"~-\\overrightarrow{PO}~",[3,4],[-2,1],"Subtract ~2\\mathbf i~",
    5,"~\\sqrt{29}~",5,[-4,4],-2,
    "3/5,-4/5","~(-\\mathbf i+\\mathbf j)/\\sqrt2~","~-\\mathbf j~","-4/5,3/5","1/4","Its length is zero, so the division is undefined.",
    "8/5,6/5","9/5,12/5","~-4\\mathbf j~","1/5,7/5","-2/5,2/5",
    "~\\mathbf i~|~(-3\\mathbf i+4\\mathbf j)/5~|~-\\mathbf j~","-3/5","-4/5,4/5",5,"25/49",[0,1],
    [-3,4],"4/5,-3/5","-5/13"
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(11,"0.6","-8/10")&&ok(21,"0.4","-0.4")&&ok(30,"-10/26"));
  for(const [n,...a] of [[1,2,-1],[4,4,-3],[6,25],[8,-5],[9,4],[10,4],[11,.6,.8],[14,-4,3],[15,4],[17,4,3],
    [18,-1.8,-2.4],[20,1.2,-1.6],[21,.4],[23,.6],[24,-.8],[25,-5],[26,.51],[27,1],[28,3,-4],[29,-.8,.6],[30,.385]])assert(!ok(n,...a.map(String)));
});

test("Position depends on the reference point and magnitude is a distance",()=>{
  for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
    const p=unitTrial("amMoveOrigin",[x,y,a,b,0,2]);
    assert.deepEqual(p.vector,[a-x,b-y]);
    assert(Math.abs(p.r-Math.hypot(a-x,b-y))<1e-10);
    assert.equal(p.r,unitTrial("amVectorSize",[x-a,y-b,0,2]).r);
  }
  assert.equal(rootLabel(0),"0");assert.equal(rootLabel(49),"7");assert.equal(rootLabel(29),"√29");
});
test("An arrow on the same ray has a positive scale factor and a reverse arrow a negative one",()=>{
  for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let r=1;r<=5;r++)for(const sign of [0,1]){
    const d=unitTrial("amScaleDirection",[a,b,r,sign,2]);
    const u=unitTrial("amShrinkToOne",[a,b,1,0,2]);
    if(!a&&!b){assert.equal(d.scaled,null);assert.equal(u.unit,null);continue;}
    assert(d.scaled&&u.unit);
    assert(Math.abs(Math.hypot(...u.unit)-1)<1e-10);
    assert(Math.abs(Math.hypot(...d.scaled)-r)<1e-10);
    const [x,y]=d.scaled;
    assert(Math.abs(a*y-b*x)<1e-10);
    assert.equal(a*x+b*y<0,!!sign);
    assert.deepEqual(u.scaled,u.unit);
  }
});
test("A common denominator gives an exact test even when the grid rescales",()=>{
  for(let a=-13;a<=13;a++)for(let b=-13;b<=13;b++)for(let c=1;c<=13;c++){
    const d=unitTrial("amUnitCandidate",[a,b,c,1,2]);
    assert.equal(d.note.endsWith("Unit vector"),Math.abs(Math.hypot(a/c,b/c)-1)<1e-10);
    assert(Math.max(Math.abs(a),Math.abs(b),c)<=d.stride*5);
  }
});
