import test from "node:test";
import assert from "node:assert/strict";
import {threeDimensionalDeck as deck} from "../src/lib/public-s7-three-dimensional-shapes-deck";
import {checkLesson} from "./public-lesson-checks";
import {camera} from "../src/lib/public-solid-view";
import {blockViews,cameraAngles,profileName,studioSolid} from "../src/lib/public-s7-three-dimensional-shapes-tools";

test("Identify a solid from its properties and draw orthographic views and block skylines",()=>{
  checkLesson(deck,[
    "Triangular prism","Square-based pyramid","Cylinder","Cone","Sphere","Cube",
    [6,12,8],[5,3,5,0],"Every cube is a cuboid",
    [7,15,10],"Three times n",[8,16,10],[1,6,5],
    "Right","Front only","Triangle","4 cm by 7 cm rectangle","Triangle, triangle, square","Front and right",
    "3, 2, 1","2 high, then 4 high",[2,3,2,3,2],[9,7,5],[11,13,0],[3,2,3,5],
    [9,21,14],[8,5],[1,4,3,11]
  ],[1,7,10,14,20,26],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28],7);
});

test("Three fixed cameras project the same physical solid in consistent units",()=>{
  for(let id=1;id<=3;id++)for(let w=1;w<=9;w++)for(let h=1;h<=9;h++){
    const d=4,mesh=studioSolid([id,w,d,h]),depth=id===3?w:d;
    for(const [view,expected] of [[1,[w,h]],[2,[depth,h]],[3,[w,depth]]] as const){
      const [yaw,tilt]=cameraAngles[view],pts=mesh.points.map(camera(yaw,tilt));
      for(const k of [0,1]){
        const x=pts.map(p=>p[k]);
        assert.ok(Math.abs(Math.max(...x)-Math.min(...x)-expected[k])<1e-8);
      }
      assert.ok(profileName([id,w,d,h,0,view]).endsWith(expected.join(" by ")));
    }
  }
});
test("Changing a hidden stack may leave every orthographic drawing fixed",()=>{
  const old=blockViews([3,2,2,1,3,0]),next=blockViews([3,2,2,3,3,0]);
  assert.equal(next.count-old.count,2);
  assert.deepEqual(old.front,next.front);
  assert.deepEqual(old.side,next.side);
  assert.deepEqual(old.top,next.top);
  assert.deepEqual(blockViews([0,0,0,0,0,0]).areas,[0,0,0]);
  assert.deepEqual(blockViews([4,4,4,4,4,4]).areas,[12,8,6]);
});
