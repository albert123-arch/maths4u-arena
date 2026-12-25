import test from "node:test";
import assert from "node:assert/strict";
import {bracketsBars9Deck as deck} from "../src/lib/public-s9-brackets-fraction-bars-and-substitution-deck";
import {checkLesson} from "./public-lesson-checks";
import {fractionScope9} from "../src/lib/public-s9-brackets-fraction-bars-and-substitution-tools";

test("One fraction bar and four distinct groupings",()=>{
  checkLesson(deck,[
    "Replace the product by 12 before subtracting.",[8,10],
    10,18,2,12,
    29,83,75,83,6,
    [29,61],[29,61],-12,[18,30],
    [-21,29],"~2x^2+2~|~(x-1)^2+4~",
    4,37,-54
  ],[1,3,7,12,16,18],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],6);
});

test("Changing the scope gives the expected value or an explicit undefined result",()=>{
  for(const x of [-18,-3,0,5,22])for(const a of [-5,0,12])for(let b=1;b<=20;b++)for(let c=0;c<=20;c++){
    const values=[(x+a)/(b-c),x+a/(b-c),(x+a)/b-c,x+a/b-c];
    values.forEach((v,k)=>{
      const res=fractionScope9([x,a,b,c,k+1]);
      if(Number.isFinite(v)){
        const [u,d=1]=res.split("/").map(Number);
        assert.ok(Math.abs(u/d-v)<1e-10);
      }else assert.equal(res,"Undefined");
    });
  }
});
