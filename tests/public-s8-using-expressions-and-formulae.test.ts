import test from "node:test";
import assert from "node:assert/strict";
import {applyFormulaeDeck as deck} from "../src/lib/public-s8-using-expressions-and-formulae-deck";
import {checkLesson} from "./public-lesson-checks";
import {prismMesh,prismSize,heightReading,termValues} from "../src/lib/public-s8-using-expressions-and-formulae-tools";
import {projectSolid} from "../src/lib/public-solid-view";

test("Stage 8 using expressions, measures and inverse formulae",()=>{
  checkLesson(deck,[
    "A charge for the whole group",[33,68],[10,-6],"A","8r+17",[11,65],"(12b+6)/3",
    [-1,6],[16,12],[-5,4],[-11,-35],[2,12],[32,14],[-36,-8],[-17,-9],[8,-10],[-13,3],[-26,-10],[7,-8],
    [9,5],[16,41],[4,-8],[-27,-26],[8,8],[16,-10],[0,-7],[64,59],[-8,-27],[27,-14],"4x²",[33,3],[48,-48],"−2",[25,1],[-50,100],
    "Five pairs","19+9t",[64,18],"It predicts a negative amount of water","32+5d",[67,15],[41,41],
    [38,84],[11,154],[126,63],[64,88],[36,216],[105,280],[45,114.3],[56,142.24],[60,152.4],[67,170.18],[74,187.96],[87,220.98],"Total height in inches",
    [12,108],[140,210],[216,432],[240,240],
    [27,9],[28,7],[-21,-3],[24,-8],[-24,-4],[20,-4],"(y-13)/5",[15,8],[-8,-3],"(p+9)/7",[39,24],[32,8],"q/3-8",[16,41],"(y + 5)/6",0,[17,7],[-5,3],"(c-11)/4",
    19,"y/8+3",9
  ],[1,8,20,36,43,56,60,79],[1,3,5,6,7,8,11,14,17,19,20,23,26,30,32,33,35,36,37,40,42,43,45,48,49,52,54,55,56,58,59,60,62,65,66,69,72,74,78,79,80,81],9);
});

test("negative inputs, exact conversions and rotating a half-box",()=>{
  assert.equal(termValues([-2,3,2,4,-1]).total,3);
  assert.equal(heightReading([6,2]).cm,187.96);
  const mesh=prismMesh(9,4,12);
  assert.equal(mesh.points.length,6);
  assert.equal(mesh.faces.length,5);
  for(let angle=0;angle<360;angle+=15){
    const view=projectSolid(mesh,angle,18);
    assert.ok(view.visible.length>=1);
    for(const face of view.visible)assert.doesNotMatch(face.path,/NaN|Infinity/);
    assert.equal(prismSize([9,4,12,angle,0]).volume,216);
    assert.equal(prismSize([9,4,12,angle,1]).volume,432);
  }
});
