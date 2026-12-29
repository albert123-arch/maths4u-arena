import assert from "node:assert/strict";
import test from "node:test";
import {m1EnergyStagesDeck as deck} from "../src/lib/public-m1-energy-in-stages-deck";
import {stageTrial,m1EnergyStagesLabs,type M1EnergyStagesModel} from "../src/lib/public-m1-energy-in-stages-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 5.4 · transfer boundary energies and separate the moving mass after landing",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_energy_energy_in_stages",21,[
    80,4,"Speed is continuous but acceleration can change",10,"15/2",[80,60],[3,7],2,15,10,
    4,[40,100],"It stays at rest with 18 N friction uphill",9,40,[60,40],5,3,
    "Equal tensions do opposite work over equal distances",24,16,[8,16],4,4,"9/4","3/2",8,10,8,[4,8]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"7.5")&&ok(25,"2.25")&&ok(26,"1.5")&&ok(30,"8/2","16/2"));
  assert(!ok(1,"40")&&!ok(2,"16")&&!ok(4,"5")&&!ok(5,"4.5")&&!ok(6,"60","80"));
  assert(!ok(7,"7","3")&&!ok(8,"3")&&!ok(9,"25")&&!ok(10,"100")&&!ok(11,"8"));
  assert(!ok(12,"20","100")&&!ok(14,"18")&&!ok(15,"80")&&!ok(16,"40","60")&&!ok(17,"25"));
  assert(!ok(18,"5")&&!ok(20,"40")&&!ok(21,"20")&&!ok(22,"16","8")&&!ok(23,"2")&&!ok(24,"2"));
  assert(!ok(25,"1.35")&&!ok(26,"3")&&!ok(27,"16")&&!ok(28,"5")&&!ok(29,"10")&&!ok(30,"4","12"));
});

test("9709 M1 5.4 · reconstruct each stage and check the energy carried through impact",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(m1EnergyStagesLabs) as M1EnergyStagesModel[]){
    for(let n=0;n<=12;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=stageTrial(key,values);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1EnergyStagesLabs[key].result(values),d.report);
      near(d.K+d.loss+d.discarded,d.start+d.release);
      near(d.K,d.mass*d.speed**2/2);
      if(d.patch||d.chute){
        if(d.after)near(d.K,d.entry-d.R*d.second);
        assert(d.second<=d.stopping);
        if(d.speed===0)near(d.second,d.stopping);
      }
      if(d.turn){
        near(d.K,n<=6?d.start-(30+d.R)*d.before:(30-d.R)*d.second);
        if(n===6)near(d.speed,0);
        if(n===12)near(d.K,d.start-2*d.R*d.top);
      }
      if(d.pair)near(d.speed**2,d.u**2+20*d.before*(d.B-d.A)/(d.A+d.B));
      if(d.land){
        const v2=2*(10*d.B-d.R)*d.before/(d.A+d.B);
        near(d.speed**2,v2-2*d.R*d.second/d.A);
        near(d.discarded,d.after?d.B*v2/2:0);
        if(n===6)near(d.K,d.A*v2/2);
        if(n===12)near(d.speed,0);
      }
    }
  }
});
