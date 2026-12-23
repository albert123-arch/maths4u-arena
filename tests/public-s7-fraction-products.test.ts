import test from "node:test";
import assert from "node:assert/strict";
import {fractionProductsDeck as deck} from "../src/lib/public-s7-fraction-products-deck";
import {checkLesson} from "./public-lesson-checks";
import {joined,portions,productMark} from "../src/lib/public-s7-fraction-products-tools";

test("Stage 7 fraction multiplication from overlap to bounds",()=>{
  checkLesson(deck,[
    "1/6","6,20,3/10","10,24,5/12","1/10",[12,12],"9/16","5,10/21","5/42",[15,56],
    "1/6","1/2",[12,35],"1/3","9/14","180,9/20",
    "40,24,2/5","5/8","14/25","2/5,3/5","1/2,1/2",
    "72,48,8/15","1/2,1/4",[60,45],"3/20,9/20","9/20,17/20","36,72,1/2",
    "30,3/8","It is smaller than both A and B","2/5,4/11","3/8,2/5","3/10,7/20,2/5","21/40,1/40",
    4,"3/10,3/10,3/5","Three tenths of all seats are occupied window seats",
    "2/9",[80,30],"7/12"
  ],[1,10,16,21,27,33,36],[1,2,3,5,7,9,10,11,12,14,15,16,17,19,20,21,22,24,25,26,27,28,29,31,32,33,34,35,36,37,38],6);
});

test("A second share scales the selected group and preserves the fraction",()=>{
  for(let k=1;k<=12;k++){
    const {total,first,second}=portions([3,1,2,1,k]);
    assert.equal(first*4,total*3);
    assert.equal(second*3,first*2);
    assert.equal(second*2,total);
  }
  assert.equal(joined([2,3,4,5,3]).valid,false);
  assert.deepEqual(joined([2,3,4,3,2]),{cols:5,total:20,left:6,right:6,valid:true});
  assert.equal(productMark([4,5,5,8]).half,"equal to");
  assert.equal(productMark([4,5,5,5]).valid,false);
  assert.equal(productMark([7,8,3,5]).half,"above");
});
