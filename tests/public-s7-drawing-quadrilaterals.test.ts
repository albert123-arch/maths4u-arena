import test from "node:test";
import assert from "node:assert/strict";
import {drawingQuadrilateralsDeck as deck} from "../src/lib/public-s7-drawing-quadrilaterals-deck";
import {checkLesson} from "./public-lesson-checks";
import {fourSides,toolDistance} from "../src/lib/public-s7-drawing-quadrilaterals-tools";

test("Stage 7 perpendiculars, parallel copies, measurements and movable frames",()=>{
  checkLesson(deck,[
    [28,90],"Keep one short edge against AB|Slide until the other short edge passes through P",[24,58],"Draw BC of 35 mm perpendicular to AB on the same side as D",[65,4],
    [52,90],[35,22],[90,8],"AD and BC are parallel but DC slopes relative to AB",
    "The perpendicular to the opposite bank","PF still meets AB at 90°",[24,32],[50,10],"No, rounding can hide a small difference",
    "F",[64,116],[24,130,115],[55,125],
    "Join D to C",[67,6.7],"Subtract 21 mm","BD",[75,65],"DC equals AB|AC equals BD",68,
    [150,210],[72,54,90],"No, heights of 25 mm and 35 mm both work",
    [2,1],"The lengths of AD and BC",[115,70,34],"A rhombus with a 60° interior angle",[220,140],
    [44,25],[8,77],[1,2]
  ],[1,6,10,15,19,26,29,34],[1,2,3,5,6,8,9,10,12,13,14,15,16,18,19,20,22,23,25,26,28,29,31,33,34,35,36],9);
});

test("Read exact and rounded measurements independently of the drawing orientation",()=>{
  for(let turn=-15;turn<=15;turn++){
    assert.deepEqual(toolDistance([55,40,25,turn,1]),{offset:30,reading:50});
    assert.deepEqual(toolDistance([55,40,56,turn,0]),{offset:-1,reading:40});
  }
  assert.deepEqual(fourSides([48,36,20]),{dc:51,ac:52,bd:60,rectangle:false});
  assert.deepEqual(fourSides([60,24,45]),{dc:64,ac:75,bd:65,rectangle:false});
  for(let h=15;h<=65;h++){
    const {dc,ac,bd,rectangle}=fourSides([65,h,h]);
    assert.equal(dc,65);
    assert.equal(ac,bd);
    assert.ok(rectangle);
  }
});
