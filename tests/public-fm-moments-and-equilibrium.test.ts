import assert from "node:assert/strict";
import test from "node:test";
import {fmMomentsDeck as deck} from "../src/lib/public-fm-moments-and-equilibrium-deck";
import {momentsTrial,fmMomentsLabs,type FMMomentsModel} from "../src/lib/public-fm-moments-and-equilibrium-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 2.1 · Moments and equilibrium conditions",()=>{
  checkAdvancedHour(deck,"fm","fm_equilibrium_moments",21,[
    "The perpendicular distance to the line of action",-35,"27/2",0,"9/2",48,-31,30,"14/5",6,
    "Zero resultant but a nonzero moment",-35,30,"3/2","3,-24",4,150,"The hinge A",8,"26,38",
    "Zero resultant force and zero moment about one point","0,-6","5/2","-5,12",3,"The assumed two-contact equilibrium is impossible","10,25","-27/2",16,"0,0"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"13.5")&&ok(9,"2.8")&&ok(20,"26","38")&&ok(30,"0","0"));
  assert(!ok(2,"35")&&!ok(4,"600")&&!ok(15,"-24","3")&&!ok(20,"38","26"));
  assert(!ok(22,"0","6")&&!ok(27,"25","10")&&!ok(28,"13.5"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 2.1 · vary the pivot and verify signed forces and moments",()=>{
  for(const key of Object.keys(fmMomentsLabs) as FMMomentsModel[]){
    const lab=fmMomentsLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=momentsTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const sumX=d.terms.reduce((s,t)=>s+t.fx,0);
      const sumY=d.terms.reduce((s,t)=>s+t.fy,0);
      close(sumX,d.fx);close(sumY,d.fy);
      for(const t of d.terms){
        close((t.foot[0]-d.pivot)*t.fx+t.foot[1]*t.fy,0);
        close(Math.hypot(t.foot[0]-d.pivot,t.foot[1])*t.magnitude,Math.abs(t.moment));
        close(t.moment,(t.x-d.pivot)*t.fy-t.y*t.fx);
      }
      for(const pivot of [0,3,8]){
        const sum=d.terms.reduce((s,t)=>s+(t.x-pivot)*t.fy-t.y*t.fx,0);
        close(sum,d.M+(d.pivot-pivot)*sumY);
      }
      if(key==="fmMomentsTest")assert.equal(d.ok,!j&&step===(i?4:10));
      if(key==="fmMomentsPivot")assert.equal(d.ok,!i&&!j);
      if(key==="fmMomentsCouple"&&!i)close(d.M,-8*(1+step/4));
    }
  }

});
