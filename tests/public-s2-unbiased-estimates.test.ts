import assert from "node:assert/strict";
import test from "node:test";
import {s2UnbiasedDeck as deck} from "../src/lib/public-s2-unbiased-estimates-deck";
import {estimateTrial,s2UnbiasedLabs,type S2UnbiasedModel} from "../src/lib/public-s2-unbiased-estimates-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 4.6 · Unbiased estimates from sample data",()=>{
  checkAdvancedHour(deck,"s2","unbiased-estimates",21,[
    "24/5","34/5",12,13,"Its expectation equals the population mean",40,10,8,40,"The divisor n minus one would be zero",
    "16,78","4 and 3.5","26/5",190,-5,18,"26,36","33/10",36,28,0,"16/3","16/3",9,"27/4",-1,
    "The expectation is smaller","27/2",5,50
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"4.8")&&ok(11,"16","78")&&ok(18,"3.3"));
  assert(!ok(7,"8")&&!ok(17,"26","12")&&!ok(24,"6.75"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 4.6 · reconcile squared differences with summary cards and all samples",()=>{
  for(const key of Object.keys(s2UnbiasedLabs) as S2UnbiasedModel[]){
    const lab=s2UnbiasedLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=estimateTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const outcomes=new Set<string>();
      for(let h=0;h<=16;h++){
        const t=estimateTrial(key,[h,i,j,2]);
        const pairSquares=(v:number[])=>v.flatMap((x,k)=>v.slice(k+1).map(y=>(x-y)**2)).reduce((a,b)=>a+b)/v.length;
        close(t.dev.reduce((a,b)=>a+b),0);
        close(pairSquares(t.x),t.corrected);close(t.ss-t.total**2/t.size,t.corrected);
        close(t.unbiased,t.corrected/(t.size-1));
        close(t.shown,t.corrected/t.divisor);
        if(t.kind==="coding"){
          close(t.centre,t.offset+t.factor*t.coded.reduce((a,b)=>a+b)/5);
          close(t.unbiased,pairSquares(t.coded)*t.factor**2/4);
        }
        if(t.kind==="repeat"){
          outcomes.add(t.x.join(","));
          close(t.shown,t.variances[h%16]);close(t.expected,t.high**2/4*(j?.75:1));
        }
      }
      if(d.kind==="repeat")assert.equal(outcomes.size,16);
    }
  }

});
