import test from "node:test";
import assert from "node:assert/strict";
import {conversionsDeck as deck} from "../src/lib/public-conversions-deck";
import {checkLesson} from "./public-lesson-checks";

import {offers,plotting,tank,thermometer,trace} from "../src/lib/public-conversions-tools";

test("Conversion graphs keep the two axis orders and all seven stages",()=>{
  checkLesson(deck,[
    5,8,[17.5,28],"20 miles represents 32 km","Right to the line, then down",45,
    52,27.5,28,2.25,650,"The rates are 1.6 and 60 respectively|Both lines show direct proportion",
    35,28,"B per A",8.5,[24,20],"T requires less A",
    32,14,25,36,"The line misses (0, 0)","F = 1.8C + 32",
    "2 m and 3 kg|4 m and 5 kg",[6,18,30],3,14,
    15,6,"27 L is outside this tank’s capacity",
    42.5,27,"2 cm|8.5 cm|10 cm"
  ],[1,7,13,19,25,29,32],[1,3,5,7,8,10,12,13,14,16,18,19,21,23,25,26,27,28,29,30,31,32,33,34],5);
});
test("Reading in reverse recovers each input, including negative temperatures",()=>{
  for(let n=0;n<=20;n++){
    const [road,clock,mass]=[1,2,3].map(i=>trace([i,n]));
    assert.equal(road.b*5/8,road.a);
    assert.equal(clock.b/60,clock.a);
    assert.equal(mass.b/1000,mass.a);
    const {c,f}=thermometer([n-4]);
    assert.equal((f-32)*5/9,c);
  }
  for(let a=0;a<=40;a++){
    const p=offers([a]);
    assert.equal(p.gold-p.blue,a/4);
  }
});
test("A valid point may be off the grid and the tank has a closed domain",()=>{
  for(let dx=1;dx<=5;dx++)for(let dy=1;dy<=6;dy++)for(let i=0;i<=10;i++){
    const v=plotting([dx,dy,2*i,3*i]);
    assert.equal(v.fits,dx>=2&&dy>=3);
    assert.equal(v.visible,2*i<=v.limit);
    assert.ok(v.correct);
    assert.equal(plotting([dx,dy,2*i,3*i+1]).correct,false);
  }
  for(let d=0;d<=12;d++)assert.equal(tank([d]).litres,[null,null,0,3,6,9,12,15,18,21,24,null,null][d]);
});
