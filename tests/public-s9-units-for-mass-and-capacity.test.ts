import test from "node:test";
import assert from "node:assert/strict";
import {massCapacity9Deck as deck} from "../src/lib/public-s9-units-for-mass-and-capacity-deck";
import {checkLesson} from "./public-lesson-checks";
import {measures9,portions9,volumeFill9,dispense9} from "../src/lib/public-s9-units-for-mass-and-capacity-tools";

test("Distinguish mass, capacity and delivery in matching units",()=>{
  checkLesson(deck,[
    "2 mL","Mass per millilitre of the powder",3,0.003,334,1000,225,24,
    480,17.5,2600,0.085,3500,0.62,50,
    28.4,1750,[3.6,9],48,[1.2,7],2350000,76,4.8,
    250,1000000000,1000000,1000,
    2400,2.4,1800,1000000,"Fit a thicker base inside",
    900,60,[9,90],240000,48,"4 million",4,
    7200,48,9
  ],[1,9,16,24,28,33,40],[1,2,3,5,6,8,9,11,13,15,16,18,20,22,23,24,26,27,28,29,31,32,33,35,36,38,39,40,41,42],4);
});

test("Metric steps, tank volume and whole-portion boundaries preserve the original amount",()=>{
  const sizes=[1e-9,1e-6,.001,1,1000,1e6,1e9,1e12];
  for(const k of [0,1])for(let i=0;i<8;i++)for(let j=0;j<8;j++){
    const r=measures9([3.79,-2,i+1,j+1,k]);
    assert.ok(Math.abs(Number(r.converted)*sizes[j]/(0.0379*sizes[i])-1)<1e-12);
  }
  for(const a of [1,15,80])for(const f of [0,1,25,75,100]){
    const cm=volumeFill9([a,35,4,f,0]),m=volumeFill9([a,35,4,f,1]);
    assert.equal(cm.filled,a*35*4*f/100000);
    assert.equal(m.filled,a*35*4*f*10);
  }
  for(let n=1;n<=1000;n++){
    const c=portions9([3,n,2]),size=(n%200+1)*10,r=dispense9([18,90,size]);
    assert.equal(c.whole*1000+c.rest,3*n);
    assert.equal(r.count*size+r.rest,1620);
    assert.ok(r.rest>=0&&r.rest<size);
  }
});
