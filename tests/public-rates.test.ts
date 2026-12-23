import test from "node:test";
import assert from "node:assert/strict";
import {ratesDeck as deck} from "../src/lib/public-rates-deck";
import {checkLesson} from "./public-lesson-checks";
import {activities} from "../src/lib/public-activities";
import {distanceRule,flow,journey,speedUnits,ratesLabs} from "../src/lib/public-rates-tools";

test("21.3 connects unit rates, clock durations and speeds over complete journeys",()=>{
  checkLesson(deck,[
    [12,216],[0.75,20],
    [6,42],[0.75,24],[1.75,105],[25,24],[90,72],[28,196],
    [9,225],[175,250],[13,240],[15,0],[14,25],[19.5,400],
    [0.85,102],[150,1800],[8,32.5],
    [15,142.5],[3.75,24],
    [27,180],[22.5,270],
    [75,68],[150,74.4],[90,1240],
    [90,28],[24,20],[150,48],
    [78,52],[96,80],[135,64],
    [90,300],[15,270],[48,30]
  ],[1,3,9,15,18,20,22,25,28,31],[1,2,3,4,5,7,8,9,11,12,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33],6);
});

test("a distance in kilometres uses hours and a rate in m/s uses seconds",()=>{
  for(const speed of [.5,15,72,360])for(const minutes of [.5,60,150,360]){
    const {distance}=distanceRule([1,speed,minutes]);
    assert.ok(Math.abs(distanceRule([2,distance,minutes]).speed-speed)<1e-8);
    assert.ok(Math.abs(distanceRule([3,distance,speed]).minutes-minutes)<1e-8);
    assert.ok(Math.abs(speedUnits([speed,0,minutes*60]).metres/1000-distance)<1e-8);
  }
  assert.equal(speedUnits([15,1,18]).kph,54);
});
test("net flow stops at empty and elapsed time always includes pauses",()=>{
  assert.deepEqual(flow([4,16,20,180]),{net:-12,final:0,change:-180,dry:15});
  assert.equal(flow([11,11,25,13]).final,13);
  assert.equal(flow([6,3,20,0]).final,60);
  assert.equal(journey([60,90,0,60,60]).average,48);
  for(let stop=1;stop<=180;stop++){
    const r=journey([10,30,stop,20,60]);
    assert.equal(r.rolling,20);
    assert.ok(r.average<20);
    assert.ok(Math.abs(r.average*(90+stop)/60-30)<1e-8);
  }
});

test("rate activities have unique model identifiers in the shared registry",()=>{
  for(const [id,model] of Object.entries(ratesLabs))assert.equal(activities[id as keyof typeof ratesLabs],model);
  assert.ok(!("rtJourney" in ratesLabs));
});
