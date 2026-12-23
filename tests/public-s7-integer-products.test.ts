import test from "node:test";
import assert from "node:assert/strict";
import {integerProductsDeck as deck} from "../src/lib/public-s7-integer-products-deck";
import {checkLesson} from "./public-lesson-checks";
import {factFamily,frameProducts,stopList,wheelDivisors,wheelTotals} from "../src/lib/public-s7-integer-products-tools";

test("Stage 7 · multiply, divide and estimate with integers, powers and brackets",()=>{
  checkLesson(deck,[
    [-8,-20],[24,-24],[-7,9],[-2,-14],[-48,-48],[0,0],
    [2,-15,-7],[-28,-10],[-6,-8],[-20,12],[-18,-14],
    [-7,-14],[-7,7],[-8,-8],[-63,-9],[0,0],[-8,-8],
    [-6,-24],[8,-56],[-48,-3],[-84,-12],[-9,-6],[-42,-7],
    "3 × (−4)|−60 ÷ 5","3|4|6|8",[-9,-42],"0 × x = −15",
    [-120,-114],[-280,-287],[400,392],[-40,-39],[-30,-32],[-500,-490],[1,-39],[-108,-112],
    [-7,8],[-10,-4],[11,-5],[6,-6],
    [-7,-14,-42],[2,4,6],[9,12],"−20",
    [-12,8,10,-15],[-6,4,5,-30],"−12",
    [-9,9],[6,60],
    [-60,-63],-11,[-1,27]
  ],[1,7,12,18,24,28,36,40,44,47,49],[1,3,6,7,9,11,12,14,17,18,21,23,24,25,27,28,31,35,36,38,40,43,44,46,47,49,50,51],7);
});

test("Signed jumps, inverse operations, division wheels and opposite edges agree",()=>{
  for(let a=-100;a<=100;a++)for(let n=1;n<=12;n++){
    const path=stopList([a,n]),[groups,step,total]=factFamily([a,n]);
    assert.equal(path[0],0);
    assert.equal(path[n],total);
    assert.equal(total/groups,step);
    for(let i=1;i<=n;i++)assert.equal(path[i]-path[i-1],a);
  }
  for(let a=-30;a<=30;a++){
    wheelTotals(a).forEach((t,i)=>assert.equal(t/wheelDivisors[i],a));
    for(let b=1;b<=15;b++){
      const [top,right,bottom,left]=frameProducts([a,b,3,4]);
      assert.deepEqual([top,right,bottom,left],[a*b,b*3,12,4*a]);
      assert.equal(top*bottom,left*right);
    }
  }
});
