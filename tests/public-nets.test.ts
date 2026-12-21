import test from "node:test";
import assert from "node:assert/strict";
import {netsDeck as deck} from "../src/lib/public-nets-deck";
import {checkLesson} from "./public-lesson-checks";
import {foldNet,netMatch,regularSolid} from "../src/lib/public-nets-tools";
import type {Point3} from "../src/lib/public-solid-view";

test("7.2 full net investigations and three exit tasks",()=>{
  checkLesson(deck,[
    [7,15,10],"Six triangular faces|Twelve edges|Seven vertices",[8,16,80],
    "A and C|B and D|E and F","Below B|Below D",[5,7,21],
    "Top of D","D top right|E top left","C bottom right|D bottom left",
    [8,14,8],"E and F","Left edge of E"
  ],[1,4,7,10],[1,2,3,4,5,6,7,8,9,10,11,12],2);
});

const id=(p:Point3)=>p.map(n=>Math.round(1e6*n)).join(",");
test("Cube hinges keep unit edges through each degree of fold",()=>{
  for(const layout of [1,2,3])for(let angle=0;angle<=90;angle++){
    const faces=foldNet(layout,angle),edges=new Map<string,number>();
    for(const {corners} of faces)for(const [i,p] of corners.entries()){
      const q=corners[(i+1)%4],r=corners[(i+2)%4];
      assert.ok(Math.abs(Math.hypot(...p.map((x,j)=>x-q[j]))-1)<1e-8);
      assert.ok(Math.abs(Math.hypot(...p.map((x,j)=>x-r[j]))-Math.SQRT2)<1e-8);
      const pair=[id(p),id(q)].sort().join("/");
      edges.set(pair,(edges.get(pair)??0)+1);
    }
    if(!angle){
      assert.equal([...edges.values()].filter(n=>n===2).length,5);
      assert.equal([...edges.values()].filter(n=>n===1).length,14);
    }
    if(angle===90){
      const coords=faces.flatMap(f=>f.corners.map(id));
      assert.equal(new Set(faces.map(f=>id(f.centre))).size,layout===3?5:6);
      if(layout!==3){
        assert.equal(edges.size,12);
        assert.ok([...edges.values()].every(n=>n===2));
        assert.equal(new Set(coords).size,8);
        assert.ok(coords.every(c=>coords.filter(x=>x===c).length===3));
      }
    }
  }
});
test("Opposite faces, new seam and original corner names",()=>{
  assert.match(netMatch(1,4),/opposite F.*top meets D top.*A top left and D top right/);
  assert.match(netMatch(1,0),/opposite C.*top meets E left.*D top right and E top left/);
  assert.match(netMatch(2,5),/C bottom right and D bottom left/);
  assert.match(netMatch(3,3),/E and F overlap/);
});
test("Every edge of a prism or pyramid joins exactly two faces",()=>{
  for(let n=3;n<=10;n++)for(const apex of [true,false]){
    const {points,faces}=regularSolid(n,apex);
    const edges=new Map<string,number>();
    for(const face of faces)for(const [i,p] of face.entries()){
      const key=[p,face[(i+1)%face.length]].sort().join("-");
      edges.set(key,(edges.get(key)??0)+1);
    }
    assert.equal(faces.length,n+(apex?1:2));
    assert.equal(points.length,apex?n+1:2*n);
    assert.equal(edges.size,n*(apex?2:3));
    assert.ok([...edges.values()].every(count=>count===2));
  }
});
