import test from "node:test";
import assert from "node:assert/strict";
import {parabolaDeck as deck} from "../src/lib/public-parabola-deck";
import {checkLesson} from "./public-lesson-checks";

test("Parabolas progress from first plots to a restricted arch with 24 timed questions",()=>{
  checkLesson(deck,[
    3,[-5,-3,1],-0.5,[2,3],
    [9,9],[-2,-4],-1,
    6,[-2,2],7,3,[-4,2],6,
    "y = x² + 3","y = 2 − x²","y = (x − 2)²","y = (x + 2)² − 1","y = 4 − (x − 1)²",[-1,9],
    5,[-3,-4,-3],[-1,3],[5,-2],
    [-1,3],1.5,-2.25,1,
    [0,3,4],[4,2],1.75,[1,3],3,"The algebra gives −5|The physical path ends at x = 4",
    -9,[-4,2],[10,1],2,[3,-8],[-5,1],
    -5,[3,-5],[3,4],[2,4],
    [2,5],[-3,-6],-2,-5,7,"The minimum is 1|The y-intercept is 5",3,
    -10,[-5,4],6,5,9,
    [-2,-12],[2.5,-4.25],[-4,19],5,[1,10],[-1,-8],11,2,
    [0,8],[3.5,3.5],[0,8],"Its edges are at x = 2 and x = 6|The minimum clearance is 0.5 m",4,3.5,[5,6],
    -4,[-1,4],[-2,6]
  ],[1,5,8,14,20,24,28,34,40,44,51,56,64,71],[1,3,5,7,9,18,20,22,27,29,31,35,39,42,45,52,55,57,60,67,70,71,72,73],10);
});

import {arch,quadratic,parabolaLabs} from "../src/lib/public-parabola-tools";

test("Mirror points, integer roots and repeated roots agree with expanded polynomials",()=>{
  for(let p=-5;p<=5;p++)for(let q=-5;q<=5;q++)for(const a of [-3,-0.5,0.5,2]){
    const f=quadratic("paRoots",[p,q,a,-2.25,0]);
    assert.equal(f.at(p),0);
    assert.equal(f.at(q),0);
    assert.equal(f.at(f.mirror),f.y);
    for(let x=-7;x<=7;x++)assert.equal(f.at(x),a*x*x-a*(p+q)*x+a*p*q);
  }
  assert.match(parabolaLabs.paShape.result([2,3,0,1,0]),/no unique turning/);
  assert.match(parabolaLabs.paRoots.result([4,4,-2,1,1]),/one contact/);
  const table=quadratic("paTable",[1,-4,1,0,1]).table;
  assert.deepEqual(table.map(row=>row[1]),[5,0,-3,-4,-3,0,5]);
});

test("An arch has two feet and a single maximum, with no opening above it",()=>{
  for(let half=1;half<=10;half++)for(const peak of [1,4.5,8,12.5,16]){
    const f=arch([half,peak,50,peak]);
    assert.equal(f.at(0),0);
    assert.equal(f.at(f.span),0);
    assert.equal(f.y,peak);
    assert.equal(f.width,0);
    assert.equal(arch([half,peak,0,peak+0.25]).width,null);
    for(let i=0;i<peak;i+=0.25){
      const {width}=arch([half,peak,50,i]);
      assert.ok(width&&Math.abs(f.at(half-width/2)-i)<1e-10);
      assert.ok(Math.abs(f.at(half+width/2)-i)<1e-10);
    }
  }
  assert.equal(arch([4,8,25,6]).width,4);
  assert.equal(arch([5,12.5,50,8]).width,6);
});
