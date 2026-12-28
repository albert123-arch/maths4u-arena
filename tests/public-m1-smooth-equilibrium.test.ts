import assert from "node:assert/strict";
import test from "node:test";
import {m1SmoothEquilibriumDeck as deck} from "../src/lib/public-m1-smooth-equilibrium-deck";
import {smoothTrial,m1SmoothEquilibriumLabs,type M1SmoothEquilibriumModel} from "../src/lib/public-m1-smooth-equilibrium-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 1.3 · parallel, horizontal and oblique tension, support and suspended strings",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_forces_smooth_equilibrium",21,[
    20,12,69,"36.87",120,15,35,[72,96],"13/2",45,30,96,[75,125],36,"26.6",
    "23.09",[45,21],50,"The assumed contact equilibrium is impossible","3/5",30,46,[60,80],48,"3/5",-4,
    "It increases without bound",[25,60],30,60
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"144/2","96")&&ok(9,"6.5")&&ok(20,"0.6")&&ok(25,"9/15"));
  assert(!ok(1,"60")&&!ok(2,"24")&&!ok(3,"41")&&!ok(4,"53.13")&&!ok(5,"30"));
  assert(!ok(6,"30")&&!ok(7,"70")&&!ok(8,"96","72")&&!ok(9,"65")&&!ok(10,"90"));
  assert(!ok(11,"15")&&!ok(12,"24")&&!ok(13,"60","80")&&!ok(14,"-36")&&!ok(15,"26.56"));
  assert(!ok(16,"23.1")&&!ok(17,"45","48")&&!ok(18,"40")&&!ok(20,".8"));
  assert(!ok(21,"15")&&!ok(22,"92")&&!ok(23,"80","60")&&!ok(24,"24")&&!ok(25,"1.2"));
  assert(!ok(26,"4")&&!ok(28,"60","25")&&!ok(29,"72")&&!ok(30,"48"));
});

test("9709 M1 1.3 · reconstruct all force balances on fixed horizontal and vertical axes",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
  const rad=Math.PI/180;
  for(const key of Object.keys(m1SmoothEquilibriumLabs) as M1SmoothEquilibriumModel[]){
    const lab=m1SmoothEquilibriumLabs[key];
    for(let n=0;n<=8;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=smoothTrial(key,seed);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),t.report);
      const forces=[
        [t.normal,t.a+90],[t.W,-90],[t.load,t.knot?t.b:t.a+t.b],[t.left,t.knot?180-t.a:180]
      ];
      near(forces.reduce((s,[f,a])=>s+f*Math.cos(a*rad),0),0);
      near(forces.reduce((s,[f,a])=>s+f*Math.sin(a*rad),0),0);
      assert(t.R>=0&&t.load>=0&&t.left>=0);
      if(!t.possible){assert(t.normal<0);assert.equal(t.R,0);assert.match(t.report,/Contact is lost/)}
      if(t.tilted){
        assert.equal(t.threshold,t.a+t.b===90);
        assert.equal(t.possible,t.a+t.b<=90);
      }
      if(t.knot&&j)near(t.left,t.load);
      if(t.slope||t.side&&j)near(Math.hypot(t.R,t.load),t.W);
      if(t.side&&!j)near(t.R,Math.hypot(t.W,t.load));
    }
  }
});
