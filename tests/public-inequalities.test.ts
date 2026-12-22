import test from "node:test";
import assert from "node:assert/strict";
import {inequalitiesDeck as deck} from "../src/lib/public-inequalities-deck";
import {checkLesson} from "./public-lesson-checks";

import {chain,chains,examples,interval,solve,testInput} from "../src/lib/public-inequalities-tools";
test("Core number lines and Extended signs, chains and decisions",()=>{
  checkLesson(deck,[
    "x > −3","x ≤ 6","Filled at −5, shaded right","x < 2","−7|−2.5|−2","There is a smallest integer solution but no smallest real solution",-1,
    "−4 ≤ x < 1","−0.9|0|1.99","−2 < x ≤ 5",5.5,"2 ≤ x ≤ 2",0,"Infinitely many reals and no integers",
    [-3,-2,-1,0,1],[-4,-3,-2],[-2,4],9,[-5,-3,-1,1,3],-1,3,
    "4 ≤ w < 7",[6,7,8],"4.5 ≤ m < 5.5","−2|−1.5|2",
    "−6 > −14",[-8,-1],"0 = 0","Multiply by −3|Divide by −2",[7,-14],
    "x < 6","x ≥ -3","x ≤ 5","x > 4","x > -4","x ≤ 2","x ≥ -2","x > 7/5",
    "x < 4","x ≤ 4","x ≥ -5","x < 2","x ≥ 8/3","x > -7/2","All real numbers","No solution",
    "x ≤ 6","x < -9/2","x < -10","x ≥ 5","x ≤ -10/3",
    "-3 < x ≤ 4",[1,2,3],"-3 ≤ x < 3",[-2,2],5,
    10,10,9,5,
    "x ≤ −6","x ≥ -3",[2,3,4,5]
  ],[1,8,15,22,26,31,39,47,52,57,61],[1,6,8,14,15,18,22,26,29,32,35,38,40,45,48,51,52,54,57,59,61,62,63],5);
  assert.deepEqual(interval([4,4,1,1]).list,[2]);
  assert.deepEqual(interval([4,4,1,0]).list,[]);
  assert.deepEqual(interval([6,4,1,1]).list,[]);
  assert.equal(solve(15).answer,"All real numbers");
  assert.equal(solve(16).answer,"No solution");
});
test("Test every half-step directly in the original inequality",()=>{
  examples.forEach((row,k)=>{
    const p=solve(k+1);
    for(let t=-32;t<=32;t++){
      const x=t/2;
      const left=row[0]*x+row[1],right=row[2]*x+row[3];
      const ok=(row[4]?left>right:left<right)||!!row[5]&&left===right;
      assert.equal(testInput(k+1,x).ok,ok);
      assert.equal(p.boundary===null?p.all:x===p.boundary?!!p.closed:p.right?x>p.boundary:x<p.boundary,ok);
    }
  });
});
test("Reversing a chain also exchanges its endpoint labels",()=>{
  chains.forEach(([l,m,n,r,a,b],k)=>{
    const p=chain(k+1);
    for(let t=-160;t<=160;t++){
      const x=t/10,v=m*x+n;
      assert.equal((a?v>=l:v>l)&&(b?v<=r:v<r),(p.left?x>=p.lo:x>p.lo)&&(p.right?x<=p.hi:x<p.hi));
    }
  });
});
