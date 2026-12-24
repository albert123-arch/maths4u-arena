import test from "node:test";
import assert from "node:assert/strict";
import {signedOperationsDeck as deck} from "../src/lib/public-s8-multiplying-and-dividing-integers-deck";
import {checkLesson} from "./public-lesson-checks";
import {productBricks,integerEstimate,signedOperationsLabs} from "../src/lib/public-s8-multiplying-and-dividing-integers-tools";

test("Stage 8 signed multiplication and division, estimates and evidence",()=>{
  checkLesson(deck,[
    -18,[-6,-3],[0,7,14],-8,[-42,42],0,[-44,44],-7,"Each step left adds the opposite of the negative row heading",0,
    [-72,-63],[52,65],[-42,-49],[-55,-60],[-36,-24],[72,80],[72,66],[0,15],[9,0,9],[-19,5],[-48,48],[-36,36],[19,-21],
    [-240,-232],[-800,-779],[600,682],[-540,-558],"−400 credits","Negative",-9,
    [-6,-12,72],[-10,-6,60],[12,-6,-72],[0,0,0],[5,15,75],[-12,7],[-12,12],[99,-9],[-8,-6],-13,8,0,"No number times zero gives 17","−12 ÷ 3",-4,
    [-15,-84],[18,-95],[-16,60],[7,104],[24,-150],[-9,136],[19,-60],[-22,-105],[-5,-20,-600],[24,3,-6],[-90,-90],
    [16,-4],[-48,-12],[-36,16],[-4,400],[-12,-48],[8,-4],[-13,-13],[4,-8],
    [-20,-21],[-20,-21],[20,24],[30,27],[-40,-42],[-25,-27],[30,32],[-30,-28],[16,16],
    [-13,0,13],-17,[12,-44]
  ],[1,11,24,31,46,57,65,74],[1,3,5,7,9,12,16,19,20,23,24,26,28,30,31,34,36,39,42,44,46,49,53,54,56,57,59,62,64,65,67,71,73,74,75,76],6);
});

test("sign reversals and forbidden divisions in the models",()=>{
  for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++){
    const top=productBricks([a,b,c]).at(-1);
    assert.equal(top,a*c*b**2||0);
    assert.equal(top,productBricks([a,-b,c]).at(-1));
  }
  assert.deepEqual(integerEstimate([-42,0,1,40,0]),{estimate:null,exact:null});
  assert.deepEqual(integerEstimate([-42,3,1,-40,4]),{estimate:-10,exact:-14});
  assert.match(signedOperationsLabs.s8Inverse.result([0,0,0]),/no unique quotient/);
});
