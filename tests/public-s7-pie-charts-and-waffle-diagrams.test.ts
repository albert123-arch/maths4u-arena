import test from "node:test";
import assert from "node:assert/strict";
import {wafflePieDeck as deck} from "../src/lib/public-s7-pie-charts-and-waffle-diagrams-deck";
import {checkLesson} from "./public-lesson-checks";
import {shares,sectorPath} from "../src/lib/public-s7-pie-charts-and-waffle-diagrams-tools";

test("Stage 7 connects frequencies, angles, waffle cells and sample sizes",()=>{
  checkLesson(deck,[
    [180,120,60],8,[20,140],[162,126,72],[60,216],[135,37.5],[4.5,63],
    16,30,[24,16,8],[75,10],[6,60],[20,43,27],"7 tickets","The angle at the centre of each sector",[15,25,10],[14,18,18],
    [25,25,90],2.5,40,126,72,"7/20",[108,180,72],
    "The percentages are equal.","Ask for exactly one main choice, including an other option.",60,"The first school has a larger share cycling.",
    81,34,[32,115.2]
  ],[1,8,18,25,29],[1,2,3,4,6,7,8,9,10,11,12,14,16,17,18,19,20,21,22,24,25,26,27,28,29,30,31],2);
});

test("pie angles sum to a turn, including empty sectors and whole circles",()=>{
  for(const a of [1,9,100])for(const b of [0,11,100])for(const c of [0,7,100]){
    const r=shares([a,b,c,1]);
    assert.ok(Math.abs(r.angles.reduce((m,n)=>m+n)-360)<1e-9);
    assert.ok((r.rows-1)*r.columns<r.total&&r.rows*r.columns>=r.total);
    assert.ok(Math.abs(r.sector*100-r.percent*360)<1e-8);
    assert.equal(!!sectorPath(r.start[1],r.sector),!!b);
  }
  assert.equal(sectorPath(0,360).split("a99").length,3);
});
