import assert from "node:assert/strict";
import test from "node:test";
import {s2ProportionIntervalsDeck as deck} from "../src/lib/public-s2-confidence-intervals-for-a-proportion-deck";
import {proportionTrial,s2ProportionIntervalsLabs,type S2ProportionIntervalsModel} from "../src/lib/public-s2-confidence-intervals-for-a-proportion-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 4.8 · Confidence intervals for a proportion",()=>{
  checkAdvancedHour(deck,"s2","confidence-intervals-for-a-proportion",21,[
    "1/10","2/5","1/20","1/25","There is only one observed loss","0.098","0.7608,0.8392","0.5644","77.39","9.8",
    "Divide the product by 200 inside the square root","The estimated variance of the sample proportion","1/4","39/40",
    "The normal interval is unreliable here","The proportion of all adults in the town who use the library","0.41 to 0.59",
    6,"Visitors may cycle more than other residents","0.26,0.38","1/4",385,1068,664,577,385,800,"7/20","0.451","1/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"0.05")&&ok(7,"0.7608","0.8392")&&ok(28,"0.35"));
  assert(!ok(7,"0.8392","0.7608")&&!ok(22,"384")&&!ok(30,"50"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 4.8 · check poll bounds, outcome reversal and integer planning targets",()=>{
  for(const key of Object.keys(s2ProportionIntervalsLabs) as S2ProportionIntervalsModel[]){
    const lab=s2ProportionIntervalsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=proportionTrial(key,settings);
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
        const t=proportionTrial(key,[h,i,j,2]);
        near(integrate(-t.z,t.z),t.level);
        let hits=0;
        for(const {centre,left,right} of t.intervals){
          assert(left>=t.from&&right<=t.to&&right>left);
          close((left+right)/2,centre);
          if(t.target!==undefined&&t.target>=left&&t.target<=right)hits++;
        }
        if(t.target!==undefined)assert.equal(hits,t.hits);
        for(const {centre,left,right} of t.intervals){
          close(centre*t.size,Math.round(centre*t.size));
          close(((right-left)/(2*t.z))**2,centre*(1-centre)/t.size);
        }
        if(t.kind==="coverage"){
          assert.equal(t.intervals.length,17);
          assert(t.hits>=15&&t.hits<=17);
        }else if(t.kind==="count"){
          const alt=proportionTrial(key,[h,i,1-j,2]);
          close(alt.p+t.p,1);close(alt.se,t.se);
        }else if(t.kind==="precision"){
          const margin=(n:number)=>t.z*Math.sqrt(t.p*(1-t.p)/n);
          assert(margin(t.minimum)<=t.goal&&margin(t.minimum-1)>t.goal);
          assert.equal(t.series[h],t.minimum);
          assert.equal(Math.max(...t.series),t.series[8]);
        }else if(t.kind==="mistake"){
          assert(t.wrong!==t.margin);
          close(t.wrong,i?t.z*t.se*t.se:t.margin*Math.sqrt(t.size));
        }
      }
    }
  }

});
