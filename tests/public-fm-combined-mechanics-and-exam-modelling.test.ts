import assert from "node:assert/strict";
import test from "node:test";
import {fmReleaseStagesDeck as deck} from "../src/lib/public-fm-combined-mechanics-and-exam-modelling-deck";
import {transferTrial,fmReleaseStagesLabs,type FMReleaseStagesModel} from "../src/lib/public-fm-combined-mechanics-and-exam-modelling-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 1.8 · Combined mechanics and exam modelling",()=>{
  checkAdvancedHour(deck,"fm","fm_projectiles_combined",21,[
    "At the edge where the guide ends",10,"6,-8","3,19/4",300,1,100,32,"8,-6",20,
    "The radial equation with zero tension",40,"192/5",4,"-234/25","The total horizontal momentum",12,16,"2/3",181,
    8,"10,-10","5/4","1,2",30,"5/8","15,5/4","8,6",15,"8,24"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"3","4.75")&&ok(13,"38.4")&&ok(15,"-9.36")&&ok(26,"0.625"));
  assert(!ok(3,"6","8")&&!ok(9,"8","6")&&!ok(10,"12")&&!ok(15,"9.36")&&!ok(24,"2","1")&&!ok(30,"8","16"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 1.8 · hand over velocity and position only at admissible events",()=>{
  for(const key of Object.keys(fmReleaseStagesLabs) as FMReleaseStagesModel[]){
    const lab=fmReleaseStagesLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=transferTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      close(d.vx**2+d.vy**2,d.speed**2);
      if(d.rim||d.loose)close(d.x0*d.vx+d.y0*d.vy,0);
      if(d.kind==="impact")close(d.A*12,d.A*(d.vx-d.e*12)+d.vx);
      if(d.kind==="ramp"||d.bounce)close(d.speed**2,20*d.drop);
      for(let n=0;n<=128;n++){
        const p=d.at(n/8);
        close(p.x,d.x0+p.t*d.vx);
        if(d.loose)assert(Math.hypot(p.x,p.y)<=d.r+1e-8);
        else assert(p.y>=d.base-1e-8);
        if(!p.after)close(p.vy**2+20*p.y,d.vy**2+20*d.y0);
        else close(p.vy**2+20*p.y,d.next**2);
      }
      if(d.loose){
        close(d.speed**2,10*d.y0);close(Math.hypot(d.end.x,d.end.y),d.r);
      }else close(d.end.y,d.base);
      if(d.bounce)close(d.next,10*d.first*d.e);
    }
  }

});
