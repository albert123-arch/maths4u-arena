import test from "node:test";
import assert from "node:assert/strict";
import {solidSymmetryDeck as deck} from "../src/lib/public-solid-symmetry-deck";
import {checkLesson} from "./public-lesson-checks";
import {axisTest,spin,trialPlane} from "../src/lib/public-solid-symmetry-tools";

test("19.2 specifies a mirror plane or rotation axis on ten solids",()=>{
  checkLesson(deck,[
    [6,10],[1,4],"Through apex and a base diagonal|Through apex and midpoints of opposite base sides",
    [2,3],[2,5],[3,6,9],
    [3,4],[5,1],[3,3,7],[6,6],
    [4,0],[6,5],[1,0],
    [90,180,270],[120,3],[180,2],[3,4,6],
    [120,3],[5,2],[4,2],[72,216],
    [3,3],[2,1],[4,1],
    [7,6],[120,90],[1,5]
  ],[1,4,7,11,14,18,22,25],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27],2);
});

test("mirror sections are coplanar and offsets break each centre symmetry",()=>{
  const expected=[3,5,9,4,6,7,4,5,9,8];
  for(let id=1;id<=10;id++){
    let hit=0;
    for(let i=1;i<=9;i++)for(let k=-4;k<=4;k++){
      const offset=k/20,d=trialPlane([id,i,offset]);
      assert.ok(d.cuts.length>=3);
      if(d.hit){assert.equal(k,0);hit++;}
      for(const pt of d.cuts){
        assert.ok(Math.abs(pt.reduce((s,x,j)=>s+x*d.n[j],0)-offset)<1e-7);
        assert.ok(d.reflect(pt).every((x,j)=>Math.abs(x-pt[j])<1e-7));
      }
    }
    assert.equal(hit,expected[id-1]);
  }
});

test("3D matches agree with the independently counted axes",()=>{
  const byAxis=[[2,4,4,3,5,6,4,5,Infinity,Infinity],[2,2,4,2,2,2,1,1,2,1],
    [1,1,3,1,1,1,1,1,1,1],[1,1,2,1,1,1,1,1,1,1]];
  for(const [k,orders] of byAxis.entries())for(const [i,order] of orders.entries()){
    for(const angle of [0,17,30,45,60,72,90,120,144,180,216,240,270,288,300,359,360]){
      const d=axisTest([i+1,k+1,angle]);
      assert.equal(d.order,order);
      assert.equal(d.hit,order===Infinity||angle%(360/order)===0);
      const p=d.solid.mesh.points[1],q=spin(p,d.vector,angle);
      assert.ok(Math.abs(Math.hypot(...p)-Math.hypot(...q))<1e-7);
      assert.ok(spin(q,d.vector,-angle).every((x,j)=>Math.abs(x-p[j])<1e-7));
    }
  }
});
