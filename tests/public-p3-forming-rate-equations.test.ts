import assert from "node:assert/strict";
import test from "node:test";
import {p3RateEquationsDeck as deck} from "../src/lib/public-p3-forming-rate-equations-deck";
import {rateTrial,p3RateEquationsLabs,type P3RateEquationsModel} from "../src/lib/public-p3-forming-rate-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 8.1 · signed constants and rates, power laws, balance and units",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_de_forming",21,[
    3,-7,"11/5","B",6,-1,"1/5",-2,"Per second","A","1/4",[8,16],"9/2","-3/2",2,
    "C",12,"3,3/2",-2,"B",40,[4,-8],"1/5","9,1/5",1,2,"2/3","-3/16","1/2",21
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"2.2")&&ok(14,"-1.5")&&ok(24,"9",".2")&&ok(27,"4/6")&&ok(28,"-.1875"));
  assert(!ok(1,"7")&&!ok(2,"7")&&!ok(3,"3.8")&&!ok(5,"1")&&!ok(6,"1")&&!ok(7,"5")&&!ok(8,"2"));
  assert(!ok(11,"1")&&!ok(12,"16","8")&&!ok(13,"6")&&!ok(14,"1.5")&&!ok(15,"9"));
  assert(!ok(17,"6")&&!ok(18,"1.5","3")&&!ok(19,"2")&&!ok(21,"1.6")&&!ok(22,"4","8"));
  assert(!ok(23,".08")&&!ok(24,".2","9")&&!ok(25,"0")&&!ok(26,"-2")&&!ok(27,"8"));
  assert(!ok(28,"3/16")&&!ok(29,"2")&&!ok(30,"70"));
});

test("9709 P3 8.1 · gradients, signed ratios, matching calibration, inverse powers and equilibria",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
  for(const key of Object.keys(p3RateEquationsLabs) as P3RateEquationsModel[]){
    for(let n=0;n<=8;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=rateTrial(key,seed);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(p3RateEquationsLabs[key].result(seed),t.report);
      for(let p=0;p<=160;p++){
        const x=t.lo+(t.hi-t.lo)*p/160;
        assert(t.f(x)>=t.yMin&&t.f(x)<=t.yMax);
      }
      if(t.flow){
        near(t.f(0),16);near(t.f(n+1)-t.f(n),t.gain-t.loss);
        near(t.rate,t.gain-t.loss);
      }
      if(t.direct){
        near(t.f(2*t.x),2*t.y);
        near(t.rate,(j?-1:1)*(i?2:1)*n);
      }
      if(t.calibrate){
        near(t.f(4),j?8:4);
        near(t.f(8),t.observed*(i?4:2));
      }
      if(t.inverse){
        assert(t.x>=1&&t.y>0);
        near(t.f(2*t.x)*(i?4:2),t.y);
        near(t.rate*t.x**(1+i),j?24:12);
      }
      if(t.balance){
        const eq=t.reference!;
        near(t.f(eq),0);
        assert(t.f(eq-1)>0&&t.f(eq+1)<0);
        near(t.f(0),i?12:8);
        near(t.rate,t.gain-(j?4:2)*n);
      }
    }
  }
});
