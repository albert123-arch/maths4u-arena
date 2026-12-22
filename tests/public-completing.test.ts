import test from "node:test";
import assert from "node:assert/strict";
import {completingDeck as deck} from "../src/lib/public-completing-deck";
import {checkLesson} from "./public-lesson-checks";

test("E2.2 and E2.5 from the corner correction to two exact roots",()=>{
  checkLesson(deck,[
    [8,16],[-12,36],"81/4",
    -29,[-9,1],
    [6,-25],[-4,3],"7/2,-49/4","x² − 3x − 5 = (x − 3/2)² − 29/4","-11/2,-93/4",[-8,8],
    [2,-7],[-1,-7],"5/2,-27/2","-2/3,14/3",[-3,26],[5,16],
    "The shift is correct.|The constant outside must be −5.|At x = 2 the two sides differ by 8.",
    [-8,2],[4,8],[-7,-1],[25,5],0,[2,5],
    [-2,4],[-5,1],[-0.5,1.5],[-4,-2],[-1,5],
    [4,3,2],"−3 − √7|−3 + √7",[5,13],"√15 − 2",[6,5],
    "-3/2,5/2",[-2,2,5],"t > 4"
  ],[1,4,6,12,18,19,25,30,35],[1,2,3,4,5,6,8,10,12,14,16,18,19,21,22,24,25,27,29,30,32,34,35,36,37],4);
});
import {corrected,crossings,completingLabs} from "../src/lib/public-completing-tools";
import {assess} from "../src/lib/public-number-tools";

test("Both signs, non-unit multipliers and rational shifts preserve each coefficient",()=>{
  assert.equal(corrected([0,2,3,0]),null);
  for(let a=-4;a<=4;a++)if(a)for(let b=-16;b<=16;b++)for(let c=-25;c<=25;c++){
    for(const x of [-8,0,3,8]){
      const t=corrected([a,b,c,x])!;
      assert.ok(t.square+t.offset===t.divisor*((a*x+b)*x+c));
      assert.doesNotMatch(t.completed,/NaN|Infinity|undefined/);
    }
  }
  for(let h=-7;h<=7;h+=0.5)for(let x=9;x<=16;x++){
    const n=(x+h)**2;
    assert.equal(completingLabs.csTiles.result([h,x,1]),"Net area · "+n+" · complete square "+n+" · missing 0");
  }
});

test("Solve rational and irrational equations independently, including reversed boxes",()=>{
  const q=deck.fullLesson;
  const cases=[[5,1,8,-9],[19,1,6,-16],[20,1,-12,32],[21,1,8,7],[24,1,-7,10],
    [25,3,-6,-24],[26,-2,-8,10],[27,4,-4,-3],[28,0.5,3,4],[29,2,-8,-10],
    [30,1,-8,-2],[31,2,12,4],[32,1,-5,3],[33,1,4,-11],[36,1,4,-16]];
  for(const [n,a,b,c] of cases){
    const item=q[n-1],[m,d]=item.seed;
    const xs=crossings(m,d);
    assert.equal(xs.length,2);
    for(const x of xs)assert.ok(Math.abs(a*x*x+b*x+c)<1e-9);
    if(item.format==="set")assert.ok(assess(item,xs.map(String).reverse()).correct);
  }
  assert.ok(assess(q[26],["3/2","-1/2"]).correct);
  assert.deepEqual(crossings(5,0),[5]);
  assert.deepEqual(crossings(-1,-5),[]);
  assert.equal(completingLabs.csVertex.result([5,16,0,0]),"Two roots · x = 1 and 9");
});
