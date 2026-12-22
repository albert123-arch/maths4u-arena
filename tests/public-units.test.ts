import test from "node:test";
import assert from "node:assert/strict";
import {unitsDeck as deck} from "../src/lib/public-units-deck";
import {checkLesson} from "./public-lesson-checks";

import {publicLessonsFor} from "../src/lib/public-lesson";
import {closePairs,closeScale,portion,scales,unitChange,unitsLabs} from "../src/lib/public-units-tools";
test("Understanding units, exact comparisons and practical remainders",()=>{
  checkLesson(deck,[
    "Millimetres","ml|cm³|L",2,[10,1835],"8 kg",
    68,10000,32000,"~10^3~",9.5,1000000,
    [40,160],320,1000,1000,8,
    6,5,1500,360,
    85,750,187,72,22,[43,60],[504,540,5400],
    1.35,14.4,10.8,68,5.95,0.56,400,
    10,"B is heavier by 5 g","760 ml|760 cm³|0.00076 m³",100,50,1080,20,
    1150,3.3,[12,250],"1.3 L",
    460,7250,0.125,"4 L|4000 cm³|4 000 000 mm³",8,
    [3.6,-8],[4.2,-5],[2.8,10],"~6.5\\times10^{-6}~",8,
    [18000,4],[16,200],16,7.65,[33,75],
    2,15,7
  ],[1,6,12,17,21,28,35,42,46,51,56,61],[1,4,8,11,12,14,18,20,24,27,28,31,35,39,42,44,48,50,51,53,58,60,61,62,63],6);
  for(const key of ["mensuration-metric","mensuration-units","mensuration-prisms","standard-form-small-numbers","standard-form-large-numbers"])assert.ok(publicLessonsFor(key).some(l=>l.id===deck.id));
});
test("Every conversion direction uses the metric factor with exact decimal placement",()=>{
  const exponents=[1,2,3,3,2,4,6,3,6,9,3,3,3,3,3,4,2];
  assert.equal(scales.length,exponents.length);
  for(const [i,p] of exponents.entries())for(const reverse of [0,1])for(let e=-6;e<=6;e++){
    const {answer}=unitChange([i+1,125,e,reverse]);
    assert.equal(Number(answer),Number("125e"+(e+(reverse?-p:p))));
    assert.doesNotMatch(answer,/e|\\.0+$/);
  }
  assert.equal(unitChange([10,36,0,1]).answer,"0.000000036");
  assert.match(unitsLabs.umStack.result([5,4,6,5,53]),/120 cubes · 15000 mm³ = 15 cm³/);
});
test("A magnified scale preserves order and a capacity remainder is conserved",()=>{
  for(let i=1;i<=closePairs.length;i++)for(const z of [0,1]){
    const {x,y,start,end}=closeScale([i,z]);
    assert.ok(start<=Math.min(x,y)&&Math.max(x,y)<=end&&start<end);
  }
  for(let m=50;m<=5000;m+=5)for(let v=50;v<=1000;v+=25){
    const {full,left,extra}=portion([m,v]);
    assert.equal(full*v+left,m);
    assert.ok(left>=0&&left<v);
    assert.equal(extra+left,v);
  }
});
