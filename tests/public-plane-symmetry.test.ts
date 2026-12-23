import test from "node:test";
import assert from "node:assert/strict";
import {planeSymmetryDeck as deck} from "../src/lib/public-plane-symmetry-deck";
import {checkLesson} from "./public-lesson-checks";
import {matches,symmetries,tiles,transform,unfold} from "../src/lib/public-plane-symmetry-tools";

test("19.1 counts lines and first returns separately",()=>{
  checkLesson(deck,[
    [5,1],[-2,0],
    [4,3],
    [13,1],[2,0],[255,2],[1,1],[2,1,0],
    [45,2],[1,90],[2,0],[0,0,1],[1,0,1],[1,0,1],[0,0,0],[0,1,0],[1,0,1],[1,1,0],[1,0,0],[6,0],
    [3,0],[3,1],[3,3],[4,2],[4,2],[4,4],[4,1],[4,0],[4,1],[12,4],[8,0],[0,5],[3,0],[4,0],[0,9],[5,0],[6,0],
    "(3, 1)|(-3, 1)","(1, 2)|(1, -2)","(-2, 3)|(2, -3)|(-2, -3)","(0, 3)|(0, -3)","(2, 2)|(-2, -2)|(-2, 2)","(-1, 3)|(3, -1)|(-3, -1)",[2,2],[4,0],[1,1],[4,4],[4,0],[8,0],
    "Non-square rhombus|Cross made of five equal squares",[0,1],
    [180,2],[90,180,270],[360,1],[180,2],[180,2],[360,1],[360,1],[360,1],[360,1],[120,3],
    [72,144],[60,120],[45,90],[40,80],[36,72],[30,60],[120,3],[90,4],[360,1],[90,4],[180,2],[9,9],[4,2],
    "Non-square rectangle|Non-square rhombus|Sloping parallelogram with unequal sides","60°|240°|300°","Kite with two unequal pairs|Isosceles trapezium with unequal bases","Every diameter lies on a mirror line|Every angle about its centre gives a match","Turn 120°|Turn 240°","Half-turn|Both diagonal mirrors",[0,2],
    [4,8],[4,4],[90,3]
  ],[1,3,4,9,21,38,50,52,62,75,82],[1,2,3,4,6,8,9,11,14,17,20,21,25,28,32,36,38,41,43,47,49,50,51,52,53,58,62,67,68,71,75,77,81,82,83,84],8);
});

test("candidate mirrors and turns preserve the full cyclic boundary",()=>{
  const counts=[[1,1],[2,2],[4,4],[2,2],[0,2],[1,1],[1,1],[0,1],[1,1],[3,3],[5,5],
    [6,6],[8,8],[9,9],[10,10],[12,12],[0,3],[0,4],[1,1],[4,4],[0,2]];
  for(const [i,{vertices:v}] of tiles.entries()){
    const {axes,turns}=symmetries(v);
    assert.deepEqual([axes.length,turns.length],counts[i]);
    assert.equal(turns[0]*turns.length,360);
    for(let k=1;k<=360;k++){
      assert.equal(matches(v,transform(v,k,false)),turns.includes(k));
      assert.equal(matches(v,transform(v,(k-1)/2,true)),axes.includes((k-1)/2));
    }
    for(const a of axes)assert.ok(!matches(v,transform(v,a,true,1)));
  }
  const square=tiles[2].vertices;
  assert.ok(!matches(square,[square[0],square[2],square[1],square[3]]));
});

test("a punch on a crease is never counted twice",()=>{
  for(let x=0;x<=3;x++)for(let y=0;y<=3;y++){
    const both=(x?2:1)*(y?2:1);
    for(const mode of [1,2,3,4]){
      const marks=unfold([x,y,mode]);
      assert.equal(marks.length,[x?2:1,y?2:1,both,x===y?both:2*both][mode-1]);
      assert.equal(new Set(marks.map(String)).size,marks.length);
      assert.ok(marks.every(([u,v])=>u*u+v*v===x*x+y*y));
    }
  }
});
