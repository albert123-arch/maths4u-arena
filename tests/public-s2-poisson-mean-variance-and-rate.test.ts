import assert from "node:assert/strict";
import test from "node:test";
import {s2RateInferenceDeck as deck} from "../src/lib/public-s2-poisson-mean-variance-and-rate-deck";
import {meanTrial,s2RateInferenceLabs,type S2RateInferenceModel} from "../src/lib/public-s2-poisson-mean-variance-and-rate-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 1.3 · Mean, variance and an unknown rate",()=>{
  checkAdvancedHour(deck,"s2","poisson-mean-variance-and-rate",21,[
    "1/2,1/2",2,"9/4",9,"The difference alone does not rule out a Poisson model",
    "3/2",3,"6,6",2,2,6,3,15,"5.477",2,2,3,"1.386",6,"1/8",1,
    "0.3679",2,"~2<\\lambda<2.25~",2,0,"The probability of zero arrivals","25/4",5,12
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"2.25")&&ok(6,"1.5")&&ok(20,"0.125")&&ok(28,"6.25"));
  assert(!ok(2,"4")&&!ok(12,"-3")&&!ok(18,"-1.386")&&!ok(23,"1")&&!ok(26,"2"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 1.3 · check spread, adjacent ratios, inverse logarithms and multiple rates",()=>{
  for(const key of Object.keys(s2RateInferenceLabs) as S2RateInferenceModel[]){
    const lab=s2RateInferenceLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=meanTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let h=0;h<=16;h++){
        const p=meanTrial(key,[h,i,j,2]),x=p.mean;
        const mass=(k:number)=>Math.exp(-x)*x**k/[1,1,2,6,24,120][k],k=i?3:1;
        const value=key==="s2RateInferenceMoments"?(i?Math.sqrt(x):x):
          key==="s2RateInferenceNext"?mass(k+1)/mass(k):
          key==="s2RateInferenceApart"?mass(k+2)/mass(k):
          key==="s2RateInferenceEmpty"?(i?1-mass(0):mass(0)):mass(1+i);
        close(p.current,value);close(p.series[h],value);
      }
      if(key==="s2RateInferenceRoots"){
        assert.equal(d.candidates[d.series.indexOf(Math.max(...d.series))],1+i);
        assert(d.series[0]<d.target&&Math.max(...d.series)>d.target&&d.series[16]<d.target);
      }
    }
  }

});
