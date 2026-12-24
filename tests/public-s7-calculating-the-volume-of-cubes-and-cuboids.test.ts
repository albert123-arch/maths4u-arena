import test from "node:test";
import assert from "node:assert/strict";
import {volumeLayersDeck as deck} from "../src/lib/public-s7-calculating-the-volume-of-cubes-and-cuboids-deck";
import {checkLesson} from "./public-lesson-checks";
import {buildVolume,stepVolume,recast} from "../src/lib/public-s7-calculating-the-volume-of-cubes-and-cuboids-tools";

test("Stage 7 derives volume from layers and preserves it across cuts and melts",()=>{
  checkLesson(deck,[
    [1,6,1],[15,4,60],[24,72],[28,112,140],[9,72],[60,60],[72,96,24],[40,30,240],
    [60,240],[32,96],[25,125],[8,216,27],[24,10,240],[20,800],[8,64,128],[24,24,36],"21 × 8|56 × 3|24 × 7",
    [96,40,136],[100,36,136],[210,60,150],[72,5],34,300,3,"60 + 24|48 + 36",
    7,[36,15],[108,9],[48,6,10],[6,36],6,[220,8,4],[144,4],[360,5],[9,1000],[24,192,8],20,6,
    [21,126],26,[1,49]
  ],[1,9,18,26,39],[1,2,3,5,7,8,9,10,11,13,14,16,17,18,19,20,21,22,24,25,26,28,29,30,32,33,35,37,38,39,40,41],3);
});

test("both cuts and the surrounding box agree, including extreme shapes",()=>{
  for(const a of [1,3,12])for(const b of [1,10,12])for(const d of [1,5,12])
  for(const h of [1,4,12])for(const k of [1,7,12]){
    const r=stepVolume([a,b,d,h,k]);
    assert.equal(r.total,r.tower+r.low);
    assert.equal(r.total+r.removed,buildVolume([a+b,d,h+k]).total);
    const melt=recast([a,b,d,k]);
    assert.equal(melt.count*k*k*k+melt.rest,a*b*d);
    assert.ok(melt.rest>=0&&melt.rest<k**3);
  }
});
