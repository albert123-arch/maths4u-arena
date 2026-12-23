import test from "node:test";
import assert from "node:assert/strict";
import {vectorsDeck as deck} from "../src/lib/public-vectors-deck";
import {checkLesson} from "./public-lesson-checks";
import {geometry,paths,segments,split} from "../src/lib/public-vectors-tools";

test("Follow directed segments through to position and ratio proofs",()=>{
  checkLesson(deck,[
    [5,7],[9,0],[0,-11],[-7,8],[4,-5],[-9,-4],
    [5,4],[6,-6],[3,-8],[-3,8],[-5,12],[5,-12],[-3,2.5],[5.5,-6],[-10,5],[0,8],[0,0],
    [5,5],[1,-4],[4,0],[0,-3],[-5,0],[-2.5,-0.5],[-6,5],[1,6],[5,-4],[-6,4],[-2,-5],[5,-2],[7,10],[-3,-4],[8,-6],
    [-1,3],[-1,5],[4,1],[-2,-2],[-4,9],[4,-2,3],[2,4],[-7,-7],
    [6,-2],[8,-6],[6,-15],[-8,-14],[0,-20],[5,9],[6,-3],[-4,3],[-5,2],[9,3],[0,0],[-2,5],[4,-7],
    [0,7],[0,5],[3,1],[-3,-2],[-1,2],[-2,9],3,-4,0.5,1,
    [-2,-10],[0.5,5],[-1.5,6],[3,-9],[4,-4],
    [4,-3],[2,7],[3,-2],[-3,8],[-5,-3],[9,-7],[7,-6],[2,4],[-3,-5],[3,7],[-9,3],[4,-10],
    [3,-4],[5,2],"~(\\mathbf{a}+\\mathbf{b})/2~",[5,4],[7,10],[-6,2],
    [13,4],[-5,11],[0,11],[5,0],[-8,5],[-15,13],[3,3],[0,0],[5,3],
    [4,2],[6,3],[5,3],[2,-6],[0,8],[8,6],[3,2],"5/8,3/8",[3,2],[7,0],"~(4\\mathbf a+\\mathbf b)/5~",
    5,13,9,[-12,5],[-4,9],10,
    10,17,8.06,8.49,9.06,2.5,11,0,130,12,-24,
    10,15,5,[6,8],[7,-12],13.04,
    [1,1],"1/2,1/2","-1/2,1/2","1/2,1/2",[10,5],[2,-4],6.5,51,
    "1/3",14,"~\\overrightarrow{PR}=3\\overrightarrow{PQ}~","1/3,1/3","-1,1/2","1/3,1/3",[4,3],"Both vectors have the same start, direction and length",
    [-8,3],10,[3,3]
  ],[1,7,18,33,41,54,64,69,81,87,96,107,113,124,130,138,146],[1,4,7,26,38,42,46,58,61,68,69,72,81,83,89,94,96,106,107,112,115,123,128,133,136,140,145,146,147,148],8);
});

test("Changing the path order keeps the resultant, while changing the ratio moves P",()=>{
  assert.deepEqual(paths([3,2,1,-5,1,-1,1]).sum,[2,7]);
  assert.deepEqual(paths([3,2,1,-5,1,-1,0]).sum,[2,7]);
  assert.deepEqual(segments([1,-2,6,5,1]).step,[-5,-7]);
  for(let m=1;m<=9;m++)for(let n=1;n<=9;n++){
    const {AP,PB}=split([-4,5,8,-7,m,n]);
    for(let j=0;j<2;j++)assert.ok(Math.abs(n*AP[j]-m*PB[j])<1e-10);
  }
});
test("Median and diagonal constructions agree with their independent coordinates",()=>{
  const {A,B,C,M,V,G}=geometry([9,0,3,9]);
  for(let j=0;j<2;j++){
    assert.equal(C[j]/2,M[j]);
    assert.equal(M[j],(A[j]+B[j])/2);
    assert.equal(A[j]+2*(V[j]-A[j])/3,G[j]);
    assert.equal(M[j]*2/3,G[j]);
  }
});
