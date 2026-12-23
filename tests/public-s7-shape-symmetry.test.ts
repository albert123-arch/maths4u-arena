import test from "node:test";
import assert from "node:assert/strict";
import {shapeSymmetryDeck as deck} from "../src/lib/public-s7-shape-symmetry-deck";
import {checkLesson} from "./public-lesson-checks";
import {colourTile,mosaic,overlay,signs,starPoints} from "../src/lib/public-s7-shape-symmetry-tools";

test("Count matching positive turns and test entire patterned tiles and signs",()=>{
  checkLesson(deck,[
    "Vertical through the roof tip","Vertical through the centre|Horizontal through the centre",[2,2,4],"Its two diagonals",[1,1],
    [0,180,2],[0,1],[120,240,360],[45,7],[5,5,72],
    [2,2],[0,6],[4,4,45],[90,0],[4,2,2],[4,90],"A three-blade pinwheel with identical swept blades",
    [9,2],[1,1],"Vertical reflection|Falling diagonal reflection|Half-turn",
    "Diagonal from 1 to 9",[8,0,2],[3,3,8],[4,4,4],[6,180],
    [1,1],"90°|180°|270°",[120,240],[2,2],"Only the three triangle mirrors work",
    [1,360],[40,9,9],[2,2]
  ],[1,6,11,18,21,26,31],[1,2,3,4,5,6,7,9,10,11,12,14,15,16,17,18,19,20,21,22,24,26,27,29,31,32,33],7);
});

test("Moving every notch removes reflection but preserves every tip-to-tip turn",()=>{
  for(let n=3;n<=12;n++)for(const swept of [0,1]){
    const points=starPoints(n,swept);
    const p=overlay([points,90,1]);
    assert.equal(p.match,!swept);
    assert.equal(p.axes.length,swept?0:n);
    assert.equal(p.turns.length,n);
    assert.equal(overlay([points,180/n,0]).match,false);
    assert.equal(overlay([points,360/n,0]).match,true);
  }
  assert.deepEqual(signs.map(s=>{const p=overlay([s.vertices,360,0]);return [p.axes.length,p.turns.length];}),
    [[2,2],[1,1],[4,4],[0,3],[0,2],[3,3],[0,1]]);
});

test("Only the four square reflections and four turns need checking for each framed mosaic",()=>{
  for(let code=0;code<=511;code++){
    const p=mosaic([code,8]);
    assert.ok(p.match&&[1,2,4].includes(p.order));
    assert.ok(p.mirrors===0||p.mirrors===p.order);
    for(let op=1;op<=8;op++){
      assert.equal(mosaic([code,op]).match,mosaic([colourTile(code,4),op]).match);
    }
  }
  assert.equal(colourTile(259,7),387);
  assert.equal(colourTile(419,5),387);
});
