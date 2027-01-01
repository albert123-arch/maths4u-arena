import assert from "node:assert/strict";
import test from "node:test";
import {fmFlightDeck as deck} from "../src/lib/public-fm-circular-motion-and-subsequent-flight-deck";
import {flightTrial,fmFlightLabs,type FMFlightModel} from "../src/lib/public-fm-circular-motion-and-subsequent-flight-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 3.9 · Circular motion and subsequent flight",()=>{
  checkAdvancedHour(deck,"fm","fm_circular_stages",21,[
    "Along the tangent in the direction of travel","4,-3","3,4","7,-9/4","12/5","Left and up",30,"24/25","6/5",-12,
    -6,"3,4","7/10","12/13","27/2","Energy up to the rim","55/2",1,5,230,
    "Horizontal to the left",50,2,"-10,0",10,"16/5",12,"8,6","3/5","6/5,26/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"4","-3")&&ok(4,"7","-2.25")&&ok(8,"0.96")&&ok(30,"1.2","5.2"));
  assert(!ok(3,"4","3")&&!ok(10,"12")&&!ok(11,"6")&&!ok(15,"6")&&!ok(24,"10","0")&&!ok(29,"2.4"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 3.9 · transfer tangent data and stop at the first subsequent boundary",()=>{
  for(const key of Object.keys(fmFlightLabs) as FMFlightModel[]){
    const lab=fmFlightLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=flightTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      close(d.x0*d.vx+d.y0*d.vy,0);close(d.vx**2+d.vy**2,d.v2);
      close(d.u2+20*(d.outside?d.r:-d.r),d.v2+20*d.y0);
      for(let n=0;n<=256;n++){
        const p=d.at(n/16);
        close(p.vx,d.vx);close(p.vy,d.vy-10*p.t);
        close(p.vx**2+p.vy**2+20*p.y,d.v2+20*d.y0);
        if(d.loose)assert(p.distance<=d.r+1e-8);
        else assert(p.y>=d.base-1e-8);
        if(key==="fmFlightDome")assert(p.distance>=d.r-1e-8);
        if(key==="fmFlightCap"&&n>0)assert(p.x>d.x0);
      }
      if(d.loose){
        close(d.end.distance,d.r);close(d.duration,4*d.vy/10);assert(d.at(8).distance<d.r);
      }else close(d.end.y,d.base);
      if(key==="fmFlightDome")close(d.v2,10*d.r*d.c);
      if(key==="fmFlightCap")assert(d.v2<10*d.r*d.c);
    }
  }

});
