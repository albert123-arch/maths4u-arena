import assert from "node:assert/strict";
import test from "node:test";
import {fmLoadBalanceDeck as deck} from "../src/lib/public-fm-equilibrium-and-changes-of-load-deck";
import {loadTrial,fmLoadBalanceLabs,type FMLoadBalanceModel} from "../src/lib/public-fm-equilibrium-and-changes-of-load-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 4.2 · Equilibrium and changes of load",()=>{
  checkAdvancedHour(deck,"fm","fm_hooke_loads",21,[
    "Its weight down and tension up","1/4","20,3/2","8/5",2,"17/10","2/5",40,"3/2,60","4/5",
    "L is less than l","4/5","3/5,1",2,2,12,40,"4,22","1/4",15,
    "The elastic force",-10,"10/3","3/5,1/4",2,"12/5",0,40,"16,12","5/2,9/4"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"20","1.5")&&ok(4,"1.6")&&ok(22,"-10")&&ok(30,"2.5","2.25"));
  assert(!ok(2,"2.25")&&!ok(12,"0.4")&&!ok(18,"4","10")&&!ok(22,"10")&&!ok(23,"5")&&!ok(30,"2.25","2.5"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 4.2 · distinguish the initial force and the equilibrium on each support",()=>{
  for(const key of Object.keys(fmLoadBalanceLabs) as FMLoadBalanceModel[]){
    const lab=fmLoadBalanceLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=loadTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      close(d.L,d.l+(d.stand?-1:1)*step/20);assert(d.L>0);
      close(d.k*d.l,d.modulus);close(d.net,d.m*d.acc);close(d.E,d.k*Math.abs(d.L-d.l));
      close(d.h+d.E*d.cs-d.R*d.sn,-d.net*d.cs);
      close(d.weight-d.R*d.cs-d.E*d.sn,d.net*d.sn);
      close(d.eq*d.k+d.h*d.cs,d.weight*d.sn);
      assert(d.R>=0&&d.eq>=0&&d.eq<=.8);
      close(20*d.eq,Math.round(20*d.eq));
      if(d.release||d.change)close(d.k*d.previous,d.old*10);
    }
  }

});
