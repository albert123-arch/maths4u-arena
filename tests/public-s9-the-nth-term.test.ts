import test from "node:test";
import assert from "node:assert/strict";
import {position9Deck as deck} from "../src/lib/public-s9-the-nth-term-deck";
import {checkLesson} from "./public-lesson-checks";
import {linearCards9} from "../src/lib/public-s9-the-nth-term-tools";

test("Stage 9 links the common difference to the linear position rule",()=>{
  checkLesson(deck,[
    7,-5,"-5n+23",-127,5,
    8,"8n-14",14,-3,"15-3n",6,6,"6n-37","35",
    "(3n + 1)/2",72.5,"(7 − 2n)/3",-11,
    "a + (n − 1)d",[19,12,5,-2],[4,3],"9n+5",
    "10-6n",18,23
  ],[1,6,15,19,23],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25],2);
});

test("fixed changes give exact signed fractions, including constant rows",()=>{
  const r=linearCards9([5,-2,3,20]);
  assert.deepEqual(r.terms,["5/3","1","1/3","-1/3","-1","-5/3","-7/3"]);
  assert.equal(r.target,"-11");
  assert.equal(linearCards9([-9,4,1,7]).target,"15");
  assert.equal(linearCards9([2,0,4,300]).rule,"1/2");
  assert.equal(linearCards9([7,7,7,1]).rule,"n");
  for(const d of [-7,0,1,5])for(const den of [1,2,5])for(let n=1;n<=30;n++){
    const card=linearCards9([10,d,den,n]);
    const [a,b=1]=card.target.split("/").map(Number);
    assert.equal(a*den,b*(10+(n-1)*d));
  }
});
