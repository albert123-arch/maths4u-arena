import test from "node:test";
import assert from "node:assert/strict";
import {regionsDeck as deck} from "../src/lib/public-regions-deck";
import {checkLesson} from "./public-lesson-checks";

import {allowed,boundaries,boundary,lattice,regions,unwanted} from "../src/lib/public-regions-tools";
test("Extended regions keep the unwanted side shaded and the original reader links",()=>{
  checkLesson(deck,[
    "Solid vertical line, shade left","(2, −2)|(2, 3)","Dashed horizontal line, shade above","(3, −2)|(−4, −5)",-4,"x < −3",4,"y ≥ 3",
    [4,4],"The side opposite the origin",[2,4],"No, it lies on the excluded boundary","y < x + 1",[-4,4],2,"-1/2",
    "(1, 1)|(−3, 3)",3,"It lies on the boundary","(−2, 0)|(1, 4)",7,1,
    "x + y ≤ 4","2x + y > 4","y < x + 1","y ≥ 2x − 2","y ≥ x − 2|x − y ≤ 2",
    "(3, 2)","(0, 0)|(4, 0)|(0, 4)","(2, 0)|(1, 2)","x ≥ 1|y ≥ 1|2x + y ≤ 7",
    15,6,16,
    "x + 2y < 4",[2,2],10
  ],[1,9,17,23,28,32,35],[1,3,6,8,9,11,14,16,17,19,22,23,25,27,28,29,31,32,33,34,35,36,37],5);
  assert.deepEqual(regions.map((_,i)=>lattice(i+1).length),[15,6,9,16,9,10]);
  assert.deepEqual(lattice(2),[[1,0],[1,1],[1,2],[2,0],[2,1],[3,0]]);
});
test("Clipped boundaries, equality and rejected polygons",()=>{
  for(const rule of [...boundaries,...regions.flat()]){
    const [a,b,c,g,t]=rule;
    assert.equal(boundary(rule).length,2);
    for(const [x,y] of boundary(rule)){
      assert.equal(Math.max(Math.abs(x),Math.abs(y)),6);
      assert.ok(Math.abs(a*x+b*y-c)<1e-8);
    }
    for(const [x,y] of unwanted(rule))assert.ok((a*x+b*y-c)*(g?1:-1)<1e-8);
    for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++){
      const z=a*x+b*y;
      assert.equal(allowed(rule,x,y),z===c?!!t:g?z>c:z<c);
    }
  }
});
