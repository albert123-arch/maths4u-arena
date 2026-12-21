import assert from "node:assert/strict";
import test from "node:test";
import { checkPilotStep } from "../src/lib/lesson-pilot-check";
import { publicPilot, isPilotSummary, prismPilot, symmetryPilot } from "../src/lib/lesson-pilots";
import { camera, challenge, checkImage, dot, gridPoint, prismMeasures, prismVertices, reflect, triangle, type Vertex } from "../src/lib/shape-labs";

test("0862 pilots have separate handouts, anchors and uninterrupted 60-minute sequences",()=>{
  for(const pilot of [symmetryPilot,prismPilot]) {
    assert.equal(publicPilot(pilot.id),pilot);
    assert.ok(isPilotSummary(pilot.prefix+"-summary"));
    assert.equal(new Set(pilot.steps.map(([key])=>key)).size,8);
    let elapsed=0;
    for(const [,,start,end] of pilot.steps) {
      assert.equal(start,elapsed);
      assert.ok(end>start);
      elapsed=end;
    }
    assert.equal(elapsed,60);
  }
  assert.equal(isPilotSummary("revision"),false);
});

test("reflection is reversible, preserves distances and fixes points on the mirror",()=>{
  for(let m=1;m<=4;m++){
    const p=reflect(dot,m);
    assert.deepEqual(p,[2*m-1,4]);
    assert.deepEqual(reflect(p,m),dot);
    assert.deepEqual(reflect([m,4],m),[m,4]);
    assert.equal(p[0]-m,m-dot[0]);
  }
  assert.deepEqual(reflect([2,-1],0),[-2,-1]);
  assert.deepEqual(reflect([3,3],"diagonal"),[3,3]);
  assert.ok(checkImage(challenge,[[4,1]],"diagonal").correct);
  assert.ok(!checkImage(challenge,[[4,2]],"diagonal").correct);
  assert.ok(checkImage(triangle,[[-3,-1],[1,-1],[-2,-3]],"horizontal").correct);
  assert.match(checkImage(triangle,[[-3,-1],undefined],"horizontal").message,/B′/);
  assert.match(checkImage(triangle,[[-3,-1],[2,-1]],"horizontal").message,/first coordinate/);
  assert.match(checkImage(triangle,[[-3,-1],[1,1]],"horizontal").message,/squares/);
  assert.deepEqual(gridPoint(-4,4,-4),[-4,4]);
  for(const x of [-5,5,1.5,NaN,Infinity]) assert.equal(gridPoint(x,1,-4),undefined);
});

test("two congruent triangular prisms share one diagonal face and fill a box at every length",()=>{
  for(let length=2;length<=10;length++) {
    const a=prismVertices(6,4,length), b=prismVertices(6,4,length,true);
    const shared=a.filter(p=>b.some(q=>p.every((x,i)=>x===q[i])));
    assert.equal(shared.length,4);
    assert.ok(shared.every(([x,y])=>2*x+3*y===0));
    assert.equal(new Set([...a,...b].map(p=>p.join(","))).size,8);
    assert.deepEqual(prismMeasures(6,4,length),{area:12,volume:12*length,box:24*length});
  }
  assert.deepEqual(prismMeasures(8,6,9),{area:24,volume:216,box:432});
});

test("orthogonal camera preserves 3D distances across rotations and projects correct end and side lengths",()=>{
  const points=prismVertices(6,4,5);
  const distance=(a:Vertex,b:Vertex)=>Math.hypot(...a.map((x,i)=>x-b[i]));
  for(let t=-70;t<=70;t+=2) {
    const project=camera("Angled",t);
    for(const a of points)for(const b of points)
      assert.ok(Math.abs(distance(project(a),project(b))-distance(a,b))<1e-10);
  }
  const end=points.map(camera("End",70)), side=points.map(camera("Side",-70));
  assert.deepEqual(end[0].slice(0,2),end[3].slice(0,2));
  assert.equal(end[1][0]-end[0][0],6);
  assert.equal(end[0][1]-end[2][1],4);
  assert.equal(side[3][0]-side[0][0],5);
});

test("only exact answers in the correct lesson pass the ten teaching checks",()=>{
  for (const [id,values] of [
    [symmetryPilot.id,{lines:2,order:4,axis:-3,mirror:(1+7)/2}],
    [prismPilot.id,{end:6*4/2,area:8*6/2,volume:8*6*9/2,length:126/18,compare:24*5/12,fix:15*6}],
  ] as const) {
    for(const [key,value] of Object.entries(values)) {
      assert.equal(checkPilotStep(id,key,String(value))?.correct,true);
      assert.equal(checkPilotStep(id,key,(2*value)+"/2")?.correct,true);
      assert.equal(checkPilotStep(id,key,String(value+1))?.correct,false);
      assert.equal(checkPilotStep(id===prismPilot.id?symmetryPilot.id:prismPilot.id,key,String(value)),undefined);
    }
  }
});
