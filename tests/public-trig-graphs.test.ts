import test from "node:test";
import assert from "node:assert/strict";
import {trigGraphsDeck as deck} from "../src/lib/public-trig-graphs-deck";
import {curves,hits,intersections,period,poles,trigValue} from "../src/lib/public-trig-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkLesson} from "./public-lesson-checks";

test("15.5 covers three graph investigations and all solutions in a closed interval",()=>{
  checkLesson(deck,[
    "~\\frac{\\sqrt3}{2}~",2,[1,90],"180° to 270°|270° to 360°",3,
    [1,0,-1,0,1],0,[0,360],180,"90° to 180°|180° to 270°",
    [90,270],2,[0,180,360],[135,315],"cos 90° = 0|tan 90° has no value",
    [0,0,2],[210,330],[120,240],[0.75,2],
    2,143,"~\\sqrt3~",
    [30,150],[90,270],[45,225],
    129,16,302,191,288,251,153,248,333,84,
    [36.9,143.1],[1,270],[110.5,249.5],[63.4,243.4],
    [228.6,311.4],[66.4,293.6],[123.7,303.7],[14.5,165.5],[143.1,216.9],[163.3,343.3],
    360,360,[180,2],[1,-1],180,"tan(x + 180°) = tan x|sin(x + 360°) = sin x",180,3,[45,135,225,315],[60,180,300],[45,135,225,315],[0,30,150,180,360],
    "-1/2",107,[104,284]
  ],[1,6,11,16,20,23,26,36,40,46,58],[1,3,5,6,8,10,11,14,17,18,21,23,25,27,30,34,36,38,41,43,45,46,48,51,58,59,60],4);
});

const radians=Math.PI/180;
const fnAt=(fn:number,x:number)=>[Math.sin,Math.cos,Math.tan][fn](x*radians);
test("15.5 graphs break at all vertical asymptotes and include both ends",()=>{
  for(const fn of [0,1,2])for(const k of [1,2,3]){
    const gap=poles(fn,k),segments=curves(fn,k,3.45);
    assert.equal(segments.length,1+gap.length);
    assert.equal(segments[0][0][0],0);
    assert.equal(segments.at(-1)!.at(-1)![0],360);
    for(const pole of gap){
      assert.equal(trigValue(fn,pole*k),null);
      assert.ok(segments.every(line=>line[0][0]>pole||line.at(-1)![0]<pole));
    }
    for(const line of segments)for(const [x,y] of line){
      assert.ok(Math.abs(y-fnAt(fn,x*k))<1e-8&&Math.abs(y)<=3.45);
    }
    for(const x of [0,1,7,29,42]){
      assert.ok(Math.abs(fnAt(fn,x*k)-fnAt(fn,k*(x+period(fn,k))))<1e-8);
    }
  }
});
test("15.5 every horizontal level has the predicted number of distinct solutions",()=>{
  for(const fn of [0,1,2])for(const k of [1,2,3])for(let i=-300;i<=300;i++){
    const height=i/100,roots=intersections(fn,height,k);
    const count=fn===2?2*k+Number(i===0):Math.abs(i)>100?0:
      Math.abs(i)===100?k+Number(fn===1&&i===100):2*k+Number(fn===0&&i===0);
    assert.equal(roots.length,count);
    assert.equal(new Set(roots).size,count);
    for(const x of roots){
      assert.ok(x>=0&&x<=360);
      assert.ok(Math.abs(fnAt(fn,k*x)-height)<1e-8);
    }
  }
  assert.deepEqual(hits(0,[0,0]),[0,180,360]);
  assert.deepEqual(hits(1,[1.01,-1]),[180]);
  assert.deepEqual(hits(2,[-1,1]),[45,135,225,315]);
});
test("15.5 partner angles, rounded solutions and two-level equations are verified independently",()=>{
  const cards=deck.fullLesson;
  for(const q of cards.slice(25,35)){
    const [fn,x]=q.seed;
    assert.notEqual(x,Number(q.answer));
    assert.ok(Math.abs(fnAt(fn,x)-fnAt(fn,Number(q.answer)))<1e-9);
  }
  for(const id of [8,13,14,17,18,23,24,25,36,38,39,40,41,42,43,44,45]){
    const c=cards[id-1],[fn,h]=c.seed;
    const angles=c.answer.split(",");
    assert.deepEqual(angles.map(Number),intersections(fn,h).map(x=>Number(x.toFixed(1))));
    assert.ok(assess(c,angles.reverse()).correct);
    assert.ok(!assess(c,[angles[0],angles[0]]).correct);
  }
  for(let i=54;i<57;i++){
    const c=cards[i],[fn,a,b]=c.seed;
    assert.equal(c.answer,hits(fn,[a,b]).join(","));
  }
  const extension=cards.filter(c=>c.title.startsWith("Optional enrichment")).map(c=>c.n);
  assert.deepEqual(extension,[52,53,54,55,56,57]);
  assert.ok(!deck.hour.some(i=>extension.includes(i)));
  assert.ok(Math.abs(Math.cos(120*radians)+0.5)<1e-9);
  assert.ok(Math.abs(Math.tan(240*radians)-Math.sqrt(3))<1e-9);
  assert.ok(Math.abs(Math.sin(107*radians)-Math.sin(73*radians))<1e-9);
  assert.ok(Math.abs(Math.tan(284*radians)-Math.tan(104*radians))<1e-9);
});
