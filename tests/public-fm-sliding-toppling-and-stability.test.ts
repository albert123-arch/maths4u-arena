import assert from "node:assert/strict";
import test from "node:test";
import {fmStabilityDeck as deck} from "../src/lib/public-fm-sliding-toppling-and-stability-deck";
import {supportTrial,fmStabilityLabs,type FMStabilityModel} from "../src/lib/public-fm-sliding-toppling-and-stability-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 2.8 · Sliding, toppling and stability",()=>{
  checkAdvancedHour(deck,"fm","fm_equilibrium_toppling",21,[
    "The left edge is passed",2,2,120,40,"Sliding","80,50","2/5","1/2",2,
    "3/2","1/2","Only the friction bound",2,"16/5",72,"23/6","300/7","8/3","600/7",
    4,"9/4",100,7,"3/2","0.45","17/5","17/10","2/5",90
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"80","50")&&ok(8,"0.4")&&ok(17,"46/12")&&ok(27,"3.4"));
  assert(!ok(4,"0")&&!ok(7,"50","80")&&!ok(8,"3.6")&&!ok(18,"600/7"));
  assert(!ok(21,"2")&&!ok(24,"6")&&!ok(30,"180"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 2.8 · compare slip and edge thresholds using independent moments about both ends",()=>{
  for(const key of Object.keys(fmStabilityLabs) as FMStabilityModel[]){
    const lab=fmStabilityLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=supportTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      assert(d.normal>0);
      const width=2*d.b,C=Math.cos(d.angle),S=Math.sin(d.angle);
      close(d.normal+d.Y,d.W*C);close(d.friction+d.X,d.W*S);
      for(const pivot of [0,width]){
        close((d.x-pivot)*d.normal-d.h*d.X-pivot*d.Y-(d.G-pivot)*d.W*C+d.H*d.W*S,0);
      }
      assert.equal(d.base==="Failed",d.x< -1e-8||d.x>width+1e-8);
      assert.equal(d.grip==="Failed",Math.abs(d.friction)>d.mu*d.normal+1e-8);
      if(key==="fmStabilitySlope"){
        close(d.friction/d.normal,step/16);close(d.x,d.b-step*d.H/16);
        close(d.b,d.H*d.tipLoad);close(d.slide,d.mu);
      }else if(key==="fmStabilityAngle"){
        const v=i?-.6:.6;
        close(.8*d.slide,d.mu*(120-d.slide*v));
        close(4*(v+.8)*d.tipLoad,240);
        if(i&&j)assert.equal(d.first,"Simultaneous");
      }else{
        close(d.W*d.mu,d.slide);
        close(d.tipLoad*d.h,d.W*(d.X<0?d.G:width-d.G));
        if(key==="fmStabilityDesign")assert.equal(d.grip,"At limit");
      }
    }
  }

});
