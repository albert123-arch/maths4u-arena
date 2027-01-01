import assert from "node:assert/strict";
import test from "node:test";
import {fmElasticTurnsDeck as deck} from "../src/lib/public-fm-motion-maximum-speed-and-turning-points-deck";
import {turnTrial,fmElasticTurnsLabs,type FMElasticTurnsModel} from "../src/lib/public-fm-motion-maximum-speed-and-turning-points-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 4.5 · Motion, maximum speed and turning points",()=>{
  checkAdvancedHour(deck,"fm","fm_hooke_speed",21,[
    10,4,"24/5","20,10","1/2","At the equilibrium extension","1/4","5/4","5/4",15,
    "9/2",21,"1/4,37/2","52/5",36,6,2,"4/5","16/5","3/5,9/25",
    "Zero speed and rightward acceleration",3,4,"8,0",7,"14/5,8/5","The slider turns before reaching the target","1/4,1/2",40,-10
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"4.8")&&ok(13,"0.25","18.5")&&ok(20,"0.6","0.36")&&ok(26,"2.8","1.6"));
  assert(!ok(4,"10","20")&&!ok(8,"2.5")&&!ok(16,"10")&&!ok(20,"0.36","0.6")&&!ok(28,"0.5","0.25")&&!ok(30,"0"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 4.5 · separate speed extrema, force balance and first turning positions",()=>{
  for(const key of Object.keys(fmElasticTurnsLabs) as FMElasticTurnsModel[]){
    const lab=fmElasticTurnsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=turnTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      close(d.at(0).v,d.u);close(d.at(0).x,d.x0);
      close(d.at(8).a,0);close(d.at(8).x,d.eq);close(d.at(8).v,d.dir*d.peak);
      close(d.at(16).v,0);close(d.at(16).x,d.turn);assert(d.at(16).a*d.dir<0);
      for(let h=0;h<=128;h++){
        const p=d.at(h/8);
        assert(p.x+2>0&&(d.bench||p.x>=-1e-9));
        close(p.v**2,d.square(p.x));close(p.a*d.m,d.drive-d.k*p.x);
        assert(p.v*d.dir>=-1e-8&&Math.abs(p.v)<=d.peak+1e-8);
        if(h>0&&h<128)assert(p.v*d.dir>0&&p.t>d.at((h-1)/8).t);
        if(h!==64)assert(p.a*d.dir*(64-h)>0);
      }
    }
  }

});
