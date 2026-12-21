import test from "node:test";
import assert from "node:assert/strict";
import {spacesDeck as deck} from "../src/lib/public-spaces-deck";
import {checkLesson} from "./public-lesson-checks";
import {diagram,diceSample} from "../src/lib/public-spaces-tools";

test("8.4 ordered pairs, score rules, face sets and exit questions",()=>{
  checkLesson(deck,[
    [3,5,15],[6,8,2],"2,1/18","Four cells make 5 and one makes 8","1/5","1/8",
    "1/6","1/9","1/6","1/6,5/6","2/9","5/12",
    "1/9","14|22|28","3/4","1/36","7/36",[3,5],
    "11/36,5/18","7/20","One score is odd and the other is even|The scores are different","1/18","5/12","Sum of 6",
    "1/6","1/3","11/36","1/2","1/12,1/3",
    "6,1/4","Eight leads in this sample but seven has more ordered pairs",11,5,288,
    "1/8","5/18",25
  ],[1,7,13,19,25,30,35],[1,3,5,7,9,12,13,15,17,19,21,23,25,27,29,30,31,34,35,36,37],4);
});
test("All scores together count every ordered pair once, even for repeated labels",()=>{
  for(let i=1;i<=4;i++)for(let j=1;j<=4;j++)for(let rule=1;rule<=4;rule++){
    let total=0;
    for(let k=0;k<=36;k++)total+=diagram("psFaces",[i,j,rule,k]).hits;
    assert.equal(total,36);
  }
  assert.equal(diagram("psGrid",[3,5,1,6]).hits,3);
  assert.equal(diagram("psGrid",[6,6,2,16]).hits,1);
  assert.equal(diagram("psGrid",[6,6,2,22]).hits,0);
  assert.equal(diagram("psEvent",[6,6,2,4]).hits,15);
});
test("At least one and exactly one differ by the shared cell when present",()=>{
  for(let m=2;m<=6;m++)for(let n=2;n<=6;n++)for(let k=1;k<=12;k++){
    const atLeast=diagram("psEvent",[m,n,3,k]).hits,one=diagram("psEvent",[m,n,4,k]).hits;
    assert.equal(atLeast-one,Number(k<=m&&k<=n));
  }
});
test("Predictions and simulated data remain separate",()=>{
  assert.deepEqual(diceSample([7,36,1]).expected,[1,2,3,4,5,6,5,4,3,2,1]);
  assert.equal(diceSample([7,36,1]).count,9);
  assert.equal(diceSample([8,36,1]).count,10);
  assert.equal(diceSample([7,360,1]).count,49);
  for(let i=1;i<=30;i++){
    const {observed}=diceSample([2,360,i]);
    assert.equal(observed.reduce((a,b)=>a+b),360);
  }
});
