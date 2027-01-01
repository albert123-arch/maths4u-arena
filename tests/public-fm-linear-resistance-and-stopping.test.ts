import assert from "node:assert/strict";
import test from "node:test";
import {fmLinearDragDeck as deck} from "../src/lib/public-fm-linear-resistance-and-stopping-deck";
import {linearTrial,fmLinearDragLabs,type FMLinearDragModel} from "../src/lib/public-fm-linear-resistance-and-stopping-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 5.4 · Linear Resistance and Stopping",()=>{
  checkAdvancedHour(deck,"fm","fm_variable_resistance",21,[
    "kg/s",2,"6,6",2,1,6,-4,"2,6",4,-2,
    "~-20-v~","-60,-30",3,"10,-10","-5,-10","A nonzero opposing force remains as speed falls towards zero",3,"2,5","12,-3",-3,
    6,"4,8","4,-4","3/2",16,8,0,"2,12","-1/2",0
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(12,"-60","-30")&&ok(24,"1.5")&&ok(29,"-0.5"));
  assert(!ok(8,"6","2")&&!ok(10,"2")&&!ok(15,"5","10")&&!ok(20,"0")&&!ok(23,"4","4")&&!ok(30,"-3"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 5.4 · verify one-sided switch forces, exponential decay and stopping time",()=>{
  for(const key of Object.keys(fmLinearDragLabs) as FMLinearDragModel[]){
    const lab=fmLinearDragLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=linearTrial(key,settings);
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
        close(p.F,(d.cut&&p.t>=d.boundary?0:d.D)-d.k*p.v);
        if(d.stop&&n!==16)assert(p.v>0);
      }
      if(d.stop||d.rise)close(d.read(d.boundary).v,0);
      if(d.cut){
        const a=d.read(d.boundary-1e-9),b=d.read(d.boundary);
        close(a.v,b.v);close(a.x,b.x);close((a.a-b.a)*d.mass,d.D);
        close(b.x+d.tau*b.v,d.V*d.boundary);
      }else if(!d.rise&&!d.stop)close(d.read(d.boundary).v,(d.u+d.V)/2);
    }
  }

});
