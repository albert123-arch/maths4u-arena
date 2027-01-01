import assert from "node:assert/strict";
import test from "node:test";
import {fmElasticExamDeck as deck} from "../src/lib/public-fm-advanced-elasticity-and-exam-modelling-deck";
import {examTrial,fmElasticExamLabs,type FMElasticExamModel} from "../src/lib/public-fm-advanced-elasticity-and-exam-modelling-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 4.9 · Advanced mechanics and exam modelling",()=>{
  checkAdvancedHour(deck,"fm","fm_hooke_exam",21,[
    "1/5,4/5",20,"9/5",1,"21/40,101/40","A spring attached to the slider",2,32,8,"5/4,11/4",
    2,"1/4","1/4,5/4","It can remain at rest at limiting friction","3/5,2/5",
    "Conservation of horizontal momentum",3,54,"3/5,60",8,0,10,"1,1/2","5/2","200/9",1,40,"5/2","8,2/5",5
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"0.525","2.525")&&ok(10,"1.25","2.75")&&ok(13,"0.25","1.25")&&ok(29,"8","0.4"));
  assert(!ok(1,"2.2","2.8")&&!ok(11,"10")&&!ok(18,"18")&&!ok(19,"60","0.6")&&!ok(26,"0.5")&&!ok(29,"32","0.8"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 4.9 · compare first event, capture and accessible energies",()=>{
  for(const key of Object.keys(fmElasticExamLabs) as FMElasticExamModel[]){
    const lab=fmElasticExamLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=examTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const p=d.p;
      close(p.K+p.stored+p.loss,d.initial+d.measure(0).stored+d.G*p.s);
      close(d.m*p.v2,2*p.K);assert(p.K>=0&&p.stored>=0&&p.length>0);
      if(d.blocked){assert(d.clear&&d.stop<d.target&&d.end.K>0);}
      else close(d.end.K,0);
      if(d.impact){close(d.initial,d.u**2/(2*d.m));close(d.end.stored,d.initial);}
      if(d.sensor)close(d.measure(16-step).K,p.K);
      if(d.slope)close(d.k*d.stop,2*(d.G-d.resistance));
      if(d.clear&&p.s<1)close(p.stored,0);
      if(d.kind==="cord")close((d.start+d.end.x)*d.k,2*d.G);
    }
  }

});
