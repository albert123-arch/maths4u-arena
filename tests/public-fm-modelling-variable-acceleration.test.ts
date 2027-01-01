import assert from "node:assert/strict";
import test from "node:test";
import {fmMotionModelDeck as deck} from "../src/lib/public-fm-modelling-variable-acceleration-deck";
import {motionTrial,fmMotionModelLabs,type FMMotionModelModel} from "../src/lib/public-fm-modelling-variable-acceleration-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 5.1 · Modelling Variable Acceleration",()=>{
  checkAdvancedHour(deck,"fm","fm_variable_time",21,[
    "Signed velocity","2,9",1,"-3,3",18,"Add the magnitudes of the areas on the two sides","-11/3","-16/3","3,-18","-44/3,64/3",
    6,"6,2",7,"3,10","24,8","~v\\,dv/dx~","3,6",-12,36,-3,
    8,4,1,"-4,4",8,"Velocity increases and speed decreases",0,2,"0,1",18
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"-3","3")&&ok(10,"-44/3","64/3")&&ok(24,"-4","4"));
  assert(!ok(4,"3","3")&&!ok(10,"44/3","64/3")&&!ok(14,"3","9")&&!ok(18,"12")&&!ok(24,"4","4")&&!ok(29,"0","0"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 5.1 · check signed derivatives, turning events and a change of variable",()=>{
  for(const key of Object.keys(fmMotionModelLabs) as FMMotionModelModel[]){
    const lab=fmMotionModelLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=motionTrial(key,settings);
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
      if(key==="fmMotionModelPath"||key==="fmMotionModelSigned"){
        const n=d.event!;close(d.at(n).v,0);assert(d.at(n-.1).v*d.at(n+.1).v<0);
      }
      if(key==="fmMotionModelNet")close(d.at(d.event!).F,0);
      if(key==="fmMotionModelSpace"){close(d.at(8).x,8);close(d.at(8).a,12);}
      if(key==="fmMotionModelDrag")assert(d.at(16).v*d.at(16).F<0);
    }
  }

});
