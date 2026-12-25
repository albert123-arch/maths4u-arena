import test from "node:test";
import assert from "node:assert/strict";
import {interpretGraphs8Deck as deck} from "../src/lib/public-s8-interpreting-graphs-deck";
import {checkLesson} from "./public-lesson-checks";
import {readings8,series8,along8} from "../src/lib/public-s8-interpreting-graphs-tools";

test("Stage 8 multi-component graphs, crossings and changes in speed",()=>{
  checkLesson(deck,[
    "A",[150,90],[270,60],[60,-60],[60,180],[2.5,300],[375,435],[90,90],[4.5,510],
    [3,1],[5,6],[120,100],"A has already finished and B is still running",[120,30],[30,0],"Why A slowed in the third minute",
    [0,600],[5,15],[10,400],15,"Towards the gate at 40 m per minute",[25,300],[1600,300],
    [10,100],[20,-10],[40,85],[3,70],[4,50],[22,27],[4,26],[-2.5,2.5],
    [20,60],[15,-5],[3,65],[95,55],[15,5],[97.5,52.5],[110,100],[10,-5],[40,40],[3,3],
    "Studio A",[23,27.5],[4,32],"3x+20","B saves another 3 credits with each extra hour",5,"No, B always costs 12 credits more",[8,56],
    [60,-300],"They are level there, and B moves ahead immediately afterwards",[5,46]
  ],[1,10,17,24,32,42,50],[1,2,4,6,7,9,10,12,13,15,16,17,18,20,21,23,24,26,27,28,30,31,32,34,36,38,39,41,42,43,44,45,47,49,50,51,52],4);
});

test("A lead change and a shared endpoint have different meanings",()=>{
  const values=(time:number)=>readings8("s8RaceTrace",[time,330]);
  assert.deepEqual(values(2.5),{A:300,B:300,gap:0});
  assert.deepEqual(values(4.5),{A:510,B:510,gap:0});
  assert.deepEqual([2,3,4,5,6].map(t=>Math.sign(values(t).A-values(t).B)),[1,-1,-1,1,0]);
  assert.equal(values(5).A,600);
  assert.equal(values(6).B,600);
  assert.equal(readings8("s8RaceTrace",[3,420]).A,420);
});
test("All markers remain within their axes and interpolation follows the readings",()=>{
  for(const [key,sample] of [["s8RaceTrace",[0,330]],["s8RoadReturn",[0]],["s8StoryPair",[0,1]],["s8StoryPair",[0,2]],["s8StoryPair",[0,3]],["s8OfferLines",[0,12,36,3,12]]] as const){
    const {first,second,tick}=series8(key,[...sample]);
    for(const list of [first,second]){
      assert.equal(list.length,7);
      for(let i=0;i<=6;i++){
        assert.equal(along8(list,i),list[i]);
        assert.ok(list[i]>=0&&list[i]<=tick*6);
        if(i<6)assert.equal(along8(list,i+.5),(list[i]+list[i+1])/2);
      }
    }
  }
  assert.deepEqual(readings8("s8RoadReturn",[25]),{A:300,B:300,gap:0});
  assert.equal(readings8("s8StoryPair",[4,2]).gap,0);
  assert.equal(readings8("s8OfferLines",[4,6,8,3,20]).gap,0);
});
