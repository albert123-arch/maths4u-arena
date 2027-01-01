import assert from "node:assert/strict";
import test from "node:test";
import {s2MeanIntervalsDeck as deck} from "../src/lib/public-s2-confidence-intervals-for-a-mean-deck";
import {meanIntervalTrial,s2MeanIntervalsLabs,type S2MeanIntervalsModel} from "../src/lib/public-s2-confidence-intervals-for-a-mean-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 4.7 · Confidence intervals for a mean",()=>{
  checkAdvancedHour(deck,"s2","confidence-intervals-for-a-mean",21,[
    "1/20","39/40","2.576","1.645",93,2,"46.08,53.92","3.864","68.71",17,
    16,1,"26.04,29.96","21.176","Neither the normal approximation nor a stable SD estimate is assured",
    "In repeated sampling the method covers the true mean about 95 percent of the time",5,"92.5","50.2 to 56.8",
    "The interval becomes wider about the same centre",3,62,139,107,"1.96",10,450,"99/100","13.04","1.568"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"0.05")&&ok(7,"46.08","53.92")&&ok(18,"185/2"));
  assert(!ok(7,"53.92","46.08")&&!ok(22,"61")&&!ok(21,"6"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 4.7 · integrate critical areas and verify interval coverage and width",()=>{
  for(const key of Object.keys(s2MeanIntervalsLabs) as S2MeanIntervalsModel[]){
    const lab=s2MeanIntervalsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=meanIntervalTrial(key,settings);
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
        const t=meanIntervalTrial(key,[h,i,j,2]);
        near(integrate(-t.z,t.z),t.level);
        let hits=0;
        for(const {centre,left,right} of t.intervals){
          assert(left>=t.from&&right<=t.to&&right>left);
          close((left+right)/2,centre);
          if(t.target!==undefined&&t.target>=left&&t.target<=right)hits++;
        }
        if(t.target!==undefined)assert.equal(hits,t.hits);
        for(const {left,right} of t.intervals)close((right-left)/2,t.z*t.sigma/Math.sqrt(t.size));
        close(t.corrected/(t.size-1),t.sigma**2);
        if(t.kind==="coverage")assert.equal(t.intervals.length,17);
        if(t.kind==="width"){
          const width=(n:number)=>2*t.z*t.sigma/Math.sqrt(n);
          assert(width(t.minimum)<=4&&width(t.minimum-1)>4);
        }
      }
    }
  }

});
