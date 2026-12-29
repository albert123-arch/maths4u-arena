import assert from "node:assert/strict";
import test from "node:test";
import {m1KineticPotentialDeck as deck} from "../src/lib/public-m1-kinetic-and-potential-energy-deck";
import {kineticTrial,m1KineticPotentialLabs,type M1KineticPotentialModel} from "../src/lib/public-m1-kinetic-and-potential-energy-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 5.2 · recover non-negative speed and measure heights from a fixed reference",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_energy_kinetic_potential_energy",21,[
    64,[5,50],32,18,180,-32,[-72,72],"Velocity changes and kinetic energy is unchanged",45,"9/2",
    6,[6,3],-9,6,"The reported loss is impossible",-80,[-120,120],-120,-200,"9/2",156,[32,-88],54,9,6,
    [48,108],-20,-50,[8,20],9
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(10,"4.5")&&ok(20,"4.5")&&ok(23,"108/2"));
  assert(!ok(1,"16")&&!ok(2,"-5","50")&&!ok(3,"32000")&&!ok(4,"6")&&!ok(5,"180000"));
  assert(!ok(6,"16")&&!ok(7,"72","-72")&&!ok(9,"225")&&!ok(10,"9")&&!ok(11,"-6")&&!ok(12,"3","6"));
  assert(!ok(13,"9")&&!ok(14,"8")&&!ok(16,"80")&&!ok(17,"120","-120")&&!ok(18,"120")&&!ok(19,"200"));
  assert(!ok(20,"45")&&!ok(21,"140")&&!ok(22,"32","152")&&!ok(23,"120")&&!ok(24,"9.8")&&!ok(25,"-6"));
  assert(!ok(26,"16","76")&&!ok(27,"180")&&!ok(28,"-50000")&&!ok(29,"5","80")&&!ok(30,"-9"));
});

test("9709 M1 5.2 · recover kinetic energy from signed velocity and shift the datum",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(m1KineticPotentialLabs) as M1KineticPotentialModel[]){
    for(let n=0;n<=12;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=kineticTrial(key,values),other=kineticTrial(key,[n,i,1-j,2]);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1KineticPotentialLabs[key].result(values),d.report);
      assert(d.v>=0&&d.K>=0);
      near(d.m*d.velocity*d.velocity,2*d.K);
      near(d.dK,d.m*(d.v-d.initial)*(d.v+d.initial)/2);
      near(d.dU,10*d.m*(d.z-d.z0));
      if(d.origin){
        near(d.dU,-other.dU);
        near(d.dU,kineticTrial(key,[0,i,j,2]).dU);
      }else if(d.system){
        near(d.E+10*d.m*d.datum,d.K+10*d.m*d.z);
        near(other.E-d.E,10*d.m*(d.datum-other.datum));
      }else{
        near(d.velocity,-other.velocity);near(d.K,other.K);
        if(d.reverse)near(d.input,d.K);
      }
    }
  }
});
