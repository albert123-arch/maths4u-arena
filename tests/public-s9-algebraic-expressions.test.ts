import test from "node:test";
import assert from "node:assert/strict";
import {modelWords9Deck as deck} from "../src/lib/public-s9-algebraic-expressions-deck";
import {checkLesson} from "./public-lesson-checks";
import {solidWords9,wordRoute9,mount9} from "../src/lib/public-s9-algebraic-expressions-tools";

test("link words, expressions, roots and measurements of three solids",()=>{
  checkLesson(deck,[
    "(3x + 4)²","2x+6","x+4",180,"Square x, multiply by 5, then subtract 7",38,"2x^2+14x+24","14x+24",136,"(x + 8)²",
    "4x^2-12x+9","2x^2-3",[49,47],"(x + 2)³",-27,"4x^3+9","9x^2","25x^2","5x",20,"6x^2","x^3",
    "Triple x, add 4 and take the square root",5,20,"There is no real output","Cube root of (2x + 5)",-3,"2x^2",17,"9x^3","12x",84,"26x+16",
    16,576,"x^2+8x+16"
  ],[1,11,23,35],[1,2,3,5,7,9,10,11,13,14,16,17,19,20,21,22,23,25,27,29,31,32,33,34,35,36,37],4);
});

test("The three rotatable meshes are closed and all regular octahedron edges have length x",()=>{
  for(let x=1;x<=20;x++)for(let k=1;k<=3;k++){
    const {mesh:{points,faces}}=solidWords9([k,x]);
    const edges=new Map<string,number>();
    for(const f of faces)f.forEach((a,i)=>{
      const b=f[(i+1)%f.length],key=[a,b].sort().join();
      edges.set(key,(edges.get(key)??0)+1);
      if(k!==2)assert.ok(Math.abs(Math.hypot(...points[a].map((u,j)=>u-points[b][j]))-x)<1e-8);
    });
    assert.equal(points.length-edges.size+faces.length,2);
    assert.ok([...edges.values()].every(n=>n===2));
    assert.equal(edges.size,k===2?15:12);
  }
  assert.ok(!wordRoute9([-2,3,4,3,0]).possible);
  assert.equal(wordRoute9([-16,2,5,4,0]).result,-3);
  for(let x=1;x<=36;x++)assert.equal(mount9([x,2,3,2]).visible,14*x+24);
});
