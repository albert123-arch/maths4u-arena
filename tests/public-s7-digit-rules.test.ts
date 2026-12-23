import test from "node:test";
import assert from "node:assert/strict";
import {digitRulesDeck as deck} from "../src/lib/public-s7-digit-rules-deck";
import {checkLesson} from "./public-lesson-checks";
import {candidateDigits,divisionRecord,slotNumber} from "../src/lib/public-s7-digit-rules-tools";

test("Stage 7 · compare, test and improve divisibility rules",()=>{
  checkLesson(deck,[
    [310,940],[193,1],[1,6],[3,7],[173,5],
    [15,0],[16,2],[0,0],[15,6],[0,6],[15,15],
    [424,932,1100],[2,0],[216,0],[32,4],[0,4],
    "Even with a digit sum divisible by 3",[126,312,450],"The sum is 9 and the ending 16 divides by 4",[126,63],
    0,5,1,5,3,"0|9",2,8,2,0,[408,468],
    [2,2],"Divide 487 by 9 and keep the whole quotient",[7,7],[52,0],
    [702,792],[216,612],[522,528],[312,348],
    "314","123","250","124",[0,4],[0,2],
    "Test the number formed by the last two digits","Accept any digit sum divisible by 9","and","The last digit is 0","3 and 4",
    "The last digit is odd","It is 3 less than 9000, which is divisible by 9","528","Digit sum 12 and ending 72 pass the tests for 3 and 4",[1,106],
    [2,3,6],7,"327"
  ],[1,6,12,17,21,32,36,40,46,51,56],[1,3,5,6,8,10,12,13,16,17,18,20,21,24,26,29,31,32,33,35,36,38,39,40,42,44,46,49,51,54,55,56,57,58],3);
});

test("Candidate digits respect the leading place, and the remainder agrees with each quick test",()=>{
  const digits=Array.from({length:10},(_,i)=>i);
  for(let n=100;n<=999;n++){
    const a=String(n).split("").map(Number);
    assert.equal(slotNumber(a),n);
    for(let d=2;d<=12;d++)for(let i=0;i<3;i++){
      const trial=digits.filter(k=>{
        const s=String(n).split("");
        s[i]=String(k);
        return s[0]!=="0"&&Number.isInteger(Number(s.join(""))/d);
      });
      assert.deepEqual(candidateDigits([...a,i,d]),trial);
    }
  }
  for(let n=101;n<=9999;n++){
    const sum=String(n).split("").reduce((t,x)=>t+Number(x),0);
    for(const d of [2,3,4,5,6,8,9,10,12]){
      const {q,r}=divisionRecord(n,d);
      assert.equal(d*q+r,n);
      assert.ok(r>=0&&r<d);
      if(d===3||d===9)assert.equal(sum%d,r);
      if(d===6||d===12)assert.equal(r===0,sum%3===0&&n%(d/3)===0);
      if(d===4||d===8)assert.equal(r,n%(d===4?100:1000)%d);
      if([2,5,10].includes(d))assert.equal(r,n%10%d);
    }
  }
});
