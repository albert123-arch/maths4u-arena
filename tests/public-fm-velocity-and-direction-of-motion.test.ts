import assert from "node:assert/strict";
import test from "node:test";
import {fmTangentFlightDeck as deck} from "../src/lib/public-fm-velocity-and-direction-of-motion-deck";
import {directionTrial,fmTangentFlightLabs,type FMTangentFlightModel} from "../src/lib/public-fm-velocity-and-direction-of-motion-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 1.5 · Velocity and direction of motion",()=>{
  checkAdvancedHour(deck,"fm","fm_projectiles_direction",21,[
    "It is negative","10,5","45/2",-45,25,"1,1/2","1/3",1,"-1/3","7/5",
    1,"5,25/4",25,"3",15,"-2/3","5/2",-5,"25,75/4","Vertical velocity is zero",
    "3/2,1/20",15,"10,20",25,"-1/32",1,-2,"-1/2",2,"10,15"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"22.5")&&ok(6,"1","0.5")&&ok(19,"25","18.75")&&ok(25,"-0.03125"));
  assert(!ok(4,"45")&&!ok(6,"0.5","1")&&!ok(9,"1/3")&&!ok(16,"3/2")&&!ok(25,"1/32")&&!ok(27,"2"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 1.5 · distinguish tangents and chords and reconstruct the marked direction",()=>{
  for(const key of Object.keys(fmTangentFlightLabs) as FMTangentFlightModel[]){
    const lab=fmTangentFlightLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=directionTrial(key,settings);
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
      for(let n=1;n<=128;n++){
        const p=d.at(n/8);
        close(Math.tan(p.angle*Math.PI/180),p.vy/d.ux);
        close(d.A-2*d.C*p.x,p.vy/d.ux);
        close(p.y/p.x,d.A-d.C*p.x);
      }
      const X=d.sample.x,H=d.sample.y;
      close(2*H/X-d.slope,d.A);
      close((H/X-d.slope)/X,d.C);
      assert(X>0&&X<d.end.x);
      if(d.kind==="parallel")close(d.slope,d.m);
      if(d.kind==="normal")close(d.slope*d.m,-1);
    }
  }

});
