import test from "node:test";
import assert from "node:assert/strict";
import {scaleDrawingsDeck as deck} from "../src/lib/public-scale-drawings-deck";
import {bearingText,compassPoint,field,metres,scaleDrawingsLabs,sight} from "../src/lib/public-scale-drawings-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkLesson} from "./public-lesson-checks";

test("15.1 covers orientation, ruler offsets, plans, vertical sections and a compass construction",()=>{
  checkLesson(deck,[
    [90,60],[45,90],[68,17],
    25000,[74,83],
    [60,40],[6,4.4],[26.4,14],
    [60,45],[75,15],"36.9",
    "45 and 45|60 and 30",[80,50],[30,15],[300,0],
    [72,10],[6,8.5],
    [200,30],[78,15.6],[16.9,17],
    [48,500],
    42,70,54
  ],[1,4,6,9,12,16,18,21,22],[1,3,4,5,6,8,9,10,11,12,13,14,15,17,18,20,21,22,23,24],5);
});

test("15.1 a reciprocal ray retains its length and the map key preserves real distance",()=>{
  assert.equal(bearingText(405),"045°");
  assert.equal(bearingText(-90),"270°");
  for(let angle=0;angle<360;angle++){
    const p=compassPoint(angle,45),q=compassPoint(angle+180,45);
    assert.ok(Math.abs(Math.hypot(p.x,p.y)-45)<1e-9);
    assert.ok(Math.hypot(p.x+q.x,p.y+q.y)<1e-9);
  }
  assert.equal(compassPoint(0,30).y,-30);
  assert.equal(compassPoint(90,60).x,60);
  assert.equal(metres(60,500),30);
  assert.equal(metres(45,2000),90);
  assert.equal(metres(81-13,250),17);
  assert.equal(metres(54,25000),1350);
  assert.equal(metres(83-9,25000),1850);
  assert.equal(metres(60,400),metres(48,500));
  assert.equal(metres(63-7,750),42);
  assert.equal(metres(70,1500),105);
});

test("15.1 room scales square for area, while offsets and knot allowances are added afterwards",()=>{
  assert.deepEqual([7200,4800].map(x=>x/120),[60,40]);
  const floor=75*55*80**2/1e6;
  assert.equal(floor,26.4);
  assert.equal(Math.ceil(floor/2),14);
  assert.equal(45*30*200**2/1e6,54);
  assert.match(scaleDrawingsLabs.sdRoom.result([75,55,160,1]),/105\.6 m²/);
  const lift=sight([60,45,200]);
  assert.equal(lift.distance,15);
  assert.equal(lift.height,9);
  assert.ok(Math.abs(lift.angle-Math.asin(9/15)*180/Math.PI)<1e-9);
  assert.ok(assess(deck.fullLesson[10],["36.9"]).correct);
  assert.ok(!assess(deck.fullLesson[10],["36.90"]).correct);
  assert.equal(18000/250,72);
  assert.equal(2500/250,10);
  assert.equal(sight([72,24,250]).height+2.5,8.5);
  const rescue=sight([72,30,200]);
  assert.equal(rescue.distance,15.6);
  assert.equal(rescue.height,6);
  assert.equal(Math.ceil(rescue.distance+2*0.65),17);
});

test("15.1 field construction detects impossible triangles, obtuse cases and equal areas on reflection",()=>{
  for(const a of [10,25,50,80,100])for(const b of [10,25,50,70,100])for(const c of [10,30,40,45,50,60,99]){
    const p=field([a,b,c]),s=(a+b+c)/2;
    const squared=s*(s-a)*(s-b)*(s-c);
    assert.equal(!!p,squared>0);
    if(!p)continue;
    assert.ok(Math.abs(p.area-Math.sqrt(squared))<1e-8);
    assert.ok(Math.abs(Math.hypot(p.foot,p.height)-b)<1e-8);
    assert.ok(Math.abs(Math.hypot(p.foot-a,p.height)-c)<1e-8);
  }
  const pairs=[[40,30],[50,30],[45,45],[60,30]];
  assert.deepEqual(pairs.filter(([b,c])=>field([80,b,c])),pairs.slice(2));
  const v=[80,50,50,500,3];
  assert.deepEqual(field(v),{foot:40,height:30,area:1200});
  const result=scaleDrawingsLabs.sdField.result;
  assert.equal(result([...v,0]),result([...v,1]));
  assert.match(result(v),/15 m · area ≈ 300 m²/);
});
