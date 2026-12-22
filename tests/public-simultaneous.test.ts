import test from "node:test";
import assert from "node:assert/strict";
import {simultaneousDeck as deck} from "../src/lib/public-simultaneous-deck";
import {checkLesson} from "./public-lesson-checks";

import {clear,combine,errors,intersection,pairs,replaceY,rows,segment} from "../src/lib/public-simultaneous-tools";
test("Simultaneous equations keep both conditions and exact ordered answers",()=>{
  checkLesson(deck,[
    "x + y = 12","2x + 5y = 39",3,[7,5],"x ≤ 8","20|32|47",[6,9],"The record is impossible",
    "Row I only","Row II only","Row II only","Both rows","Both rows","Row II only","Both rows",
    [5,3,0],[-1,1,4],[-3,-1,3],[4,2,0],[5,1,-3],[0,2,4],"(−2, −4)|(−2, 0)|(−2, 3)","A horizontal line through (0, 2)",
    [3,2],[2,3],[-1,3],"5/2,1/2","5/3,2/3",[-2,1],[-3,2],[1,-1],
    "No solution","0 = 4","Infinitely many solutions","Keep the first equation as a condition","(0, 2)|(4, 0)|(−2, 3)","A useful estimate, but not exact",
    "x + 2","3x + (x + 2) = 10",[2,4],"x + 2(2x + 3) = 1",[5,6],[-1,1],"2x − 21 + 3x = 4",[5,2],
    [-3,7],[2,1],[2,7],[1,5],[0,-4],"-1/2,1/2","-1/2,9/2","8/3,3",
    "Add the rows",[2,4],[2,-1],[2,3],[-1,-2],[-1,3],[0,-2],[1,-1],
    [3,4],[2,4],[4,-1],"-1/2,2",[1,-3],[4,-3],"11/3,2",[-2,5],
    [3,2],[2,2],[2,-1],[-1,2],[4,-1],[-1,4],[-2,3],[-4,4],
    "7/13,4/13",[1,1],[1,-1],"1/2,-1","40/41,-24/41",[3,1],"-1/3,-1","-39/25,77/50",
    6,[4,3],[2,-3,12],[9,2],"10|20|30",-6,"3x + 2y = 7",[4,-3],
    "5,5/2",[2,3],[1,2],[2,1],"8/11,2/11","16/23,41/23",
    [11,7],[5,3],[19,12],[10,8],[30,30],[12,10],
    [5,2],[4,-2],[9,7]
  ],[1,9,16,24,32,38,46,54,62,70,78,86,94,100,106],[1,4,13,16,27,28,32,34,41,52,56,65,70,78,86,96,103,106,107,108],6);
  assert.deepEqual(errors([5,17,7,10]),[1,0]);
  assert.deepEqual(errors([5,5,2,3]),[0,0]);
  assert.equal(intersection(8).label,"Parallel · no solution");
  assert.equal(intersection(9).label,"Same line · infinitely many solutions");
});
test("Every plotted segment and every scaled combination preserves the original solutions",()=>{
  for(let i=1;i<=pairs.length;i++){
    const p=intersection(i);
    if(i<=10)for(const row of rows(i)){
      const pts=segment(row);
      assert.equal(pts.length,2);
      for(const [x,y] of pts){
        assert.equal(Math.max(Math.abs(x),Math.abs(y)),6);
        assert.ok(Math.abs(row[0]*x+row[1]*y-row[2])<1e-9);
      }
    }
    if(p.x===undefined)continue;
    for(const r of [...rows(i),combine([i,12,7,1]),combine([i,3,11,0])]){
      assert.ok(Math.abs(r[0]*p.x+r[1]*p.y-r[2])<1e-8);
    }
    if(i>=11&&i<=20){
      const q=replaceY([i,p.x]);
      assert.equal(q.y,p.y);
      assert.equal(q.trial,pairs[i-1][5]);
    }
  }
});
test("Clearing denominators reaches every term including the right side",()=>{
  for(const [i,k] of [6,6,10,12,6,12,10,15].entries()){
    const r=clear([i+1,k]);
    assert.ok(r.whole);
    assert.deepEqual(r.entries.map(Number),rows(53+i)[0]);
    for(let j=1;j<k;j++)assert.ok(!clear([i+1,j]).whole);
  }
});
