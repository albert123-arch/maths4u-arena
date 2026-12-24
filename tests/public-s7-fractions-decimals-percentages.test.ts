import test from "node:test";
import assert from "node:assert/strict";
import {fractionPercentsDeck as deck} from "../src/lib/public-s7-fractions-decimals-percentages-deck";
import {checkLesson} from "./public-lesson-checks";
import {sampledCells,bands,barCells,percentSummary} from "../src/lib/public-s7-fractions-decimals-percentages-tools";

test("Connect equivalent shares to equal areas and whole amounts",()=>{
  checkLesson(deck,[
    [6,3,4],"3/5,2/5","7/10,70","2/5,16",[1,3,1.6],"5/4,5/8",[17,51],[160,400],[23,69],[74,37],"40 of 100 equal squares|4 of 10 equal strips",[96,0.96],[43,40,3],
    "9/25,0.36,36","7/10,70",[0.8,80],[40,90,5],"0%|60%|100%","15/50|21/70|27/90","4|20|25|50",[0.28,7,25],[85,0.85,85],"12/25,48","3/50,6","3/4,1/4",[0.62,62],
    [24,25,1],[58,60,60],[0.54,27,50],"89/100,89",[20,40,0.4],[0.01,1,99],[16,0.84],[25,75],[5,65],[44,56],"38,31/50",[20,14],[16,40,80],[45,55],"40,25,1/4",[39,11,50],[22,44],
    [75,123],[175,75,30],"0.35 = 7/20|0.32 ≠ 3/10|0.7 > 69%|9/25 < 0.4","62%","9/20|7/25|3/50","18/25|0.72|36/50","4/9|0.44",
    "1/5,73","2/5,38",[75,33],[46,23],[36,54,18],[140,14,126],[6.5,13,78],[30,345],[18,207],[234,126],"Find 25% and subtract 1%|Multiply 3.5 by 24|Add 20% and 4%",[6,120],"The second group has 14 more map readers","288 ml|Three fifths of the bottle|Six lots of 48 ml",
    "3/4,75,0.75",[40,12.5,37.5],"210|87.5% of 240|240 minus 30","3/4,75,25",
    "0.45,45,11/20",[2,1,3],[126,21,147]
  ],[1,14,27,44,51,65,69],[1,5,9,11,14,16,18,20,24,27,33,34,37,41,43,44,46,47,51,54,57,59,61,64,65,66,67,68,69,70,71],11);
});

test("Select disjoint groups or their complement and avoid invalid markings",()=>{
  for(let a=0;a<=100;a++)for(let b=0;b<=100;b++){
    const empty=sampledCells([a,b,3]),combined=sampledCells([a,b,4]);
    assert.equal(empty.valid,a+b<=100);
    if(empty.valid)assert.equal(empty.total+combined.total,100);
  }
  bands.forEach((n,i)=>{
    for(let x=0;x<=n;x++)assert.equal(barCells([i+1,x]).marked,x*100/n);
    assert.ok(!barCells([i+1,n+1]).valid);
  });
  assert.equal(percentSummary(7,8),"7/8 · 0.875 · 87.5%");
});
