import test from "node:test";
import assert from "node:assert/strict";
import {circlesPolygonsDeck as deck} from "../src/lib/public-s7-circles-polygons-deck";
import {checkLesson} from "./public-lesson-checks";
import {rimPoints,chordWalk,regularFacts} from "../src/lib/public-s7-circles-polygons-tools";

test("Distinguish a chord from a tangent and construct regular polygons in a circle",()=>{
  checkLesson(deck,[
    "Centre and circumference","Chord|Diameter",[74,47],"It is a chord|Its endpoints lie on the circumference",
    "Tangent",[2,1,0],[4,3,1],
    [4,90,8],[6,3,18],[4,0,3],"It retraces one diameter",[45,8,4],"3 intervals",
    [3,60,3,3],[5,72,0],"Six equal sides|Six obtuse inside angles|Three pairs of parallel sides|Six mirrors","A square|A triangle with all three sides equal",[8.5,4,4],[120,3,0],
    "Chord, tangent",[5,72],[12,12,6]
  ],[1,5,8,14,20],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22],7);
});

test("Equally spaced points give equal chords and the first return closes the route",()=>{
  for(let n=3;n<=12;n++){
    const pts=rimPoints(n,10);
    for(let step=1;step<=6;step++){
      const {count,valid,path}=chordWalk([n,step,12]);
      assert.equal(valid,step<n);
      if(!valid)continue;
      assert.equal(new Set(path).size,count);
      assert.equal(path.at(-1),0);
      for(let i=0;i<count;i++){
        const [x,y]=pts[path[i]],[u,v]=pts[path[i+1]];
        assert.ok(Math.abs(Math.hypot(x-u,y-v)-20*Math.sin(step*Math.PI/n))<1e-8);
      }
    }
    const {edge,vertex,inside,parallel}=regularFacts(n);
    assert.equal(edge+vertex,n);
    assert.ok(Math.abs(inside*n-180*(n-2))<1e-8);
    assert.equal(parallel,n%2===0?n/2:0);
  }
});
