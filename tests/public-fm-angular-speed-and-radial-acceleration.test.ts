import assert from "node:assert/strict";
import test from "node:test";
import {fmAngularDeck as deck} from "../src/lib/public-fm-angular-speed-and-radial-acceleration-deck";
import {angularTrial,fmAngularLabs,type FMAngularModel} from "../src/lib/public-fm-angular-speed-and-radial-acceleration-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 3.1 · Angular speed and radial acceleration",()=>{
  checkAdvancedHour(deck,"fm","fm_circular_angular",21,[
    "Radians","7/2","9/4",8,"12,0","1/2,2",2,250,"3/2,2/3","1/2",
    "Angular speed","3,6","5/2",10,7,"Up and left",12,"0,48","3,3","0,-12",
    "Weight, normal and tension",36,18,80,4,2,"2/5","9/5","8,3/2",14
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"3.5")&&ok(6,"0.5","2")&&ok(13,"2.5")&&ok(29,"8","1.5"));
  assert(!ok(5,"0","12")&&!ok(6,"2","0.5")&&!ok(18,"0","-48")&&!ok(20,"0","0"));
  assert(!ok(23,"72")&&!ok(24,"64")&&!ok(30,"6"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 3.1 · check radial vectors, arc distance and turn rate throughout continuous motion",()=>{
  for(const key of Object.keys(fmAngularLabs) as FMAngularModel[]){
    const lab=fmAngularLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=angularTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      close(d.period*d.freq,1);close(d.period*d.v,2*Math.PI*d.r);
      close(d.force,d.m*d.v*d.v/d.r);
      for(let sample=0;sample<=256;sample++){
        const p=d.at(sample/16);
        close(Math.hypot(p.x,p.y),d.r);
        close(Math.hypot(p.vx,p.vy),d.v);
        close(Math.hypot(p.ax,p.ay),d.a);
        close(p.vx*p.ax+p.vy*p.ay,0);
        close(p.ax*p.x+p.ay*p.y,-(d.v**2));
        close(p.x*p.vy-p.y*p.vx,d.r**2*d.omega);
        close(p.turns*2*Math.PI*d.r,p.distance);
        close(p.chord,2*d.r*Math.abs(Math.sin(p.angle/2)));
        assert(p.distance+1e-9>=p.chord);
      }
      close(d.at(16).chord,0);
      if(key==="fmAngularClock")close(d.at(16).turns,i?2:1);
      if(key==="fmAngularDirection")close(d.at(4).ay,(i?1:-1)*(j?48:12));
      if(key==="fmAngularForce")close(d.v,6);
    }
  }

});
