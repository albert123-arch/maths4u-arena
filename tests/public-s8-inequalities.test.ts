import test from "node:test";
import assert from "node:assert/strict";
import {inequalitySetsDeck as deck} from "../src/lib/public-s8-inequalities-deck";
import {checkLesson} from "./public-lesson-checks";
import {intervalData,rayData} from "../src/lib/public-s8-inequalities-tools";

test("Stage 8 rays, intervals and their integer members",()=>{
  checkLesson(deck,[
    [4,5],[-4,2],-2,[-1,0,1,2],1,[-7,-6,-5,-4],"m ≤ 8","0.25",-5,"x ≥ −2",
    "−5 < x < 2","1 < x ≤ 7","−6 ≤ x ≤ −1","−2 ≤ x < 4",1,9,0,"No least value","6 ≤ a < 10","3 < h ≤ 8","2 < x < 5","−4 ≤ x < 0",[5,7],
    "2 < x","n ≤ 4","1.5",[7,6],[6,20],[7,15],[5,6],
    [-3,-2,-1,0],13,[-8,-3],[8,9],[4,5,6,7],[5,4],[1,7],[-2,-1,0,1,2],[-5,4],[-2,8],[5,6,7],[-5,3],[12,13],[-1,0,1,2],[3,4],
    [-5,2],[2,5],[1,0],[9,6],"−2 < x < 3","4 ≤ x ≤ 6","−3 ≤ x < 1",[0,3],
    [-2,3],[2,4],[-6,-3],[-1,0,1,2],[4,2],[3,3],[-4,-3,-2],"1.25 ≤ x ≤ 1.75",[-1,0],[-5,-2],[-1.25,3.5],[-3.5,-0.5],[-2,0],[-6,4],
    "−1.5 < r ≤ 2",[-1,5],[1,4]
  ],[1,11,24,31,46,54,68],[1,2,4,6,7,10,11,13,15,17,19,21,23,24,26,27,29,30,31,33,35,37,38,40,42,44,45,46,48,49,50,52,53,54,56,57,59,61,63,65,67,68,69,70],4);
});

test("check all four endpoint types against direct enumeration, including reversed ranges",()=>{
  const candidates=Array.from({length:21},(_,i)=>i-10);
  for(let a=-10;a<=10;a+=.25)for(let b=-10;b<=10;b+=.25)for(const l of [0,1])for(const r of [0,1]){
    const p=intervalData([a,b,l,r,a]);
    const accepts=(x:number)=>(x>a||(!!l&&x===a))&&(x<b||(!!r&&x===b));
    assert.deepEqual(p.list,candidates.filter(accepts));
    assert.equal(!p.empty,accepts((a+b)/2));
    assert.equal(p.contains(a),accepts(a));
    assert.equal(p.contains(b),accepts(b));
  }
  for(const direction of [0,1])for(const allow of [0,1]){
    assert.equal(rayData([-2.25,direction,allow,-2.25]).inside,!!allow);
    assert.equal(rayData([-2.25,direction,allow,-2]).inside,!!direction);
  }
});
