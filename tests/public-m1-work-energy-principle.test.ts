import assert from "node:assert/strict";
import test from "node:test";
import {m1WorkEnergyDeck as deck} from "../src/lib/public-m1-work-energy-principle-deck";
import {energyTrial,m1WorkEnergyLabs,type M1WorkEnergyModel} from "../src/lib/public-m1-work-energy-principle-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 5.3 · compare reachable endpoints and signed work contributions",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_energy_energy_principle",21,[
    [40,76],10,-168,"W − G − L",3,10,"Their speeds at the lower level are equal","13/4",75,4,
    5,1,8,"9.798","41/10",[60,250],6,"3/10",8,15,112,8,650,"64/5",35,8,"504/5",2,"150,3/8",24
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"3.25")&&ok(15,"4.1")&&ok(18,"0.3")&&ok(24,"12.8")&&ok(29,"150","0.375"));
  assert(!ok(1,"76","40")&&!ok(2,"8")&&!ok(3,"168")&&!ok(5,"4")&&!ok(6,"100"));
  assert(!ok(8,"2.5")&&!ok(9,"50")&&!ok(10,"8")&&!ok(11,"10")&&!ok(12,"5")&&!ok(13,"4"));
  assert(!ok(14,"9.8")&&!ok(15,"5")&&!ok(16,"36","274")&&!ok(17,"24")&&!ok(18,"0.24"));
  assert(!ok(19,"10")&&!ok(20,"75")&&!ok(21,"152")&&!ok(22,"10")&&!ok(23,"400")&&!ok(24,"16"));
  assert(!ok(25,"17.5")&&!ok(26,"0")&&!ok(27,"100800")&&!ok(28,"0.8")&&!ok(29,"150","0.3")&&!ok(30,"20"));
});

test("9709 M1 5.3 · verify motion on each straight path and equal speeds at equal drops",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(m1WorkEnergyLabs) as M1WorkEnergyModel[]){
    for(let n=0;n<=12;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=energyTrial(key,values);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1WorkEnergyLabs[key].result(values),d.report);
      near(d.K+d.potential+d.loss,d.start+d.work);
      near(d.m*d.speed**2/2,d.K);
      if(d.curve){
        near(d.speed**2,d.u*d.u-20*d.height);
        const other=energyTrial(key,[n,i,1-j,2]);
        if(n===0||n===12)near(d.speed,other.speed);
        else assert(j?d.speed<other.speed:d.speed>other.speed);
      }else{
        const a=(d.pull-d.drag)/d.m-10*d.grade;
        near(d.speed**2,d.u**2+2*a*d.distance);
        if(!d.reached){
          assert(d.distance<d.desired&&d.F<0);
          near(d.speed,0);near(d.distance,-(d.u**2)/(2*a));
        }else near(d.distance,d.desired);
      }
    }
  }
});
