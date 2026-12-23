import test from "node:test";
import assert from "node:assert/strict";
import {ratioScaleDeck as deck} from "../src/lib/public-ratio-and-scale-deck";
import {checkLesson} from "./public-lesson-checks";
import {mapRoute,normalise,room} from "../src/lib/public-ratio-and-scale-tools";

test("21.2 uses corresponding lengths, route distances and clear floor dimensions",()=>{
  checkLesson(deck,[
    [16,150],[1,75],[50,0.02],[1,250],[7.5,1],
    [36,63],[4,8],[250,3],[400,9],
    [1,2.5],[0.4,1],[1,0.4],[2.5,1],[1,2],[0.5,1],[1,1.25],[0.8,1],
    [1,0.04],[25,1],[1,1.6],[0.625,1],[36,54],[15,21],[40,2],
    [24,90],[25,75],[18,3],[3.5,6],[3,50],[50,0.02],
    [18,12.8],[25,37.5],
    "One grid square has side 100 m in reality|AB represents 500 m","The track measures 130 mm on the map|The real track is 2.6 km","Going via C takes 400 m|The direct segment measures about 58.3 mm",
    [120,80],[6,4],[24,20],[3,30],[48,28],
    [70,6.64],[18,17.1],[24,21.5],[80,56],
    [200,9],[1.5,14],
    [74,37],[8,4.5],[11,77]
  ],[1,6,10,18,25,31,33,36,41,45,47],[1,2,4,6,8,9,10,13,16,19,22,24,25,27,30,31,32,33,34,35,36,38,39,40,41,43,44,45,46,47,48,49],7);
});

test("either unit form preserves the comparison, and route length is symmetric",()=>{
  for(const a of [.25,1,7.5,3000])for(const b of [.25,1,12.5,3000]){
    assert.ok(Math.abs(normalise([a,b,0])[1]*normalise([a,b,1])[0]-1)<1e-10);
  }
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    const p=mapRoute([i,j,10000,1]);
    assert.deepEqual(p,mapRoute([j,i,10000,1]));
    assert.ok(p.straight<=p.track);
    assert.equal(p.metres,p.track*10);
  }
  assert.equal(mapRoute([0,3,20000,1]).metres,2600);
  assert.ok(Math.abs(mapRoute([1,3,5000,0]).mm-Math.sqrt(3400))<1e-9);
});
test("a wall affects both ends of both dimensions",()=>{
  for(const w of [60,110,160])for(const h of [40,80,100])for(let t=1;t<=8;t++){
    const outer=room([w,h,t,50,0]),inner=room([w,h,t,50,1]);
    assert.equal(outer.width-inner.width,2*t);
    assert.equal(outer.depth-inner.depth,2*t);
    assert.ok(inner.area>0&&outer.area>inner.area);
    assert.ok(Math.abs(inner.area-inner.x*inner.y)<1e-10);
    assert.equal(room([w,h,t,100,1]).area,4*inner.area);
  }
});
