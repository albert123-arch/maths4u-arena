import assert from "node:assert/strict";
import test from "node:test";
import {fmPowerLimitsDeck as deck} from "../src/lib/public-fm-terminal-speed-limiting-distance-and-power-deck";
import {powerTrial,fmPowerLimitsLabs,type FMPowerLimitsModel} from "../src/lib/public-fm-terminal-speed-limiting-distance-and-power-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 5.6 · Terminal Speed, Limiting Distance and Power",()=>{
  checkAdvancedHour(deck,"fm","fm_variable_limits",21,[
    "6,6",3,6,"The speed stays above 6 m/s at every finite time",21,8,6,"Its speed stays positive and its position stays below 8 m",6,18,
    6,"12,4","5/6","112/9","The drive formula is undefined at zero speed",4,10,50,-14,2,
    "4,3","4/3","8/3",-6,"19/6","3.5 m/s",36,12,72,"8,5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"6")&&ok(13,"10/12")&&ok(22,"8/6")&&ok(30,"8","5"));
  assert(!ok(2,"6")&&!ok(7,"12")&&!ok(12,"4","12")&&!ok(19,"14")&&!ok(25,"-19/6")&&!ok(30,"5","8"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 5.6 · test time, distance and power limits",()=>{
  for(const key of Object.keys(fmPowerLimitsLabs) as FMPowerLimitsModel[]){
    const lab=fmPowerLimitsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=powerTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      assert(d.duration>0&&d.mass>0);
      for(let h=0;h<=64;h++){
        const p=d.at(h/4);
        close(p.F,d.mass*p.a);
        assert(Number.isFinite(p.x+p.v+p.a));
        if(h===0||h===64||h===4*(d.event??-1))continue;
        const delta=1e-5;
        const left=d.read(p.t-delta),right=d.read(p.t+delta);
        assert(Math.abs((right.x-left.x)/(2*delta)-p.v)<1e-5);
        assert(Math.abs((right.v-left.v)/(2*delta)-p.a)<1e-5);
      }
      close(d.at(0).v,d.u);close(d.at(0).x,0);
      for(let n=0;n<=16;n++){
        const p=d.at(n);
        if(d.steady)close(p.F,12-d.k*p.v);
        else if(d.coast)close(p.F,-d.k*(d.finite?Math.sqrt(p.v):p.v));
        else {
          assert(p.v>0);
          const loss=d.free?0:d.load?6*p.v:p.v*p.v;
          close(p.F*p.v,d.P-loss);
          if(d.free||d.load)close(p.v*p.v-d.u**2,d.P*p.t-(d.load?6*p.x:0));
        }
        if(!d.finite&&!d.free)assert((d.u-d.V)*(p.v-d.V)>0);
      }
      const w=d.read(d.T).v;
      if(d.finite){close(w,0);close(d.at(16).x,2*d.u**1.5/3)}
      else if(d.free)close(w*w,d.u*d.u+d.P);
      else if(d.steady||d.coast||d.load)close(w,(d.u+d.V)/2);
      else close(w*w,(d.u*d.u+d.V*d.V)/2);
    }
  }

});
