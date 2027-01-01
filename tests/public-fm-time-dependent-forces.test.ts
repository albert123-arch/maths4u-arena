import assert from "node:assert/strict";
import test from "node:test";
import {fmTimeForcesDeck as deck} from "../src/lib/public-fm-time-dependent-forces-deck";
import {clockTrial,fmTimeForcesLabs,type FMTimeForcesModel} from "../src/lib/public-fm-time-dependent-forces-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 5.2 · Time-dependent Forces",()=>{
  checkAdvancedHour(deck,"fm","fm_variable_timeforces",21,[
    "~1+3t^2-t^3~","6,3","2,5",1,"7,-15",6,6,1,2,-4,
    3,"3/2",1,"0,8",4,"~12/(1+t)^2~",12,3,"6,-6",12,
    1,"~12[1-(t+1)e^{-t}]~","7,-6",3,-7,1,12,9,12,"0,0"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"7","-15")&&ok(12,"1.5")&&ok(14,"0","8")&&ok(23,"7","-6"));
  assert(!ok(2,"6","2")&&!ok(4,"2")&&!ok(5,"4","-15")&&!ok(10,"4")&&!ok(12,"3")&&!ok(14,"0","0")&&!ok(19,"6","6"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 5.2 · cross-check initial conditions, impulse and displacement for five drives",()=>{
  for(const key of Object.keys(fmTimeForcesLabs) as FMTimeForcesModel[]){
    const lab=fmTimeForcesLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=clockTrial(key,settings);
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
      let impulse=0,travel=0;
      for(let n=0;n<=256;n++){
        const p=d.at(n/16),weight=n===0||n===256?1:n%2?4:2;
        impulse+=weight*p.F;travel+=weight*p.v;
      }
      assert(Math.abs(impulse*d.duration/768-d.mass*(d.at(16).v-d.at(0).v))<1e-5);
      assert(Math.abs(travel*d.duration/768-d.at(16).x+d.at(0).x)<1e-5);
      if(key==="fmTimeForcesCycle"){close(d.at(16).x,0);close(d.at(8).v,0);}
      if(key==="fmTimeForcesProduct")assert(d.at(4).F>d.at(8).F&&d.at(4).v<d.at(8).v);
    }
  }

});
