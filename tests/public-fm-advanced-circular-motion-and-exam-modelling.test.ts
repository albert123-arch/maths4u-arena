import assert from "node:assert/strict";
import test from "node:test";
import {fmOrbitReviewDeck as deck} from "../src/lib/public-fm-advanced-circular-motion-and-exam-modelling-deck";
import {reviewTrial,fmOrbitReviewLabs,type FMOrbitReviewModel} from "../src/lib/public-fm-advanced-circular-motion-and-exam-modelling-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 3.10 · Advanced mechanics and exam modelling",()=>{
  checkAdvancedHour(deck,"fm","fm_circular_modelling",21,[
    "The horizontal string tension",3,3,2,4,"Tangential speed",2,"80/3",5,"-2/3",
    1,12,44,-12,104,"Horizontal momentum is conserved",10,"25/4",25,"409/4",
    "121/50","-61/90","19/3","141/2","189/2,69/2","1/4","9/5,72/25",4,"2,120",10
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"160/6")&&ok(18,"6.25")&&ok(25,"94.5","34.5")&&ok(27,"1.8","2.88"));
  assert(!ok(7,"4")&&!ok(10,"2/3")&&!ok(14,"12")&&!ok(25,"34.5","94.5")&&!ok(26,"1/2")&&!ok(29,"120","2"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 3.10 · identify the radial force, match gauges and test a loop after impact",()=>{
  for(const key of Object.keys(fmOrbitReviewLabs) as FMOrbitReviewModel[]){
    const lab=fmOrbitReviewLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=reviewTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let n=0;n<=128;n++){
        const p=d.at(n/8);
        close(p.x*p.vx+p.y*p.vy,0);
        close(p.vx**2+p.vy**2+20*p.h,d.u2);
        close(p.Q/d.m,p.v2/d.r+(d.flat?0:10*p.co));
        assert(p.Q>=-1e-8);
      }
      if(d.flat){
        close(d.at(16).time,2*Math.PI/d.omega);
        close(d.last,d.bottom);
      }else if(d.slack){
        assert(d.k>2&&d.k<5);close(d.last,0);assert(d.at(16).v>0);
      }else{
        close(d.bottom-d.last,60*d.m);
        close(d.at(16).h,2*d.r);
        assert(d.k>=5);
      }
      if(d.kind==="peg")close(d.u2,20*d.h);
      if(d.kind==="limit"||d.kind==="strike"){
        close(d.A*d.U,d.A*d.other+d.m*d.hit);
        close(d.hit-d.other,d.U/2);
        close(d.u2,d.hit**2);
      }
    }
  }

});
