import test from "node:test";
import assert from "node:assert/strict";
import {divide9Deck as deck} from "../src/lib/public-s9-equations-deck";
import {checkLesson} from "./public-lesson-checks";
import {clear9,radial9} from "../src/lib/public-s9-equations-tools";

test("Stage 9 tests the domain of an equation before changing both sides",()=>{
  checkLesson(deck,[
    "Add 7 to both sides",[-9,9],12,8,8,-4,5,-6,[36,10],
    11,4,6,2,6,3.5,"4x+12",7,"No solution",5,1.5,5,
    0.2,"23/3","Share 96 labels among n pupils and two helpers, eight each","24x+8",[6,19],7,96,"12x+16",7,16,
    4,"11/3",30
  ],[1,10,22,32],[1,2,4,6,8,9,10,13,15,16,17,19,21,22,24,25,26,27,29,30,31,32,33,34],5);
});

test("clearing a denominator preserves equality only on the original domain",()=>{
  for(let x=-4;x<=6;x+=.25){
    const input=[x,5,2,1,4,3];
    const original=clear9([...input,0]),changed=clear9([...input,1]);
    if(x===-4){assert.ok(!original.valid&&!changed.valid);continue}
    assert.equal(original.left===original.right,x===5);
    assert.equal(original.left===original.right,changed.left===changed.right);
  }
  assert.equal(clear9([2,4,-8,1,-2,6,1]).valid,false);
  const spokes=radial9([36,24,0]);
  assert.equal(spokes.points.length,36);
  assert.match(spokes.report,/864 cm · central angle 10°/);
  assert.match(radial9([8,19,1]).report,/152 cm · central angle 45°/);
});
