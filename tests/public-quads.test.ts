import test from "node:test";
import assert from "node:assert/strict";
import {quadsDeck as deck} from "../src/lib/public-quads-deck";
import {checkLesson} from "./public-lesson-checks";
import {facts,fitQuad,near,samples,vertices,type Quad} from "../src/lib/public-quads-tools";

test("3.3 classification, angle calculations, diagonal reasoning and exits",()=>{
  checkLesson(deck,[
    "Rhombus","Kite","Trapezium","Rectangle|Rhombus|Parallelogram",
    0,2,180,"Could be true",
    "AC only","AC bisects BD|AB equals AD",0.8,"Rhombus",
    "BCA and ACD",84,68,100,
    107,[62,118],112,"D only",
    "Rectangle","A kite with two different side lengths","The diagonals have equal lengths",
    "Rectangle",56,"No, AC is not bisected"
  ],[1,5,9,13,17,21,24],[1,4,5,8,9,10,12,13,16,17,18,20,21,23,24,25,26],5);
  assert.deepEqual(samples.map(pts=>facts(pts).name),[
    "Square","Rectangle","Rhombus","Parallelogram","Kite","Trapezium","Isosceles trapezium","Other quadrilateral"
  ]);
  const byId=(n:number)=>deck.fullLesson[n-1].answer;
  assert.equal(+byId(11),16/2/10);
  assert.equal(+byId(14),360-76-113-87);
  assert.equal(+byId(15),180-112);
  assert.equal(+byId(16),5*360/(3+4+5+6));
  assert.equal(+byId(17),180-73);
  assert.equal(byId(18),[180-118,118].join(","));
  assert.equal(+byId(19),180-68);
  assert.equal(+byId(25),180-124);
});

function checkFit(quad:Quad){
  const points=fitQuad(quad);
  assert.ok(points.every(([x,y])=>x>=62&&x<=458&&y>=43&&y<=241));
  const trial=facts(points);
  assert.equal(trial.name,facts(quad).name);
  assert.ok(near(trial.angles.reduce((a,b)=>a+b),360));
  assert.ok(trial.angles.every(x=>x>0&&x<180));
  return trial;
}
test("3.3 independent midpoint, length and angle checks for diagonal arms",()=>{
  for(let a=2;a<=10;a++)for(let c=2;c<=10;c++)for(let b=2;b<=10;b++)for(let d=2;d<=10;d++){
    for(const angle of [45,65,90,116,135]){
      const q=checkFit(vertices("quadCross",[a,c,b,d,angle]));
      assert.equal(q.perpendicular,angle===90);
      assert.equal(q.equal,a+c===b+d);
      assert.equal(q.bisectAC,a===c);
      assert.equal(q.bisectBD,b===d);
      assert.equal(q.pairs===2,a===c&&b===d);
      assert.equal(q.name==="Square",a===b&&b===c&&c===d&&angle===90);
    }
  }
});

test("3.3 parallel constraints, triangle splits and hinged shapes preserve angles",()=>{
  for(const quad of samples)checkFit(quad);
  for(let a=32;a<=132;a++)for(let b=32;b<=132;b++){
    const q=checkFit(vertices("quadTrap",[a,b]));
    assert.deepEqual(q.angles.map(Math.round),[a,b,180-b,180-a]);
    assert.equal(q.pairs,a+b===180?2:1);
  }
  for(let a=35;a<=145;a++)for(let side=5;side<=14;side++){
    const q=checkFit(vertices("quadShear",[a,side,1]));
    assert.deepEqual(q.angles.map(Math.round),[a,180-a,a,180-a]);
    assert.equal(q.perpendicular,side===10);
    assert.equal(q.equal,a===90);
  }
  for(const a of [20,41,75])for(const b of [20,38,75])for(const c of [20,54,75])for(const d of [20,63,75]){
    const q=checkFit(vertices("quadSum",[a,b,c,d,1]));
    assert.deepEqual(q.angles.map(Math.round),[a+c,180-a-b,b+d,180-c-d]);
  }
});
