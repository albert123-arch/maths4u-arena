import test from "node:test";
import assert from "node:assert/strict";
import {stageNineIndicesDeck as deck} from "../src/lib/public-s9-indices-deck";
import {checkLesson} from "./public-lesson-checks";
import {signedLaw9,exactPower9,powerBox9} from "../src/lib/public-s9-indices-tools";

test("Stage 9 starts with exact reciprocals, index laws and fractional dimensions",()=>{
  checkLesson(deck,[
    3,25,5,5,12,"~a^4\\div a^4~|~a^0~",1,0,
    "1/8","1/27","1/64","1/16","1/5",
    2,-5,-3,6,-3,4,5,-3,2,-3,
    -2,-3,-4,-3,-2,5,-5,-5,-3,-4,
    2,-6,7,-5,6,[15,5],[5,-4],[9,-4],16,[2,-2],[-3,5],"1/9","-1/9",24,
    9,4,
    "1/8","1/27","1/4",5,2,"1/4",
    "1/49",6,-2
  ],[1,9,14,24,34,48,50,56],[1,2,4,6,8,9,10,12,13,14,17,22,24,29,32,34,36,38,40,43,47,49,50,51,55,56,57,58],4);
});

test("signed index rules agree with repeated powers on positive non-unit bases",()=>{
  for(const b of [2,3,5,7,10])for(let m=-5;m<=5;m++)for(let n=-5;n<=5;n++){
    [b**m*b**n,b**m/b**n,(b**m)**n].forEach((expected,i)=>{
      const {value}=signedLaw9([b,m,n,i]);
      const [a,d=1]=value.split("/").map(Number);
      assert.ok(Math.abs(a/d/expected-1)<1e-12);
    });
  }
  assert.equal(exactPower9(10,-100),"1/1"+"0".repeat(100));
  assert.equal(exactPower9(4,0),"1");
  for(const x of [-2,-1,0,1,2]){
    const p=powerBox9([3,x,-1,-1,1]);
    assert.ok(Math.abs(p.size.reduce((a,b)=>a*b)-3**p.exponent)<1e-10);
  }
});
