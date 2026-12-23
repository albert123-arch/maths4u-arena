import test from "node:test";
import assert from "node:assert/strict";
import {orderingFractionsDeck as deck} from "../src/lib/public-s7-ordering-fractions-deck";
import {checkLesson} from "./public-lesson-checks";
import {digitsOf,packs,ranked,road} from "../src/lib/public-s7-ordering-fractions-tools";

test("Stage 7 ordering fractions, mixed numbers and precision",()=>{
  checkLesson(deck,[
    "1/3,3/4","1/2","Two thirds match four sixths|One third matches two sixths",9,[15,16],"3/5",[9,3],"9/25,0.36,36",
    [3,2],[3,5,8],[2,2,3],30,[4,1,4],[3,1,2],[7,21],[7,63],[12,7,49],
    "1/9,8","5/12","The second rider has travelled 6 km further",
    [3,1],[4,2,3,1],[5,0],"0.42 = 21/50|3/10 ≠ 0.03|0.42 > 2/5",[2,7,11],[12,9,7],[65,66,1],[18,2],"1/8,1/10","5/8,1/40",
    "The first is below 2 and the second above 2",[3,1,2,4],[2,4,1,3],[4,2,3,1],"One fifth is smaller than one third of the same whole",[1,3,2,4],[2,3],[4,1],"0.44,44,11/25",
    "17/8 is above 2 and 19/10 is below 2",[2.375,0.005],"5/12 is smaller",[2,3,4],[3,5,0],[4,3,1,2],
    [2,4,1,3],"3/8|7/20",[3,6,4],[3,3],[6,3],[0,9,0],"0.667 is a rounded value above 2/3",
    [0.41,0.42],[4,5,0],"3/7 then 0.43",
    [3,4,1,2],"7/25,0.28,28","1/6"
  ],[1,9,18,21,31,40,46,53,56],[1,3,5,8,9,12,13,15,17,19,20,21,22,24,27,30,31,32,34,36,39,40,42,43,45,46,47,49,52,53,55,56,57,58],12);
});

test("Division digits, repeating remainders, rounding and equal displays",()=>{
  const x=digitsOf(4,11,2,0);
  assert.deepEqual(x.digits,[3,6]);
  assert.deepEqual(x.remainders,[4,7,4]);
  assert.ok(x.cycle);
  assert.equal(digitsOf(3,8,5,0).last,0);
  assert.equal(digitsOf(999,1000,2,1).label,"1.00");
  assert.equal(digitsOf(5,12,2,1).label,digitsOf(21,50,2,1).label);
  assert.equal(digitsOf(1,11,7,0).label,"0.0909090");
});

test("Pack order is exact and route markers stop at the final post",()=>{
  packs.forEach((p,i)=>{
    const sorted=ranked(i+1);
    assert.deepEqual(sorted.map(x=>x.id),p.map(([n,d],j)=>[n/d,j+1]).sort(([a],[b])=>a-b).map(([,j])=>j));
  });
  assert.deepEqual(road([8,16,3,4]),{first:8,last:3,whole:32});
});
