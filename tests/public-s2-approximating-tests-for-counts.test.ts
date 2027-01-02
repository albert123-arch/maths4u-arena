import assert from "node:assert/strict";
import test from "node:test";
import {s2ApproximateCountsDeck as deck} from "../src/lib/public-s2-approximating-tests-for-counts-deck";
import {approxTrial,s2ApproximateCountsLabs,type S2ApproximateCountsModel} from "../src/lib/public-s2-approximating-tests-for-counts-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 5.5 · Normal approximations in tests for counts",()=>{
  checkAdvancedHour(deck,"s2","approximating-tests-for-counts",21,[
    25,90,"Use the exact binomial tail","2/5",10,"119/2","81/2","83/2","19/10","The area gets smaller",
    "~r<16~","-31/16","0.0263","0.0591","Using a continuous normal area","1/200",61,"0.0357","A test for a decrease only",64,
    117,"Insufficient evidence of an increase","0.0502","0.0371","Neither method","11/40",118,8,"187/2","0.0214"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"59.5")&&ok(12,"-1.9375")&&ok(26,"0.275"));
  assert(!ok(6,"60.5")&&!ok(20,"63")&&!ok(27,"117"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 5.5 · compare model spread, half-unit edges and exact probabilities",()=>{
  for(const key of Object.keys(s2ApproximateCountsLabs) as S2ApproximateCountsModel[]){
    const lab=s2ApproximateCountsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=approxTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const integrate=(a:number,b:number)=>{
    const step=(b-a)/1200;
    let total=0;
    for(let k=0;k<=1200;k++){
      const z=a+k*step;
      total+=(k===0||k===1200?1:k%2?4:2)*Math.exp(-z*z/2);
    }
    return total*step/(3*Math.sqrt(2*Math.PI));
  };
      const near=(a:number,b:number)=>assert(Math.abs(a-b)<3e-7,a+" differs from "+b);
      for(let h=0;h<=16;h++){
        const t=approxTrial(key,[h,i,j,2]);
        const two=t.tail==="two";
        near(integrate(t.cut,10),t.alpha/(two?2:1));
        const p=two?2*integrate(Math.abs(t.score),10):
          t.tail==="upper"?integrate(t.score,10):integrate(-10,t.score);
        near(t.p,p);
        assert.equal(t.reject,p<=t.alpha);
        close(t.bars.reduce((a,b,k)=>a+k*b,0),t.mean);
        close(t.bars.reduce((a,b,k)=>a+(k-t.mean)**2*b,0),t.variance);
        const edge=t.obs===t.mean&&two?t.obs:t.obs+(t.lower?.5:-.5);
        close(edge,t.boundary);
        close(t.score*Math.sqrt(t.variance)+t.mean,t.corrected?edge:t.obs);
        const exact=t.bars.reduce((a,b,k)=>a+((two?Math.abs(k-t.mean)>=Math.abs(t.obs-t.mean):t.lower?k<=t.obs:k>=t.obs)?b:0),0);
        close(t.exact,exact);
        assert.equal(t.agree,(exact<=t.alpha)===(p<=t.alpha));
      }
    }
  }
  const borderline=approxTrial("s2ApproximateCountsCompare",[7,0,0,2]);
  assert(!borderline.agree&&borderline.reject&&borderline.exact>.05);
});
