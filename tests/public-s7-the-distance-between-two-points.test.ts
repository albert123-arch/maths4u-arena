import test from "node:test";
import assert from "node:assert/strict";
import {pointDistancesDeck as deck} from "../src/lib/public-s7-the-distance-between-two-points-deck";
import {checkLesson} from "./public-lesson-checks";
import {alignedPoints,sixTiles} from "../src/lib/public-s7-the-distance-between-two-points-tools";

test("Recover endpoints, distinguish changes and distances, and identify congruent tile vertices",()=>{
  checkLesson(deck,[
    [5,8],[6,11],[4,13],[-9,9],[-11,11],[7,8],
    [13,7,9],[8,4,4],[3,17,14],[14,5,10],[7,7,7],[5.5,1],[8.5,9,10.5],[5,9,14],[0,6,6],[10,350,0.35],
    [6,9,15],[9,9],"The height stays at 2|The length is 8 plus 3|The distance is the same in reverse",[-18,18,-2],"From (−4, 3) to (6, 3)|From (2, −1) to (2, 8)|From (−5, 0) to (−5, −6)",[-12,12],[8.5,-1.5],[-11,7,18],[13,7,20],"Both points are left of zero|The route via zero is a detour|The distance is 7 units",
    [6,-2,-2],[5,-4,5,5],[10,8,36],[8,-5,4,3,4],
    [-1,3,9],[-10,6,4,6],[8,2,-1],[8,7,1],[6,-6,0,6],"(-4, -3)|(6, -3)|(1, 2)|(1, -8)",
    [5,4,-3,-1],[-2,-2,2,3,18],
    [-4,-15,15],[-9,3,5],[3,4,14]
  ],[1,7,17,27,31,37,39],[1,2,4,6,7,9,10,12,14,16,17,18,19,21,24,26,27,29,30,31,32,34,36,37,38,39,40,41],3);
});

test("Every half-unit gap is symmetric and independent of the unchanged coordinate",()=>{
  for(let a=-30;a<=30;a+=.5)for(let b=-30;b<=30;b+=.5)for(const dir of [0,1]){
    const {gap,step,A,B,across}=alignedPoints([a,b,7,dir]);
    assert.equal(A[1-dir],7);
    assert.equal(B[1-dir],7);
    assert.equal(gap,Math.max(a,b)-Math.min(a,b));
    assert.equal(step,b-a);
    assert.equal(across,Math.min(a,b)<0&&Math.max(a,b)>0);
  }
  for(let w=1;w<=12;w++)for(let h=1;h<=12;h++){
    const {P,Q,corner,area}=sixTiles([-4,1,w,h]);
    assert.deepEqual(Q,[corner[0]-w,corner[1]]);
    assert.deepEqual(P,[Q[0]-w,Q[1]-h]);
    assert.equal((corner[0]+4)*(corner[1]-1),6*area);
  }
});
