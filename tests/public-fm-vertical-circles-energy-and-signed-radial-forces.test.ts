import assert from "node:assert/strict";
import test from "node:test";
import {fmVerticalDeck as deck} from "../src/lib/public-fm-vertical-circles-energy-and-signed-radial-forces-deck";
import {radialTrial,fmVerticalLabs,type FMVerticalModel} from "../src/lib/public-fm-vertical-circles-energy-and-signed-radial-forces-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 3.6 · Vertical circles: energy and signed radial forces",()=>{
  checkAdvancedHour(deck,"fm","fm_circular_vertical",21,[
    0,1,109,76,"-1/2","Tension minus weight",60,60,0,44,
    "The wire exerts 5 N outwards",-5,"-5/6",5,"No, it would need to push",3,70,10,"70,50","1/4",
    60,120,"140,80",20,120,"5/2",50,"18/5",-12,36
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"-0.5")&&ok(13,"-10/12")&&ok(19,"70","50")&&ok(28,"3.6"));
  assert(!ok(4,"136")&&!ok(7,"40")&&!ok(9,"10")&&!ok(12,"5")&&!ok(19,"50","70"));
  assert(!ok(23,"80","140")&&!ok(29,"12")&&!ok(30,"216"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 3.6 · check energy, inward sign and non-uniform traversal of a vertical semicircle",()=>{
  for(const key of Object.keys(fmVerticalLabs) as FMVerticalModel[]){
    const lab=fmVerticalLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=radialTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      let old=d.start;
      for(let step=0;step<=128;step++){
        const p=d.at(step/8);
        assert(p.angle>=old.angle-1e-9&&p.v<=old.v+1e-8);
        close(Math.hypot(p.x,p.y),d.r);
        close(p.vx*p.x+p.vy*p.y,0);
        close(p.v2+20*p.h,d.u2+20*d.start.h);
        close(p.Q+10*d.m*p.y/d.r,d.m*p.v2/d.r);
        close(p.vx**2+p.vy**2,p.v2);
        if(step){
          const mean=d.r*(p.angle-old.angle)*128/d.duration;
          assert(Math.abs(mean-(p.v+old.v)/2)<.01);
        }
        old=p;
      }
      if(!d.from)close(d.start.Q-d.end.Q,60*d.m);
      if(key==="fmVerticalRod"&&!j)close(d.end.Q,-5);
      if(key==="fmVerticalString"&&!j)close(d.end.Q,0);
      if(key==="fmVerticalGauge")close(d.end.Q,i?20:10);
    }
  }

});
