import test from "node:test";
import assert from "node:assert/strict";
import {pendants9Deck as deck} from "../src/lib/public-s9-pendant-design-and-plane-symmetry-deck";
import {checkLesson} from "./public-lesson-checks";
import {pendant9} from "../src/lib/public-s9-pendant-design-and-plane-symmetry-tools";

test("Six pendants connect nets, volume, exposed area and reflective symmetry",()=>{
  checkLesson(deck,[
    [96,152,3],[48,96,1],[120,192,2],
    [72,120,5],[48,88,3],[40,88,5],
    "Rising 45° trace",[20,24],384
  ],[1,4,7],[1,2,3,4,5,6,7,8,9],1);
});

test("Each net keeps the whole boundary, including re-entrant edges, under scaling",()=>{
  const planes=[[0,1,2],[0],[0,1],[0,1,2,3,4],[0,1,2],[0,1,2,3,4]];
  for(const [i,area] of [48,24,60,36,24,20].entries()){
    for(const k of [1,2,3])for(const depth of [1,2,3,4]){
      const p=pendant9([i+1,k,depth,0,0]);
      assert.equal(p.volume,area*k*k*depth);
      assert.equal(p.paint,2*area*k*k+[28,24,36,24,20,24][i]*k*depth);
      assert.deepEqual([0,1,2,3,4].filter(j=>!pendant9([i+1,k,depth,0,j]).misses.length),planes[i]);
      assert.equal(p.net.length,[4,3,3,4,4,12][i]);
      assert.ok(p.net.every(q=>q[1]>=-1e-8));
      for(const [j,[x,y]] of p.net.entries()){
        const [u,v]=p.net[(j+1)%p.net.length];
        assert.ok(Math.abs(Math.hypot(u-x,v-y)-p.sides[j])<1e-8);
      }
    }
  }
});
