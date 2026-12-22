import test from "node:test";
import assert from "node:assert/strict";
import {programmingDeck as deck} from "../src/lib/public-programming-deck";
import {checkLesson} from "./public-lesson-checks";

import {best,candidates,feasible,level} from "../src/lib/public-programming-tools";
test("Optional enrichment distinguishes a linear optimum from the assessed E2.6 prerequisite",()=>{
  checkLesson(deck,[
    "x + 2y ≤ 8|2x + y ≤ 10","(4, 2)|(2, 3)",[4,2],
    12,"-3/2",16,"Along the edge from (4, 2) to (5, 0)",
    "10/3,7/3","61/3",18,
    1,[4,1],
    1,16,2
  ],[1,4,8,11,13],[1,2,3,4,5,6,8,9,10,11,12,13,14,15],3);
  assert.match(deck.name,/Optional enrichment/);
  assert.equal(best([9,4,3],false).top,"61/3");
  assert.equal(best([9,4,3],true).places,"(4, 1)");
  assert.equal(best([10,2,1],false).winners.length,2);
  assert.ok(!feasible(9,4,2));
});
test("Every target lies on its value line and every whole optimum dominates the lattice",()=>{
  for(const n of [9,10])for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
    const p=best([n,a,b],true);
    assert.equal(Number(p.top),Math.max(...candidates(n).map(([x,y])=>a*x+b*y)));
    for(let k=1;k<=30;k++){
      const line=level([n,a,b,k]);
      assert.equal(line.length,k>6*(a+b)?0:2);
      for(const [x,y] of line){
        assert.ok(Math.abs(a*x+b*y-k)<1e-8);
        assert.ok(Math.min(x,y)>=-1e-8&&Math.max(x,y)<=6+1e-8);
      }
    }
  }
});
