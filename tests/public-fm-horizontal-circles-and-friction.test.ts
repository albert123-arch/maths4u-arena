import assert from "node:assert/strict";
import test from "node:test";
import {fmHorizontalDeck as deck} from "../src/lib/public-fm-horizontal-circles-and-friction-deck";
import {gripTrial,fmHorizontalLabs,type FMHorizontalModel} from "../src/lib/public-fm-horizontal-circles-and-friction-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 3.2 · Horizontal circles and friction",()=>{
  checkAdvancedHour(deck,"fm","fm_circular_horizontal",21,[
    0,9,"9/10",1,"3/2","The outer particle","2,8",3,"9/2","3/4",
    "3 N outwards",-10,8,"6,10","0,7",10,-6,2,2,"1/5,11/5",
    "The wall normal",40,20,"25/6",1,"25/8","1/4",3,"5,9","10,12"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"0.9")&&ok(9,"4.5")&&ok(14,"6","10")&&ok(20,"0.2","2.2"));
  assert(!ok(1,"12")&&!ok(7,"8","2")&&!ok(12,"10")&&!ok(15,"-1","7"));
  assert(!ok(17,"6")&&!ok(23,"76.8")&&!ok(28,"9"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 3.2 · check separate contacts, inward and outward friction, and wall grip",()=>{
  for(const key of Object.keys(fmHorizontalLabs) as FMHorizontalModel[]){
    const lab=fmHorizontalLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=gripTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const {u,m,r,N,F,mu,tension}=d;
      close(u,step);close(d.limit,N*mu);
      if(d.kind==="drum"){
        close(N,m*r*u);close(F,10*m);
        close(d.min*mu*r,10);assert.equal(d.max,null);
      }else{
        close(N,10*m);close(F+tension,m*r*u);
        if(d.kind==="pair"){
          close(d.innerF,d.inner*u);
          close(d.max!,Math.min(3/d.inner,10*mu/r));
        }
        if(d.kind==="weight")close(tension,(i?2:1)*10);
        if(d.kind==="pull"&&i&&step===8)assert.equal(d.direction,"Zero");
      }
      assert.equal(d.status!=="Cannot hold",step>=d.min-1e-8&&(d.max===null||step<=d.max+1e-8));
      if(Math.abs(d.gap)<1e-8)assert.equal(d.status,"Limiting");
    }
  }

});
