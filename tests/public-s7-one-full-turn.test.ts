import test from "node:test";
import assert from "node:assert/strict";
import {oneFullTurnDeck as deck} from "../src/lib/public-s7-one-full-turn-deck";
import {checkLesson} from "./public-lesson-checks";
import {cornerAngles,glue,joins,oneFullTurnLabs,quadCaption,rayPair,turnKind} from "../src/lib/public-s7-one-full-turn-tools";

test("Stage 7 turns, angle totals and matching triangle investigations",()=>{
  checkLesson(deck,[
    90,127,292,245,"181°|305°",117,67,"Two angles already exceed 180°",45,"Right",
    204,84,192,"AD and BC are parallel|The four corners fill a turn","An internal diagonal makes two triangles",72,[55,55],[108,108],
    122,302,63,153,45,78,46,[43,180],20,48,
    [119,247],[124,116],[141,126],[152,129],[64,128],
    68,54,112,60,90,[10,60],"A square|A dart with angles 220°, 45°, 50°, 45°",[72,144],[212,106],[45,220],
    "90°|120°|150°",[60,90],[110,107],"AB|BC|CD|DA",
    [80,80,120,80],[100,80,100,80],[60,160],[40,140],6,"Triangle",
    62,[60,120],76
  ],[1,11,19,29,34,44,48,54],[1,3,5,8,10,11,13,14,15,17,19,21,24,26,28,29,31,32,33,34,38,40,43,44,47,48,49,52,54,55,56],7);
});

test("Interior diagonal preserves four corners including a reflex turn",()=>{
  for(const pair of joins){
    const list=cornerAngles(pair);
    assert.equal(list.reduce((s,n)=>s+n),360);
    assert.ok(list.every(n=>n>0&&n!==180));
  }
  assert.deepEqual(cornerAngles(joins[13]),[220,45,50,45]);
  assert.equal(glue([70,110,1]),null);
  assert.match(quadCaption(glue([90,35,0])),/outline is a triangle/);
  const sets=new Set<string>();
  for(const [a,b] of [[40,60],[40,80],[60,80]])for(const swap of [0,1]){
    sets.add(String(cornerAngles(glue([a,b,swap])!).sort((x,y)=>x-y)));
  }
  assert.equal(sets.size,6);
});

test("Turn boundaries, variable pairs and invalid gaps",()=>{
  assert.deepEqual([0,1,90,91,180,181,360].map(turnKind),["zero","acute","right","obtuse","straight","reflex","full turn"]);
  for(let x=1;x<192;x++)assert.equal(rayPair([90,78,x]).y+x,192);
  assert.match(oneFullTurnLabs.s7MoveRay.result([90,78,192]),/smaller/);
  assert.match(oneFullTurnLabs.s7Sectors.result([1,145,40,0,1,0]),/No positive/);
  assert.match(oneFullTurnLabs.s7Sectors.result([0,0,0,0,7,1]),/360\/7/);
});
