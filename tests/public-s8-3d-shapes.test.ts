import test from "node:test";
import assert from "node:assert/strict";
import {solidViews8Deck as deck} from "../src/lib/public-s8-3d-shapes-deck";
import {checkLesson} from "./public-lesson-checks";
import {building,elevation,hiddenConfig,cutBox,countCut} from "../src/lib/public-s8-3d-shapes-tools";
import {blockViews} from "../src/lib/public-s7-three-dimensional-shapes-tools";
import {projectSolid} from "../src/lib/public-solid-view";

test("Stage 8 solids, Euler counts and scaled orthographic drawings",()=>{
  checkLesson(deck,[
    "Right view",[4,8],"Triangular prism with an end at the front",
    [6,5,9],[5,5,8],[12,8,18],[9,9,16],[8,6,12],[10,7,15],
    [2,2],24,10,"Cylinder",[2,1,3],
    [8,3],[7,3],[7,4.5],[3,1],[21,6],"1 cm for 3 m",
    "Top","Front",2.5,"Front",[3,2,3],[2,3],
    [3,2],"A 10 by 4 rectangle",[9,2],3,[9,6.5],4,
    [2,3,4],[2,4],[4,10],[9,7],[4,12],[6,3],
    [1,4],[14,17],[5,1],[4,9],[4,2],[3,10],
    21,[5,3],"4, 1, 1 and 4, 3, 1"
  ],[1,4,10,15,21,27,33,39,45],[1,2,3,4,6,9,10,11,13,14,15,17,18,20,21,23,25,26,27,28,30,31,32,33,35,37,38,39,41,42,44,45,46,47],6);
});

test("Cuts and roof variants yield complete non-degenerate meshes",()=>{
  for(const n of [0,1,8,18]){
    assert.deepEqual(countCut(n),n?[10,7,15]:[8,6,12]);
    for(const mesh of [cutBox(n),building([6,10,0,4]),building([12,18,5,3]),building([8,16,5,0])]){
      const edges=new Map<string,number>();
      for(const f of mesh.faces)f.forEach((a,i)=>{
        const b=f[(i+1)%f.length],key=[Math.min(a,b),Math.max(a,b)].join();
        assert.notDeepEqual(mesh.points[a],mesh.points[b]);
        edges.set(key,(edges.get(key)??0)+1);
      });
      assert.ok([...edges.values()].every(x=>x===2));
      assert.equal(mesh.points.length+mesh.faces.length-edges.size,2);
      for(const turn of [0,90,143,180,270]){
        const {visible}=projectSolid(mesh,turn,16);
        assert.ok(visible.length);
        assert.ok(visible.every(f=>Number.isFinite(f.facing)));
      }
    }
  }
});
test("The scaled end, side and plan agree on their shared dimensions",()=>{
  const v=[16,24,6,3,2,28];
  const [front,side,plan]=[1,2,3].map(i=>elevation([...v,i])!);
  assert.deepEqual([front.shape,front.width,front.height],["pentagon",8,4.5]);
  assert.deepEqual([side.width,side.height,side.eaves],[12,4.5,true]);
  assert.deepEqual([plan.width,plan.height,plan.ridge],[8,12,true]);
  assert.equal(elevation([10,10,0,0,1,0,1]),null);
});
test("An occupied hidden stack changes the count without changing the three outlines",()=>{
  for(let x=0;x<=4;x++){
    const {front,side,count,areas}=blockViews(hiddenConfig([x,0,1]));
    assert.deepEqual(front,[4,4,3]);
    assert.deepEqual(side,[4,4]);
    assert.equal(count,13+x);
    assert.equal(areas[2],x===0?5:6);
  }
});
