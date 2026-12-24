import test from "node:test";
import assert from "node:assert/strict";
import {postersDeck as deck} from "../src/lib/public-s7-infographics-deck";
import {checkLesson} from "./public-lesson-checks";
import {pictureScale,posterFigures} from "../src/lib/public-s7-infographics-tools";

test("Stage 7 reads units, interrogates rates and redesigns posters",()=>{
  checkLesson(deck,[
    "Who answered, how many replied and when",[75,10],[60,50,10],[12,10,75],[116,200,58],
    [12,10,2],[2,26],[12,33],[15,40],[35,126],"2 500 000",[90,65,155],[2.5,4.25],[40,60,20],
    [20,80],[500,100],[25,80],[48,54,6],[40,80,15],[180,150,30],[4,960],"No, one owner can have more than one car.",
    [2,4],[4,16,4],"Three identical icons instead of one|A fixed-width bar three times as high","It shows lengths 8 and 12, making the gap look large compared with the counts.",5,"East",
    "Half of this class chose running.","One symbol for 4 votes","Three labelled bars of equal width starting at zero",[50,30,20],"A label saying who voted and how many votes were counted","The 20-vote poll","Select pupils randomly from each year in proportion to year size.",
    66,5,"30% of the pupils in this poll chose swimming."
  ],[1,6,15,23,29,36],[1,2,3,4,5,6,7,9,11,12,14,15,16,18,19,20,21,22,23,24,25,27,28,29,30,31,32,34,35,36,37,38],7);
});

test("changing the denominator reverses the reading ranking and icon area follows both lengths",()=>{
  assert.deepEqual(posterFigures([1,0]).values,[30,36,50]);
  assert.deepEqual(posterFigures([1,1]).values,[75,60,50]);
  assert.deepEqual(posterFigures([2,1]).values,[180,150,240]);
  assert.deepEqual(posterFigures([3,1]).values,[50,30,20]);
  assert.deepEqual(posterFigures([4,1]).values,[10,15,20]);
  for(let k=1;k<=5;k++)for(const both of [0,1]){
    const p=pictureScale([15,k,both]);
    assert.equal(p.second,15*k);
    assert.equal(p.areaFactor,k**(1+both));
  }
});
