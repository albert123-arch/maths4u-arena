import assert from "node:assert/strict";
import test from "node:test";
import {fmFlightEventsDeck as deck} from "../src/lib/public-fm-time-of-flight-range-and-maximum-height-deck";
import {eventTimeTrial,fmFlightEventsLabs,type FMFlightEventsModel} from "../src/lib/public-fm-time-of-flight-range-and-maximum-height-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 1.2 · Time of flight, range and maximum height",()=>{
  checkAdvancedHour(deck,"fm","fm_projectiles_flight_events",21,[
    "Release",2,36,15,"3,3/2",1,15,20,"20,30",13,
    "192/5","Horizontal range","4/5",4,"160,45",2,"1,2",27,8,9,
    "1,3","20,60",1,3,"3/2","25,20",2,"36,45/4",2,20
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"3","1.5")&&ok(11,"38.4")&&ok(28,"36","11.25"));
  assert(!ok(2,"0")&&!ok(9,"30","20")&&!ok(16,"-1")&&!ok(17,"2","1")&&!ok(21,"3","1")&&!ok(23,"2"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 1.2 · find the peak, count valid crossings and compare complementary launches",()=>{
  for(const key of Object.keys(fmFlightEventsLabs) as FMFlightEventsModel[]){
    const lab=fmFlightEventsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=eventTimeTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let n=0;n<=128;n++){
        const p=d.at(n/8);
        assert(p.y>=-1e-8&&p.y<=d.high+1e-8);
        close(p.vx,d.ux);close(p.vy,d.uy-d.g*p.t);
        close(p.x,p.t*d.ux);close(p.dy,p.t*(p.vy+d.uy)/2);
        close(p.speed**2+2*d.g*p.y,d.start.speed**2+2*d.g*d.height);
        close(d.atX(p.x).y,p.y);
      }
      close(d.end.y,0);close(d.end.vy,-d.impact);close(d.peak.y,d.high);
      close(d.timesAt(d.high).length,1);close(d.timesAt(d.high)[0],d.apex);
      close(d.timesAt(0).at(-1)!,d.duration);
      assert(d.timesAt(-1).length===0&&d.timesAt(d.high+1).length===0);
      if(d.height===0)close(d.duration,2*d.apex);
      else assert(d.duration>2*d.apex);
      if(d.kind==="pair")close(d.end.x,38.4*(1+j)**2);
      if(d.kind==="gate"){
        assert.equal(d.hits.length,i?1:2);
        for(const time of d.hits)close(d.atTime(time).y,d.target);
        close(d.hits[0]+d.hits.at(-1)!,2*d.apex);
      }
    }
  }

});
