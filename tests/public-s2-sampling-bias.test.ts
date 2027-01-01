import assert from "node:assert/strict";
import test from "node:test";
import {s2SurveyBiasDeck as deck} from "../src/lib/public-s2-sampling-bias-deck";
import {surveyTrial,s2SurveyBiasLabs,type S2SurveyBiasModel} from "../src/lib/public-s2-sampling-bias-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 4.2 · Sampling bias and reliability",()=>{
  checkAdvancedHour(deck,"s2","sampling-bias",21,[
    "Evening-only visitors cannot be sampled",13,-3,2,"Randomly select from the full current school roll",
    "1/3",15,18,"Dissatisfied customers might be more likely to respond",
    "Follow up those selected using another contact method",18,"1/8",3,"35/2","One row for each visit",
    12,15,21,15,"Shuffle all 24 labels uniformly and take the first four",0,"-1/4","1/4",
    "The omitted group may have different opinions",3,3,"Calibrate the machine","1/4","2/25","3/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(14,"17.5")&&ok(22,"-0.25")&&ok(30,"1.5"));
  assert(!ok(3,"3")&&!ok(12,"1/12")&&!ok(28,"0.75"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 4.2 · verify selection effects, cycles and repeated survey spread",()=>{
  for(const key of Object.keys(s2SurveyBiasLabs) as S2SurveyBiasModel[]){
    const lab=s2SurveyBiasLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=surveyTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      let total=0;
      for(let h=0;h<=16;h++){
        const t=surveyTrial(key,[h,i,j,2]);
        if(t.kind==="precision"){
          close(t.series[h],t.p);
          close(t.other[h]**2,t.p*(1-t.p)/(h+1));
          if(h)assert(t.other[h]<t.other[h-1]);
          continue;
        }
        assert(t.picks.every(k=>!t.excluded.includes(k)));
        close(t.estimate,t.picks.reduce((s,k)=>s+Number(t.labels[k-1]),0)/t.picks.length);
        if(t.kind==="coverage"){
          close(t.target,j?8:13);close(t.listMean,i?t.target:10);
          assert.equal(t.excluded.length,i?0:6);
        }else if(t.kind==="response"){
          assert.equal(t.excluded.length,16-h);close(t.target,18);
          if(h===16||i&&h%2===0)close(t.estimate,18);
        }else if(t.kind==="tickets"){
          close(t.target,15);
          close(t.listMean,((i?10:20)*(j?3:2)+(i?20:10))/(j?4:3));
          assert.equal(t.eligible.length,j?24:18);
        }else{
          assert.equal(t.picks.length,j?8:4);
          if(h<6)total+=t.estimate;
          if(!i)close(t.estimate,j?(h%3===2?21:12):(h%6===5?30:12));
        }
      }
      if(d.kind==="pattern")close(total/6,15);
    }
  }

});
