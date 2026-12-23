import test from "node:test";
import assert from "node:assert/strict";
import {buildingRootsDeck as deck} from "../src/lib/public-s7-building-roots-deck";
import {checkLesson} from "./public-lesson-checks";
import {cubeBorder,powerGap} from "../src/lib/public-s7-building-roots-tools";
import {foldNet} from "../src/lib/public-nets-tools";

test("Stage 7 · convince with square arrays, cube layers, a net, factor groups and root bounds",()=>{
  checkLesson(deck,[
    [36,12],[125,15],[11,25],[9,27],[6,7],[4,5],
    [49,7],[1,0],[9,18],[11,44],[10,100],[81,169],[12,72],
    [16,64],[36,216],[256,256],[2,50],[7,343],[8,64,8],[9,81,729],
    [3,27],[0,1,2],[4,16],[8,4],[6,180],[7,8,1],[10,100],
    [5,125],[9,54],[36,6,216],[6,96,64],
    [7,8],[10,11],[13,14],[5,6],[7,8],[9,4],
    [36,6],[3,8],[196,14],[6,216],[2,4],[2,6],[3,15],[4,6],[18,216],[1,5],
    [1,4,9,36],[1,8,64],[1,4],[25,36,49],"The pair 9 and 9 contributes one distinct factor",49,"It has an equal factor pair","8",64,
    [9,61],"6² to 7²",[11,13,2],
    [36,6],[64,100],[225,15],"5 × 15 + 5 × 10",441,"4 × (10 + 6) = 4 × 16",
    [17,81],[7,13],19,"The two parts of the new border have consecutive lengths",
    [15,5],[6,7],12
  ],[1,7,14,21,28,32,38,48,57,60,66,70],[1,3,5,7,10,13,14,16,20,21,24,27,28,31,32,35,37,38,41,45,48,51,55,57,59,60,63,65,66,69,70,71,72],11);
});

test("Cube bands equal sums of cubes and consecutive powers differ by the displayed gaps",()=>{
  let side=0,total=0;
  for(let n=1;n<=9;n++){
    const band=cubeBorder(n);
    assert.equal(band.inner,side);
    side+=n;
    total+=n*n*n;
    assert.equal(band.outer,side);
    assert.equal(band.added,n*n*n);
    assert.equal(band.area,total);
  }
  for(let n=1;n<=15;n++){
    assert.equal(powerGap(n,2).gap,2*n+1);
    assert.equal(powerGap(n,3).gap,3*n*n+3*n+1);
  }
});

test("The lesson net in layout 1 closes to eight corners, each meeting three faces",()=>{
  const points=foldNet(1,90).flatMap(f=>f.corners.map(p=>p.map(x=>Math.round(2*x)).join(",")));
  assert.equal(new Set(points).size,8);
  for(const v of new Set(points))assert.equal(points.filter(p=>p===v).length,3);
});
