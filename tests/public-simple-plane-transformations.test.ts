import test from "node:test";
import assert from "node:assert/strict";
import {planeMovesDeck as deck} from "../src/lib/public-simple-plane-transformations-deck";
import {checkLesson} from "./public-lesson-checks";
import {enlarge,reflect,scene,turn,type Point} from "../src/lib/public-simple-plane-transformations-tools";

test("Construct and describe equal-scale plane transformations and similar figures",()=>{
  checkLesson(deck,[
    [1,5],[3,4],[-4,3],[-1,5],[3.5,2.5],[-2.5,1.5],[0,6],[0,5],
    [-3,-2],[-2,-4],[5,1],[0,6],[-5,-2],[3,-4],[-3,2],[4.5,4],[4,2],[-6,-1],[-10,16],[-6,-2.5],[8,15],
    [-1,1],[1,-4],[5,0],[5,0],[4,0],[-2,1],[3,1],[-4,-3],[4,-6],
    2,-3,0,[-1,1],[3,-1],[-5,0],[2,4],[-4.5,2.5],10,
    [0,6],[5,-3],[3,-6],[7,-2],[-1,-2.5],"Anticlockwise",
    [1,6],[-2,1],[-1,0],[1,-3],[-4,-4],[2,1],[5,-1],[-1,4],
    90,[1,2],[-1,1],
    [2,7],1,[2,3],[-4,-3],
    [7,2],[-6,0],[0,-9],[-8,-4],[-7,3],[10,6],[2.5,5.5],[-4,5],
    [8,-2],[4,-4],[2,11],[8,4],[-3,-1],[0,-8],
    [1,4],[6,-3],[-2,5],[-4,-2],[-1,3],[1.5,0.5],[-4,4],[-4,-3],[4,4],[8,0],
    [1,1],[-2,2],[2.5,20],0.25,14,
    [-8,6],[8,-7],[3,4],[-2,1],[1,4],[6,-4],[-2,3],[3,30],
    [-4,6],[13,-1],[0.5,2],[-2.5,0],[10,5],[0,0.5],
    15,[6,11],[9,13.5],[1.5,30],22.5,252,[0.6,40],
    [7,-2],[3,4],3
  ],[1,9,22,31,40,46,54,57,61,69,75,85,90,98,104,111],[1,5,10,15,22,30,31,35,40,45,46,50,54,55,57,59,61,67,70,75,80,85,91,97,98,103,104,110,111,112,113],6);
});

test("Signed transformations preserve the expected distances, directions and fixed sets",()=>{
  for(const x of [-4,-1,.5,3])for(const y of [-3,0,2,4]){
    const p:Point=[x,y],o:Point=[-1,2];
    for(let i=0;i<4;i++){
      const q=reflect(p,i,1),r=turn(p,o,i);
      assert.deepEqual(reflect(q,i,1),p);
      assert.deepEqual(turn(r,o,-i),p);
      assert.equal((r[0]+1)**2+(r[1]-2)**2,(x+1)**2+(y-2)**2);
      assert.deepEqual(enlarge(enlarge(p,o,2),o,.5),p);
    }
  }
  assert.deepEqual(reflect([-3,5],2,2),[3,-1]);
  assert.ok(scene("pmRoom",[2,3,5,2,1,1]).fits);
  assert.ok(!scene("pmRoom",[2,3,4,3,1,1]).fits);
});
