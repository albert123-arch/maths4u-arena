import test from "node:test";
import assert from "node:assert/strict";
import {ratioSharesDeck as deck} from "../src/lib/public-s7-sharing-in-a-ratio-deck";
import {checkLesson} from "./public-lesson-checks";
import {shareClue,wholeSets} from "../src/lib/public-s7-sharing-in-a-ratio-tools";

test("Find two shares from totals, fractions, known shares or gaps",()=>{
  checkLesson(deck,[
    [1,2,14,28],[9,6,12,42],[24,16],[60,24,36],[6,36,36],[200,250,50],
    [12,84,36],[360,600],[35,175,140],[1.5,6,7.5],"The two numbers add to 63|The suggested ratio simplifies to 1 to 2|The required split is 18 and 45","Divide 48 by 8 and multiply by 3|Take three eighths of 48|Subtract five eighths of 48 from 48",
    [9,72,99],[80,440],[6,42,24,66],[36,54,9],[24,40,96,160],
    "5/12,7/12,35",[3,5,60],"Four thirteenths of the plants are irises|The iris count is four ninths of the lily count|There are five more lilies per thirteen plants",[144,90,54],[2,5,98,70],
    "Total 48 and ratio 3 to 5|Total 48 and ratio 6 to 10|White exceeds red by 12 and ratio 3 to 5",[3,4,15,20],[5.5,16.5,49.5,82.5],"15 buttons|25 buttons|60 buttons",
    [80,75,5],[48,70,22],[12,20,2,3],"6x","20x",[156,65,91,2],
    [14,56,98],[35,56,91],[6,30,50]
  ],[1,7,13,18,23,27,33],[1,2,4,6,7,9,11,12,13,15,16,17,18,20,21,22,23,24,26,27,29,30,32,33,34,35],5);
});

test("Reduced repeats maximise whole counts and each bracket recovers the same split",()=>{
  for(let a=1;a<=16;a++)for(let b=1;b<=16;b++){
    const clues=[a+b,a,b,Math.abs(a-b)];
    clues.forEach((parts,j)=>{
      const result=shareClue([a,b,parts*11||1,j+1]);
      if(!parts)assert.equal(result,null);
      else assert.deepEqual(result,{parts,unit:"11",first:String(11*a),second:String(11*b),total:String(11*(a+b))});
    });
    let possible=0;
    for(let n=1;n<=500;n++){
      if(n*a%(a+b)===0)possible=n;
      const {A,B,left}=wholeSets([a,b,n]);
      assert.equal(A+B,possible);
      assert.equal(A*b,B*a);
      assert.equal(left,n-possible);
    }
  }
  assert.equal(shareClue([3,5,9,1])?.first,"27/8");
});
