import test from "node:test";
import assert from "node:assert/strict";
import {polygonFamilies8Deck as deck} from "../src/lib/public-s8-quadrilaterals-and-polygons-deck";
import {checkLesson} from "./public-lesson-checks";
import {makePolyhedron,meshCounts,folds,familyPath} from "../src/lib/public-s8-quadrilaterals-and-polygons-tools";

test("Stage 8 readiness, symmetry of a regular polygon and inclusive quadrilateral families",()=>{
  checkLesson(deck,[
    [3,1],[2,2],[5,0],[6,3],[120,3],[0,4],[45,4],[144,5],
    [5,7],[6,12],[8,16],"Rectangle",
    54,42.5,8,"Circumference",
    [6,9],[5,8],[6,10],[8,12],[4,6],[12,18],[8,14],[20,30],[14,8],[16,6],"1 to 75",
    "A square",1,"Its angles are unequal",[3,3],[4,4],[5,5],[6,6],[7,7],[12,12],15,[0,11],[9,9],[18,9],[90,4],"A 9 by 5 rectangle",
    [1,2],[2,2],[1,2],[2,2],[2,0],[4,1],[3,1],[4,0],
    [1,0],[1,0],[0,0],[1,1],[1,0],
    [2,1],[2,1],[2,0],[2,0],[1,0],[0,1],[0,0],[1,0],[0,1],[1,1],[1,0],1,
    [2,1],[2,2],[2,3],[2,4],[0,5],[1,6],[2,2],[1,1,1],[1,0,1],[0,0,0],"It is both a rectangle and a rhombus","An isosceles trapezium with unequal bases","Two adjacent sides are equal","No trapezium is a parallelogram","Parallelogram",
    [24,12],"Rhombus","A parallelogram with sides 10 and 7 and an angle of 63°"
  ],[1,9,13,17,28,43,51,56,68,83],[1,3,6,8,9,11,12,13,16,17,20,24,26,28,30,33,36,38,42,43,45,47,49,50,51,52,55,56,59,62,64,67,68,70,73,77,81,83,84,85],8);
});

test("Each 3D model has closed edges and the predicted number of vertices and faces",()=>{
  for(let n=3;n<=12;n++)for(const apex of [0,1]){
    const {faces,points}=makePolyhedron([n,apex]),edges=new Map<string,number>();
    for(const f of faces)f.forEach((a,i)=>{
      const b=f[(i+1)%f.length];
      assert.ok(a!==b&&points[a]&&points[b]);
      const key=[Math.min(a,b),Math.max(a,b)].join();
      edges.set(key,(edges.get(key)??0)+1);
    });
    assert.ok([...edges.values()].every(n=>n===2));
    assert.equal(edges.size,n*(apex?2:3));
    assert.deepEqual(meshCounts([n,apex]),{vertices:apex?n+1:2*n,edges:edges.size,faces:apex?n+1:n+2});
    assert.equal(faces.length+points.length-edges.size,2);
  }
});
test("A matching reflection or rotation maps vertices to vertices, including the largest polygon",()=>{
  for(let n=3;n<=24;n++){
    for(const reflect of [0,1])for(let i=0;i<2*n;i++){
      const f=folds([n,i,i,reflect]),angle=reflect?2*f.mirror:f.angle;
      assert.equal(f.matches,Math.abs(angle/f.step-Math.round(angle/f.step))<1e-8);
    }
  }
  assert.deepEqual(familyPath(1).parents,["Parallelogram","Rectangle","Rhombus","Square"]);
  assert.deepEqual(familyPath(2).parents,["Parallelogram","Rectangle"]);
  assert.deepEqual(familyPath(3).parents,["Parallelogram","Rhombus"]);
  assert.deepEqual(familyPath(7).parents,["Trapezium","Isosceles trapezium"]);
  assert.deepEqual(familyPath(8).parents,[]);
});
