import test from "node:test";
import assert from "node:assert/strict";
import {tileProject8Deck as deck} from "../src/lib/public-s8-quadrilateral-tiling-deck";
import {checkLesson} from "./public-lesson-checks";
import {rotateTile,repeatPatch} from "../src/lib/public-s8-quadrilateral-tiling-tools";

test("Stage 8 project on quadrilateral classification and the half-turn tiling argument",()=>{
  checkLesson(deck,[
    [267,93],"No, these edges have different lengths","The midpoint of AB",180,"B","C",
    6,[4,8],[18,9],32,"Both endpoints still exchange",
    [0,4],"A trapezium with one parallel pair","The original outline","Each edge can meet its own turned copy",
    [360,4],"C","Half-turns match whole edges and four different corner labels give 360°","A gap of 3°",
    "Explain the construction for an arbitrary convex tile",[70,35],
    "A",67,"Equal lengths on all four sides"
  ],[1,7,12,16,20,22],[1,2,3,4,7,8,9,10,12,13,14,16,17,18,19,20,21,22,23,24],2);
});

test("On every tile and edge, four different corners close and each inner edge has exactly one mate",()=>{
  for(let id=1;id<=8;id++)for(let e=0;e<4;e++){
    const {tile,image}=rotateTile(id,e,180);
    assert.deepEqual(image.slice(0,2),tile.slice(0,2).reverse());
    const junction=repeatPatch([id,e,2]);
    const labels=junction.copies.map(({polygon})=>polygon.findIndex(p=>String(p)===String(junction.centre)));
    assert.deepEqual(labels.sort(),[0,1,2,3]);
    const {copies,along,across}=repeatPatch([id,e,3]);
    assert.equal(copies.length,18);
    const twiceArea=Math.abs(tile.reduce((sum,[x,y],i)=>{
      const [u,v]=tile[(i+1)%4];return sum+x*v-y*u;
    },0));
    assert.equal(Math.abs(along[0]*across[1]-along[1]*across[0]),twiceArea);
    function edges(p:number[][]){return p.map((a,i)=>[String(a),String(p[(i+1)%4])].sort().join("|"));}
    const all=copies.flatMap(c=>edges(c.polygon));
    for(const edge of [...edges(tile),...edges(image)])assert.equal(all.filter(x=>x===edge).length,2);
  }
  const {tile,image}=rotateTile(4,0,180,true);
  for(let i=0;i<4;i++)assert.ok(image[i].every((x,j)=>Math.abs(x-tile[(i+2)%4][j])<1e-9));
});
