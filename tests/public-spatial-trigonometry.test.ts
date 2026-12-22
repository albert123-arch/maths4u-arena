import test from "node:test";
import assert from "node:assert/strict";
import {spatialTrigDeck as deck} from "../src/lib/public-spatial-trigonometry-deck";
import {checkLesson} from "./public-lesson-checks";

test("15.8 ordered cuboid, flagpole and square-pyramid sections",()=>{
  checkLesson(deck,[
    5,13,67.4,
    [15,17],28.1,44.9,[8.49,10.39],35.3,54.7,9,
    15,[25,27],53.1,36.9,"8.66",
    "5.66",9,51.1,"OV",
    "PVO","8 cm",9.7,"The apparent angle on the screen","It stays the same",[19.2,39.8],
    12.5,35.2,10
  ],[1,4,11,16,20,26],[1,2,3,4,5,6,8,10,11,12,13,15,16,17,18,19,20,22,24,25,26,27,28],3);
});
import {projection} from "../src/lib/public-spatial-trigonometry-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";

test("a perpendicular foot is on the named plane and projections are orthogonal",()=>{
  for(const x of [1,7.5,12,100])for(const z of [1,4,16,100])for(const h of [1,15,20,100]){
    for(const plane of [0,1,2,3]){
      const p=projection([x,z,h,plane],plane===3);
      const normal=[h,z,x,h][plane],axis=[1,2,0,1][plane];
      const {top,start,foot,length,run,angle}=p;
      assert.equal(foot[axis],start[axis]);
      assert.equal(normal,p.normal);
      assert.equal(foot.reduce((a,b,i)=>a+(b-start[i])*(top[i]-b),0),0);
      assert.ok(Math.abs(length**2-x*x-z*z-h*h)<1e-8);
      assert.ok(Math.abs(length**2-normal**2-run**2)<1e-8);
      assert.ok(Math.abs(angle-Math.asin(normal/length)*180/Math.PI)<1e-8);
    }
  }
});

test("separate projection planes retain the diagonal and existing readers",()=>{
  const x=projection([12,16,15,1]),y=projection([12,16,15,2]);
  assert.equal(x.length,y.length);
  assert.ok(x.angle>y.angle);
  assert.deepEqual(publicLessonsFor("igcse-0580-trigonometry-three-dimensional-trigonometry").slice(0,2).map(p=>p.section),["15.4","15.8"]);
});
