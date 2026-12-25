import test from "node:test";
import assert from "node:assert/strict";
import {powerScale9Deck as deck} from "../src/lib/public-s9-multiplying-and-dividing-by-powers-of-10-deck";
import {checkLesson} from "./public-lesson-checks";
import {shift9,scaleShape9} from "../src/lib/public-s9-multiplying-and-dividing-by-powers-of-10-tools";

test("Place value and scaling from decimals to a thousand-cell cube",()=>{
  checkLesson(deck,[
    4000,0.0001,60.3,7460,"518 ÷ 1000|518 × 0.001",8.04,
    3067000,930.8,470,8.06,9.04,0.0685,0.00021,0.000409,
    87,0.506,0.0183,0.000072,3610,36,5.9,2407000,[840,0.00084],
    3,-3,-4,4,2,-2,-2,2,5,-5,-5,5,
    70,100,4900,100,1000,0.36,0.216,
    1200,10000,0.1,0.001,100,1000000,-4,6,100,100,
    47.5,0.09021,[0.64,0.512]
  ],[1,7,15,24,36,43,53],[1,3,4,6,7,9,11,14,15,18,20,22,23,24,25,28,31,32,35,36,37,38,40,42,43,46,47,50,51,52,53,54,55],2);
});

test("The two inverse chart controls cancel and dimensions multiply exponents",()=>{
  for(const n of [1,403,5080,9999])for(let p=0;p<=5;p++)for(let k=-6;k<=6;k++){
    const f=shift9([n,p,k,0]),g=shift9([n,p,-k,1]);
    assert.equal(f.output,g.output);
    assert.equal(Number(f.output),Number(n+"e"+(k-p)));
    assert.doesNotMatch(f.output,/e/);
  }
  for(const d of [1,2,3])for(let k=-2;k<=2;k++)for(let a=1;a<=15;a++){
    const r=scaleShape9([d,a,k]);
    assert.equal(Number(r.result),Number(a**d+"e"+(k*d)));
  }
  assert.equal(shift9([2407,2,-5,1]).output,"2407000");
});
