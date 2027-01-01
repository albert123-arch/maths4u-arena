import assert from "node:assert/strict";
import test from "node:test";
import {s2CountEventsDeck as deck} from "../src/lib/public-s2-poisson-probabilities-and-count-events-deck";
import {countsTrial,s2CountEventsLabs,type S2CountEventsModel} from "../src/lib/public-s2-poisson-probabilities-and-count-events-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 1.1 · Poisson probabilities and count events",()=>{
  checkAdvancedHour(deck,"s2","poisson-probabilities-and-count-events",21,[
    0,"2,5","4 faults","3/7",0,0,"3/2",3,"0.1353",12,
    1,"4/3","~e^{-4}\\frac{4^2}{2!}~","0.1462","0.3679",3,1,"13/14","7/10","5,6",
    3,"0.1708","9/8","5/2,5",4,"0.2138","Keep unrounded terms until the final value",4,8,"6/7"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"6/14")&&ok(7,"1.5")&&ok(24,"2.5","5"));
  assert(!ok(2,"5","2")&&!ok(9,"0.135")&&!ok(14,"0.1463")&&!ok(18,"14/13")&&!ok(20,"6","5"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 1.1 · match counts to windows, event bars and adjacent terms",()=>{
  for(const key of Object.keys(s2CountEventsLabs) as S2CountEventsModel[]){
    const lab=s2CountEventsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=countsTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let n=0;n<=16;n++){
        const p=countsTrial(key,[n,i,j,2]);
        let factorial=1;
        for(let k=1;k<=p.k;k++)factorial*=k;
        close(p.prob,Math.exp(-p.mean)*p.mean**p.k/factorial);
        close(p.next,p.prob*p.ratio);
        close(p.bars[p.k],p.prob);
        if(p.kind==="window")close(p.mean,p.rate*n);
        if(p.kind==="match")assert.equal(p.prob.toFixed(4)===p.wanted.toFixed(4),n===p.target);
        if(p.kind==="count")assert(p.report.endsWith("Indicator = "+Number(n===p.target)+"."));
      }
    }
  }

});
