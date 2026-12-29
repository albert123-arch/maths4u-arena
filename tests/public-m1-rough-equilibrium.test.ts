import assert from "node:assert/strict";
import test from "node:test";
import {m1RoughEquilibriumDeck as deck} from "../src/lib/public-m1-rough-equilibrium-deck";
import {roughTrial,m1RoughEquilibriumLabs,type M1RoughEquilibriumModel} from "../src/lib/public-m1-rough-equilibrium-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 1.4 · static demand, changing normal, impending slip and total contact",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_forces_rough_equilibrium",21,[
    -15,21,0,"Limiting, with friction to the right",3,[48,24],36,"119/4",5,20,10,-15,48,9,"Up the slope","2/5",
    "~\\mu\\ge\\frac3{16}~",60,"3/8","3/8",50,"27.7",33,"Its magnitude","7/24",[75,40],"7/24",-13,"7/20",53
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"29.75")&&ok(16,"0.4")&&ok(19,"18/48")&&ok(25,"14/48")&&ok(29,".35"));
  assert(!ok(1,"-20")&&!ok(2,"70")&&!ok(3,"33.6")&&!ok(5,"13")&&!ok(6,"60","30")&&!ok(7,"24"));
  assert(!ok(8,"38.5")&&!ok(9,"32")&&!ok(10,"-20")&&!ok(11,"20")&&!ok(12,"15")&&!ok(13,"96")&&!ok(14,"36"));
  assert(!ok(16,"5/2")&&!ok(18,"12.15")&&!ok(19,".25")&&!ok(20,"24/84")&&!ok(21,"70")&&!ok(22,"62.3"));
  assert(!ok(23,"9")&&!ok(25,"7/25")&&!ok(26,"40","75")&&!ok(27,"7/25")&&!ok(28,"13")&&!ok(29,"28/72")&&!ok(30,"73"));
});

test("9709 M1 1.4 · signed balance, exact coefficient bounds and contact projection on every setting",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
  for(const key of Object.keys(m1RoughEquilibriumLabs) as M1RoughEquilibriumModel[]){
    const lab=m1RoughEquilibriumLabs[key];
    for(let n=0;n<=lab.fields[0][2];n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=roughTrial(key,seed);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),t.report);
      assert(t.R>0);
      if(t.grip){
        near((t.P+t.required)*4-3*t.R,0);
        near((t.P+t.required)*3+4*t.R,5*t.W);
      }else if(!t.total){
        near(t.along+t.required,0);near(t.R+t.vertical,t.W);
        near(Math.hypot(t.along,t.vertical),t.P);
      }
      if(t.test){
        near(t.test.limit,t.R*t.mu!);
        assert.equal(t.test.possible,Math.abs(t.required)/t.R<=t.mu!);
        assert.equal(t.test.limiting,Math.abs(t.required)/t.R===t.mu!);
      }
      if(t.measure)assert(t.caption.endsWith((j?"= ":"≥ ")+(5*(n+1)/(i?80:50))));
      near(t.C*Math.cos(t.angle*Math.PI/180),t.R);
      near(t.C*Math.sin(t.angle*Math.PI/180),Math.abs(t.required));
    }
  }
});
