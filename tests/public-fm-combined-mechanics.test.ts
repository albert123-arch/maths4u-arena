import assert from "node:assert/strict";
import test from "node:test";
import {fmCombinedDeck as deck} from "../src/lib/public-fm-combined-mechanics-deck";
import {combinedTrial,fmCombinedLabs,type FMCombinedModel} from "../src/lib/public-fm-combined-mechanics-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 6.8 · Combined Mechanics and Exam Modelling",()=>{
  checkAdvancedHour(deck,"fm","fm_momentum_combined",21,[
    "Horizontal momentum of the particle","7,8","8/5","3/4",10,"The kinetic energy of B just after impact","5,9","9/10",1,"3/5",
    10,"1/4",104,"It must lose contact before the top","-1/2",6,2,12,"3/5","It never stops at a finite time",
    1,"15/2","5/2,1/2","14",32,68,"2/3",8,1,"1/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"1.6")&&ok(10,"0.6")&&ok(15,"-2/4")&&ok(23,"2.5","0.5"));
  assert(!ok(2,"7","-8")&&!ok(3,"0")&&!ok(7,"9","5")&&!ok(9,"-9/8"));
  assert(!ok(15,"1/2")&&!ok(23,"0.5","2.5")&&!ok(30,"3/2"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 6.8 · transfer the launch state and detect loss of circular contact",()=>{
  for(const key of Object.keys(fmCombinedLabs) as FMCombinedModel[]){
    const lab=fmCombinedLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=combinedTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let n=0;n<=160;n++){
        const frame=n/10;
        if(d.kind==="arc"){
          const a=d.at(frame);
          close(d.at(16).y,0);
          close(a.vy*a.vy+2*d.g*a.y,d.v*d.v+2*d.g*d.h);
          close(a.x,d.u*a.t);
          assert(a.X>=57&&a.X<=383&&a.Y>=83&&a.Y<=250);
          if(d.edge)close(d.u,4*(1+d.e));
          else close(d.v,10*d.e);
        }else if(d.kind==="spring"){
          const a=d.at(frame);
          close(a.K+a.E,d.m*d.pair.V**2/2);
          assert(a.x>=d.pair.v*a.t-1e-8);
          close(d.at(16).v,0);
          close(d.at(16).x,d.max);
        }else if(d.kind==="circle"){
          const a=d.at(frame);
          close(a.v2+2*d.g*a.h,d.pair.V**2);
          close(a.N-d.m*d.g*Math.cos(a.angle),d.m*a.v2/d.r);
          assert(a.v2>0&&a.N>=0);
          if(d.complete)close(d.at(16).h,2*d.r);
          else close(d.at(16).N,0);
        }else{
          const a=d.at(frame);
          close(d.speed-d.c*a.x/d.m,a.v);
          close(a.force,-d.c*a.v);
          assert(a.v>0&&a.x<d.limit);
        }
      }
    }
  }
  const marginal=combinedTrial("fmCombinedLoop",[0,0,1,0]);
  assert(marginal.kind==="circle"&&marginal.complete);close(marginal.at(16).N,0);
  const early=combinedTrial("fmCombinedLoop",[0,1,0,0]);
  assert(early.kind==="circle"&&!early.complete);
  close(Math.cos(early.limit),-41/60);
});
