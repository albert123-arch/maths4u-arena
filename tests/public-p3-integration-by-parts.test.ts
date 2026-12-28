import assert from "node:assert/strict";
import test from "node:test";
import {p3PartsDeck as deck} from "../src/lib/public-p3-integration-by-parts-deck";
import {partsTrial,p3PartsLabs,type P3PartsModel} from "../src/lib/public-p3-integration-by-parts-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 5.5 · parts, signs, area and choosing a method",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_int_parts",21,[
    "x","1/3,-1/9",[-1,-1],1,[2,2],"1/2,1/4","1/4","1/9","-1/2","1/4",
    2,[-2,-2],5,[2,-10],"1/2,-1/2,1/4",1,-1,"1/2,-1/4","-1/16",-2,
    "1/2",[1,-1],"1/2,-1/2","1/4,-1/2","1/8,-1/4","Substitute the exponent",
    "x sin(2x)|x² exp(−x)",[2,-3],"1/9","1/3,-1/9"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"2/6","-3/27")&&ok(6,".5",".25")&&ok(15,".5","-.5",".25")&&ok(25,".125","-.25"));
  assert(!ok(2,"1/3","1/9")&&!ok(3,"-1","1")&&!ok(4,"0")&&!ok(5,"2","0"));
  assert(!ok(6,"1/2","-1/4")&&!ok(7,"1/2")&&!ok(8,"1/3")&&!ok(9,".5")&&!ok(10,"1/2"));
  assert(!ok(11,"-2")&&!ok(12,"-2","2")&&!ok(13,"7")&&!ok(14,"-2","-10")&&!ok(15,".5",".5",".25"));
  assert(!ok(16,"0")&&!ok(17,"-5")&&!ok(18,".5",".25")&&!ok(19,"-1/4")&&!ok(20,"2"));
  assert(!ok(21,"-.5")&&!ok(22,"-1","1")&&!ok(23,".5",".5")&&!ok(24,".5","-.5")&&!ok(25,".25","-.125"));
  assert(!ok(28,"-2","3")&&!ok(29,"1/3")&&!ok(30,"1/3","1/9"));
});

test("9709 P3 5.5 · quadrature confirms both terms and invariance under shifting v",()=>{
  for(const key of Object.keys(p3PartsLabs) as P3PartsModel[]){
    for(let n=0;n<=8;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=partsTrial(key,seed),plain=partsTrial(key,[n,i,0,1]);
      assert.equal(p3PartsLabs[key].result(seed),t.report);
      for(const tex of [t.left,t.right,t.primitive])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(Math.abs(t.integral-plain.integral)<1e-11);
      assert(Math.abs(t.remainder-plain.remainder-j*(t.u(t.b)-t.u(t.a)))<1e-11);
      const h=(t.b-t.a)/8192;
      let sum=0,other=0;
      for(let k=0;k<8192;k++){
        const x=t.a+(k+.5)*h;
        sum+=h*t.u(x)*t.dv(x);
        other+=h*t.du(x)*t.v(x);
      }
      assert(Math.abs(sum-t.integral)<1e-6&&Math.abs(other-t.remainder)<1e-6);
    }
  }
});
