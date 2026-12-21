import assert from "node:assert/strict";
import test from "node:test";
import { coneDevelopment, coneSteps, measureCone } from "../src/lib/cone-lesson";
import { checkConeStep } from "../src/lib/cone-lesson-check";

function near(actual: number, expected: number) {
  assert.ok(Math.abs(actual - expected) < 1e-8, actual + " differs from " + expected);
}

test("one hour with stable steps, worked values and a constant volume ratio", () => {
  assert.equal(new Set(coneSteps.map(([key])=>key)).size, coneSteps.length);
  let duration = 0;
  for (const [,,start,end] of coneSteps) {
    assert.equal(start, duration);
    assert.ok(end > start);
    duration = end;
  }
  assert.equal(duration, 60);
  for (let h = 4; h <= 16; h++) {
    const m = measureCone(6,h);
    near(m.volume, Math.PI*12*h);
    near(m.volume*3, m.cylinder);
    near(m.slant**2, 36+h*h);
    near(m.total - m.curved, 36*Math.PI);
    near(m.sectorAngle/360 * Math.PI*m.slant**2, m.curved);
  }
  for (const [r,h,l,v,a,s] of [[3,4,5,12,15,24],[5,12,13,100,65,90],[6,8,10,96,60,96],[9,12,15,324,135,216]]) {
    const cone = measureCone(r,h);
    near(cone.slant,l);
    near(cone.volume, v*Math.PI);
    near(cone.curved, a*Math.PI);
    near(cone.total, s*Math.PI);
  }
  near(measureCone(6,16).volume, 2*measureCone(6,8).volume);
  near(measureCone(6,8).sectorAngle,216);
  near(3*75*Math.PI/(Math.PI*25),9);
});

test("unrolling preserves every generator and rim length from cone to sector", () => {
  for (let step=0; step<=100; step++) {
    const points = coneDevelopment(6,8,step/100);
    let arc = 0;
    points.forEach(({x,y,z,screenY},i) => {
      near(Math.hypot(x,y,z),10);
      assert.ok(Number.isFinite(screenY));
      if (step===100) near(y,0);
      if (i) {
        const p=points[i-1];
        const radius=Math.hypot(x,z);
        arc += 2*radius*Math.asin(Math.hypot(x-p.x,z-p.z)/(2*radius));
      }
    });
    near(arc,12*Math.PI);
    const angles = points.map(p=>Math.atan2(p.x,p.screenY));
    assert.ok(angles.indexOf(Math.min(...angles)) < angles.indexOf(Math.max(...angles)));
    if (!step) {
      near(points[0].x,points.at(-1)!.x);
      assert.ok(Math.abs(points[0].x)>1);
    }
  }
});

test("original cone checks accept equivalent forms and distinguish units and misconceptions", () => {
  const check = (key:string, value:string) => checkConeStep("cone-pilot-"+key,value)!;
  for(const [key,value] of [
    ["open","65π cm²"], ["closed","180*pi/2"], ["capacity","96pi"], ["capacity","302 cm^3"],
    ["coating","135π cm²"], ["coating","424"], ["height","18/2 cm"],
  ]) assert.equal(check(key,value).correct,true,key+" "+value);
  for(const [key,value] of [
    ["capacity","96π cm²"], ["capacity","96"], ["open","90pi"], ["open","204"], ["closed","65π"],
    ["coating","339"], ["height","9.01"], ["height","9 cm³"], ["height",""], ["height","1/0"],
  ]) assert.equal(check(key,value).correct,false,key+" "+value);
  assert.match(check("capacity","377").feedback,/right angle/);
  assert.match(check("capacity","905").feedback,/fraction/);
  assert.match(check("coating","339").feedback,/sector/);
  assert.match(check("coating","135π cm³").feedback,/units/);
  assert.equal(checkConeStep("cone-pilot-unknown","1"),undefined);
  assert.equal(checkConeStep("capacity","1"),undefined);
});
