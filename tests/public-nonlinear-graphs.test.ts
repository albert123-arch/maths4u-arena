import test from "node:test";
import assert from "node:assert/strict";
import {nonlinearDeck as deck} from "../src/lib/public-nonlinear-graphs-deck";
import {checkLesson} from "./public-lesson-checks";

test("Other non-linear graphs include close cubic roots, powers, reflections and applied models",()=>{
  checkLesson(deck,[
    [2,4,8],[-6,2],[2,7],[-8,-1,1,8],3.375,-0.875,[2,0.5],
    [2,-2],[-1,2],"-1.7,0.0,1.7",1,
    2,[-2,0,2],-4,-0.625,"It passes through the origin|There is only one real root|It rises as x increases",[2,3],-5,[-2,1],
    [4,1,-2],6.625,"-1.9,-0.3,2.1",2,[-1,0,2],[1,0,4],3,
    2.5,-0.25,"0.25|9",[-4,4],[2,6],[4.25,4.25],[2,6,5],[1,5],
    [3,8],[0.25,1,8],4,[1.5,12],19,3,
    [8,0.25],[-2,4,2,-4],[2,-1],"A guide at y = −4|The point (0, −3)|The point (2, 0)",5,-2,[4,-2],"The heights approach 2 as x increases|The y-intercept is 3",
    36,3,[18,72,144],88,[52,28],720,144,4,
    "A|B|C|E",[-2,-1],
    2,2.5,[-2,-5]
  ],[1,8,12,20,27,35,41,49,57,59],[1,4,6,9,10,13,17,22,23,25,28,30,33,36,39,42,44,47,51,53,56,57,59,60,61],8);
});

import {cubic,powers,probe,exponential,cooling} from "../src/lib/public-nonlinear-graphs-tools";

test("All available cubic levels give the correct number of distinct solutions, including contact",()=>{
  for(let b=-8;b<=8;b++)for(let c=-8;c<=8;c++)for(let level=-15;level<=15;level+=0.5){
    const p=cubic([b,c,0,level]),D=-4*b**3-27*(c-level)**2;
    assert.equal(p.roots.length,D>0?3:D<0||b===0?1:2);
    for(const x of p.roots)assert.ok(Math.abs(x**3+b*x+c-level)<1e-8);
  }
  assert.equal(cubic([-3,2,0,0]).rule,"x³−3x+2");
});

test("Square roots, reciprocal roots and mixed powers distinguish excluded inputs",()=>{
  assert.equal(probe(powers[0],0),"(0, 0)");
  assert.equal(probe(powers[0],0.25),"(0.25, -0.25)");
  assert.match(probe(powers[0],-1),/No real/);
  assert.match(probe(powers[7],0),/No real/);
  assert.equal(probe(powers[5],-1),"(-1, 2)");
});

test("Reverse the input separately from the multiplier and halve only the temperature excess",()=>{
  for(const x of [-3,-1,0,1,2,3]){
    const p=exponential([3,2,-5,0,x]),q=exponential([3,2,-5,1,-x]),r=exponential([-3,2,-5,0,x]);
    assert.equal(p.y,q.y);
    assert.equal(p.y+r.y,-10);
    assert.equal(p.at(x+1)+5,2*(p.y+5));
  }
  const {at}=cooling([20,64,4,0]);
  assert.deepEqual([0,4,8,12].map(at),[84,52,36,28]);
});
