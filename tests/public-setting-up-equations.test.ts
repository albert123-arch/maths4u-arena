import test from "node:test";
import assert from "node:assert/strict";
import {settingUpDeck as deck} from "../src/lib/public-setting-up-equations-deck";
import {checkLesson} from "./public-lesson-checks";
import {diagonalCount,residual} from "../src/lib/public-setting-up-equations-tools";

test("Model constraints before accepting a root",()=>{
  checkLesson(deck,[
    "3(x + 4)",[42,50],15,"30 − 2x",26,
    -3,13,5.5,-13,31,70,2.5,-12,4,
    "4n + 13 = 65",130,2.4,12,7.6,2.5,14,7,
    [18,25],[6,43],12,7,
    [23,32],[32,49],[4.5,8.5],[12,18],8,10,
    15,13,8,10,27,
    [8,11],[-9,5],[7,12],[-12,5],[-10,8],
    11,[10,13],"−3 works|8 works",2,[-7,6],
    11,10,"Each diagonal was counted at two ends","(x + 5)/6 = 6/x",[-9,4],
    "The remaining width must be positive",[1.5,2.25],[-12,11],[-5,5],12,
    [1,5],[2,8,6],[3,4],[4,8],
    6,
    [1,5],[4,0],
    4.5,[29,43],4
  ],[1,6,15,23,27,33,38,43,48,53,58,62,63,65],[1,5,6,10,15,18,23,24,26,27,30,33,36,38,39,41,43,45,48,49,51,52,54,55,58,60,62,64,65,66,67],9);
});

test("Diagonals count unordered non-adjacent pairs and the residual changes sign only at simple roots",()=>{
  for(let n=4;n<=18;n++){
    let pairs=0;
    for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if(j-i<n-1)pairs++;
    assert.equal(diagonalCount(n),pairs);
  }
  for(let t=0;t<=6;t+=.5){
    assert.equal(-residual([1,5,2,t])+10,12*t-2*t*t);
    assert.ok(residual([4,4,1,t])>=0);
  }
});
