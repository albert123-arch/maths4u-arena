import test from "node:test";
import assert from "node:assert/strict";
import {prismArea9Deck as deck} from "../src/lib/public-s9-surface-area-of-a-prism-deck";
import {checkLesson} from "./public-lesson-checks";
import {skin9,shelter9,compareCylinders9} from "../src/lib/public-s9-surface-area-of-a-prism-tools";

test("Reconstruct a net, include exposed faces only and compare closed cylinders",()=>{
  checkLesson(deck,[
    [8,2],[112,210],70,348,8,
    140,152.25,73,[22,396],268,5,
    [2,4],72,415,[6,18],
    165,180,12
  ],[1,6,12,16],[1,2,3,5,6,8,9,11,12,13,14,15,16,17,18],3);
});

test("The strip preserves arc length, the floor is optional and the volume lock adjusts height",()=>{
  for(let p=0;p<=100;p+=5){
    const {width,area,strip,caps}=skin9([4,9,2,p]);
    const chord=strip[0].slice(1).reduce((s,q,i)=>s+Math.hypot(...q.map((x,j)=>x-strip[0][i][j])),0);
    assert.ok(Math.abs(chord-width)<.011);
    assert.equal(area,104);
    assert.equal(caps.length,2);
    assert.equal(strip[1][0][1]-strip[0][0][1],9);
    if(p===100)assert.ok(strip.flat().every(q=>q[2]===0));
  }
  for(const floor of [0,1])for(const ends of [0,1,2]){
    const s=shelter9([6,4,7,floor,ends,0]);
    assert.equal(s.area,70+42*floor+12*ends);
    assert.equal(s.mesh.faces.length,5);
    assert.ok(s.mesh.faces[2].every(i=>s.mesh.points[i][1]===s.mesh.points[0][1]));
  }
  assert.ok(Math.abs(shelter9([8,2,15,1,2,1]).area-360-32*Math.sqrt(3))<1e-8);
  for(let r=1;r<=10;r++){
    const s=compareCylinders9([3,24,r,1,5]);
    assert.ok(Math.abs(r**2*s.height-216)<1e-8);
    assert.equal(s.other,s.volume);
  }
});
