import assert from "node:assert/strict";
import test from "node:test";
import {m1EquilibriumRangesDeck as deck} from "../src/lib/public-m1-equilibrium-ranges-deck";
import {rangeTrial,m1EquilibriumRangesLabs,type M1EquilibriumRangesModel} from "../src/lib/public-m1-equilibrium-ranges-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 1.5 · minimum coefficients, limiting angles and complete intervals",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_forces_equilibrium_ranges",21,[
    "2/5","2/5","3/8","3/8","No, the normal reaction is zero",45,"26.57","~26^\\circ~|~26.56^\\circ~",6,24,
    [10,50],[0,42],40,-20,"1/5","100/11",100,"Every non-negative push",[0,350],"75/2",
    20,"500/11","200/3","Friction demand exceeds the limit",[0,50],40,"There are no possible values","8/15",[15,55],"480/11"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"0.4")&&ok(3,".375")&&ok(16,"200/22")&&ok(22,"1000/22")&&ok(30,"960/22"));
  assert(!ok(1,"5/2")&&!ok(2,".32")&&!ok(3,"30/64")&&!ok(4,"90/96")&&!ok(6,"90")&&!ok(7,"26.56"));
  assert(!ok(9,"3/8")&&!ok(10,"72")&&!ok(11,"50","10")&&!ok(12,"-6","42")&&!ok(13,"-40")&&!ok(14,"20"));
  assert(!ok(15,".4")&&!ok(16,"9.091")&&!ok(17,"50")&&!ok(19,"0","50")&&!ok(20,"30")&&!ok(21,"10"));
  assert(!ok(22,"45.455")&&!ok(23,"66.667")&&!ok(25,"0","200/3")&&!ok(26,"50")&&!ok(28,"8/17"));
  assert(!ok(29,"-15","55")&&!ok(30,"100"));
});

test("9709 M1 1.5 · test both endpoints, nearby values and loss of contact",()=>{
  for(const key of Object.keys(m1EquilibriumRangesLabs) as M1EquilibriumRangesModel[]){
    const lab=m1EquilibriumRangesLabs[key];
    for(let n=0;n<=lab.fields[0][2];n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=rangeTrial(key,seed);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),t.report);
      const allowed=(p:number)=>{
        if(p<0)return false;
        if(t.least)return p*50>=(i?30:20);
        if(t.angle)return Math.tan(p*Math.PI/180)<=t.mu+1e-10;
        const R=.8*t.W+(t.across?0.6:t.raised?-0.6:0)*p;
        return R>=-1e-9&&Math.abs(.6*t.W-(t.parallel?1:.8)*p)<=t.mu*R+1e-9;
      };
      assert.equal(allowed(t.value),t.test.possible);
      assert.equal(t.test.possible,t.value>=t.lo-1e-9&&(t.hi===null||t.value<=t.hi+1e-9));
      assert(allowed(t.lo)&&!allowed(t.lo-.001));
      if(t.hi===null)assert(allowed(1e6));
      else assert(allowed(t.hi)&&!allowed(t.hi+.001));
      if(t.raised&&!i)assert(t.formula.includes("\\frac{"+(j?1000:500)+"}{11}"));
      if(t.across&&i)assert.equal(t.hi,null);
    }
  }
});
