import assert from "node:assert/strict";
import test from "node:test";
import {amVelocityBearingsDeck as deck} from "../src/lib/public-am-velocity-bearings-deck";
import {courseTrial,resolveBearing,trueBearing,bearingText} from "../src/lib/public-am-velocity-bearings-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 13.4a · axis conventions, three figures, accuracy and hours",()=>{
  checkAdditionalHour(deck,"vectors-motion",21,[
    "000","090","330","060","Positive, negative",
    6,"~4\\sqrt3\\mathbf i+4\\mathbf j~",-3,-7,"7.07,7.07",
    7,-9,"-5.00,-8.66","~-6\\sqrt3\\mathbf i+6\\mathbf j~",8,"300",
    10,"037","127","323","270","The speed is zero and the bearing is undefined.",
    [-3,4],[8,-4],[4,2],75,"3/2,-6","-14.14,14.14","233",[1,2]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(18,"037°")&&ok(27,"1.5","-12/2")&&ok(13,"−5.00","−8.66"));
  for(const [n,...a] of [[1,0],[1,360],[2,90],[3,30],[4,60],[6,12],[8,3],[9,7],[10,7.1,7.1],[11,14],[12,9],[13,-5,-8.66],
    [15,2],[16,150],[17,100],[18,37],[19,53],[20,217],[21,90],[23,-6,8],[24,6,-3],[25,6,-3],[26,1.25],[27,1.5,6],[28,14.14,-14.14],
    [29,307],[30,-2,3]])assert(!ok(n,...a.map(String)));
});
test("The compass and inverse transform agree in each quadrant including every axis",()=>{
  for(let a=0;a<360;a++)for(let speed=1;speed<=20;speed++){
    const v=resolveBearing(speed,a);
    assert(Math.abs(Math.hypot(...v)-speed)<1e-9);
    assert.equal(bearingText(trueBearing(v)!),String(a).padStart(3,"0")+"°");
    const w=resolveBearing(speed,a+180);
    assert(Math.abs(v[0]+w[0])<1e-9&&Math.abs(v[1]+w[1])<1e-9);
  }
  assert.equal(trueBearing([0,0]),null);
  assert.equal(bearingText(359.8),"000°");assert.equal(bearingText(-30),"330°");
  assert.deepEqual(resolveBearing(12,270),[-12,0]);assert.deepEqual(resolveBearing(9,180),[0,-9]);
});
test("Angles measured from east reverse the two trigonometric roles",()=>{
  for(let k=0;k<24;k++)for(let n=1;n<=20;n++){
    const a=courseTrial("amResolveTurn",[n,k,2]),b=courseTrial("amBearingParts",[n,k,2]);
    const dial=courseTrial("amAxesBearing",[k,2]);
    assert(Math.abs(a.u[0]-b.u[1])<1e-9&&Math.abs(a.u[1]-b.u[0])<1e-9);
    assert.equal(dial.compass,b.compass);
  }
});
test("Time is applied to each component in hours and zero velocity has no bearing",()=>{
  for(let x=-12;x<=12;x++)for(let y=-12;y<=12;y++){
    const reading=courseTrial("amReadVelocity",[x,y,0,2]);
    assert.equal(reading.bearing===null,x===0&&y===0);
    for(let t=0;t<=8;t++){
      const p=courseTrial("amJourneyClock",[x,y,t,2]);
      assert.deepEqual(p.delta,[x*t/4,y*t/4]);
    }
  }
});
