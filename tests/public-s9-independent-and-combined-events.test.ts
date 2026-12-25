import test from "node:test";
import assert from "node:assert/strict";
import {combined9Deck as deck} from "../src/lib/public-s9-independent-and-combined-events-deck";
import {checkLesson} from "./public-lesson-checks";
import {tokenTree9,splitTree9,wheels9} from "../src/lib/public-s9-independent-and-combined-events-tools";

test("distinguish independent events and test alternative sampling models",()=>{
  checkLesson(deck,[
    "1/3",0,"Independent","5/8","4/7","5/7","Dependent","3/8","Blue first gives 5/7",
    "3/5","1/4","3/10","3/20","9/20","No, the bus chance depends on the weather","1/4","9/20","11/20","The weather branches have different weights",
    "5/8","Dependent","1/2","Independent","1/3","Independent","2/3","Dependent","1/3","Independent","1/5","Dependent","1/6","The second becomes impossible",
    4,"1/4","1/2","3/4","1/2","3/10","1/10","11/20","The four paths contain different numbers of pairs",
    "1/3","2/15","4/15","8/15","12/25",9,"1/9","1/45","14/45","31/45","7/15",
    30,"3/25","6/25",3,"Release and mix again","5/22","19/33",
    "8/15","10/21","Independent"
  ],[1,10,20,34,43,54,61],[1,3,5,6,10,12,14,16,18,20,21,24,25,33,35,38,40,41,43,46,48,51,53,54,56,58,60,61,62,63],7);
});

test("All ordered paths sum to one and without-replacement weights equal exact pair counts",()=>{
  for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let c=0;c<=5;c++)for(const r of [0,1]){
    const tokens="A".repeat(a)+"B".repeat(b)+"C".repeat(c);
    const tally=new Map<string,number>();
    for(let i=0;i<tokens.length;i++)for(let j=0;j<tokens.length;j++)if(i!==j||r){
      const key=tokens[i]+tokens[j];
      tally.set(key,(tally.get(key)??0)+1);
    }
    const {den,paths}=tokenTree9([a,b,c,r,1,1]);
    for(const path of paths)assert.equal(path.weight,tally.get(path.word)??0);
    assert.equal(paths.reduce((s,p)=>s+p.weight,0),den);
  }
  for(let i=1;i<100;i++)assert.equal(splitTree9([i,35,90,1]).weights.reduce((x,y)=>x+y),10000);
  const batch=wheels9([2,3,3,1,500]);
  assert.deepEqual(batch,wheels9([2,3,3,1,500]));
  assert.ok(batch.hits>0&&batch.hits<500);
});
