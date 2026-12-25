import test from "node:test";
import assert from "node:assert/strict";
import {prismVolume9Deck as deck} from "../src/lib/public-s9-volume-of-a-prism-deck";
import {checkLesson} from "./public-lesson-checks";
import {bore9,immersion9,layerPrism9} from "../src/lib/public-s9-volume-of-a-prism-tools";

test("Sweep sections, test equal volumes, drill cylinders and displace water",()=>{
  checkLesson(deck,[
    60,30,180,180,"The area of one triangular end",81,324,"They are equal",
    [63,4],175,6,6,7,
    147,1440,4.05,502.4,20,60,840,
    540,540,12,540,15,"π(R² − r²)",6,
    30,13.6,15,
    720,324,6
  ],[1,9,14,21,28,31],[1,2,4,5,6,8,9,10,11,12,14,16,17,19,20,21,23,24,26,27,28,29,30,31,32,33],4);
});

test("Shoelace areas stay fixed through a sweep, and liquid volume is conserved",()=>{
  for(let i=1;i<=5;i++)for(const t of [0,5,25,50,100]){
    const r=layerPrism9([7.5,4,12,i,t]);
    for(const section of [r.front,r.slice,r.back]){
      const area=section.reduce((sum,[x,y],j)=>{
        const [a,b]=section[(j+1)%section.length];
        return sum+(x*b-y*a)/2;
      },0);
      assert.equal(area,r.area);
      assert.equal(area*12,r.total);
    }
    assert.ok(Math.abs((r.front[0][2]-r.slice[0][2])*r.area-r.swept)<1e-8);
    const w=immersion9([12,17,10,t]);
    assert.ok(Math.abs(12*17*w.water-w.displaced-12*17*12)<1e-8);
    assert.ok(w.bottom>=0&&w.water<30&&w.bottom+10<=30);
  }
  for(let n=0;n<=90;n+=5){
    const r=bore9([8,11,n,100]);
    assert.ok(Math.abs(r.total+11*r.inner**2-704)<1e-8);
  }
});
