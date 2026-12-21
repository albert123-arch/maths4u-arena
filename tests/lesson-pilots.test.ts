import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { checkPilotStep } from "../src/lib/lesson-pilot-check";
import { normalId, rootsId, normalPilot, rootsPilot, publicPilot } from "../src/lib/lesson-pilots";
import { delayModel, delaySample, parabola } from "../src/lib/lesson-pilot-models";
import { normalCdf, normalQuantile } from "../src/lib/s1-normal-model";

test("both pilots stay within their existing lessons and have a contiguous 60-minute sequence", () => {
  for (const p of [normalPilot,rootsPilot]) {
    assert.equal(publicPilot(p.id),p);
    let minute = 0;
    const anchors = new Set<string>();
    for (const [key,,start,end] of p.steps) {
      assert.equal(minute,start);
      assert.ok(end>start);
      minute=end;
      anchors.add(key);
    }
    assert.equal(minute,60);
    assert.equal(anchors.size,p.steps.length);
  }
  assert.equal(publicPilot("orig_quadratics_roots"),undefined);
});

test("the fixed boundary gives theoretical normal areas independently of the viewport or sample", () => {
  for (let mean=60; mean<=72; mean++) {
    const { probability, z } = delayModel(mean);
    assert.equal(z,(66-mean)/6);
    assert.ok(Math.abs(probability+delayModel(132-mean).probability-1)<1e-12);
    if (mean>60) assert.ok(probability>delayModel(mean-1).probability);
    assert.ok(Math.abs(delaySample(mean,100000,17)/100000-probability)<.005);
  }
  assert.deepEqual([60,66,72].map(m=>delayModel(m).probability.toFixed(4)),["0.1587","0.5000","0.8413"]);
  assert.equal(delaySample(60,100,17),24);
  assert.equal(delaySample(60,1000,17),165);
  assert.equal(delaySample(60,1000,18),162);
  assert.equal(delaySample(60,0,17),0);
});

test("standardisation, interval, inverse cutoff and exact rounding checks", () => {
  const ok = (key:string,value:string) => checkPilotStep(normalId,key,value)?.correct;
  assert.ok(ok("sd",String(Math.sqrt(25))));
  assert.ok(ok("z","12/8"));
  assert.ok(ok("mass",(1-normalCdf((84-72)/Math.sqrt(64))).toFixed(4)));
  assert.ok(ok("interval",(normalCdf((29-25)/4)-normalCdf((23-25)/4)).toFixed(4)));
  assert.ok(ok("cutoff",(40+3*normalQuantile(.9)).toFixed(1)));
  assert.match(checkPilotStep(normalId,"mass","0.9332")!.feedback,/left tail/);
  for (const [key,value] of [["sd","25"],["z","0.1875"],["mass","0.067"],["interval","0.4672"],["cutoff","36.2"],["mass","1/0"]]) {
    assert.equal(ok(key,value),false);
  }
});

test("the same parabola in both forms has exactly the displayed distinct roots", () => {
  for (let k=-4;k<=4;k++) {
    const m=parabola(k);
    assert.equal(m.roots.length,k<0?2:k===0?1:0);
    assert.ok(m.d===16-4*(k+4));
    for(const x of [...m.roots,-1,2,4]) {
      assert.ok(Math.abs((x-2)**2+k-(x*x-4*x+4+k))<1e-12);
    }
    for(const x of m.roots) assert.ok(Math.abs(x*x-4*x+4+k)<1e-12);
  }
  assert.deepEqual(parabola(-4).roots,[0,4]);
  assert.deepEqual(parabola(0).roots,[2]);
  assert.equal(parabola(-4).expanded,"x^2-4x");
});

test("all real roots, exact surds, restrictions and mistakes are checked separately", () => {
  const check = (key:string,input:string) => checkPilotStep(rootsId,key,input)!;
  for(const [key,value] of [
    ["zero","x=0 or x=-9"],["monic","3, -4"],["split","4,-3"],["factors","-4/6, 2/4"],
    ["exact","(2+sqrt(6))/2,(2-sqrt(6))/2"],["touch","36/4"],["width","6"],
  ]) assert.equal(check(key,value).correct,true,key);
  for(const [key,value] of [
    ["zero","-9"],["monic","4,-3"],["factors","4,-3"],["exact","-0.225,2.225"],
    ["exact","sqrt("],["touch","-9"],["width","0"],["width","0,6"],
  ]) assert.equal(check(key,value).correct,false,key);
  assert.match(check("zero","-9").feedback,/lost/);
  assert.equal(checkPilotStep(rootsId,"sd","5"),undefined);
  assert.equal(checkPilotStep(normalId,"toString","1"),undefined);
  assert.equal(checkPilotStep("other","zero","0,4"),undefined);
  for(const [a,b,c,values] of [
    [3,-12,0,[0,4]],[2,18,0,[0,-9]],[1,-3,-10,[-2,5]],[1,1,-12,[-4,3]],
    [2,-5,-3,[-.5,3]],[6,1,-2,[-2/3,.5]],[1,6,2,[-3-Math.sqrt(7),-3+Math.sqrt(7)]],
    [2,-4,-1,[1-Math.sqrt(6)/2,1+Math.sqrt(6)/2]],
  ] as const) for(const x of values) assert.ok(Math.abs(a*x*x+b*x+c)<1e-12);
});

test("the zero-root clip has time-ordered English captions and covers only the worked example", () => {
  const vtt = readFileSync("public/lessons/9709/zero-root/en.vtt","utf8");
  const cues = Array.from(vtt.matchAll(/00:(\d+):([\d.]+) --> 00:(\d+):([\d.]+)/g));
  let last=0;
  for(const [,m,s,n,t] of cues) {
    const start=60*Number(m)+Number(s),end=60*Number(n)+Number(t);
    assert.ok(start>=last && end>start && end<78);
    last=end;
  }
  assert.equal(cues.length,21);
  assert.match(vtt,/three x squared equals twelve x/i);
  assert.match(vtt,/zero root during cancellation/);
  assert.doesNotMatch(vtt,/example two|eighteen x/i);
});
