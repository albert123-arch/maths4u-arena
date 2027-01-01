import assert from "node:assert/strict";
import test from "node:test";
import {s2IndependentCopiesDeck as deck} from "../src/lib/public-s2-sums-and-differences-deck";
import {copiesTrial,s2IndependentCopiesLabs,type S2IndependentCopiesModel} from "../src/lib/public-s2-sums-and-differences-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 2.2 · Sums, differences and independent copies",()=>{
  checkAdvancedHour(deck,"s2","sums-and-differences",21,[
    36,2,16,0,"~E(3X-2Y)~",5,40,"2,52",9,"The negative multiplier must be squared",
    "12,36",4,45,3,"16,48","11,4","2/3",13,16,"25/9",5,9,7,49,"-3/2","1/5","6,27","9,11",252,5
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(17,"4/6")&&ok(20,"50/18")&&ok(25,"-1.5")&&ok(26,"0.2"));
  assert(!ok(6,"7")&&!ok(7,"47")&&!ok(8,"2","-20")&&!ok(11,"36","12"));
  assert(!ok(13,"15")&&!ok(19,"4")&&!ok(21,"7")&&!ok(29,"42")&&!ok(30,"25"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 2.2 · compare joint weights and independent draws with shared ingredients",()=>{
  for(const key of Object.keys(s2IndependentCopiesLabs) as S2IndependentCopiesModel[]){
    const lab=s2IndependentCopiesLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=copiesTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let h=0;h<=16;h++){
        const t=copiesTrial(key,[h,i,j,2]);
        if(t.kind==="weights"){
          close(t.probs[0]+t.probs[1],.5);close(t.probs[0]+t.probs[2],.5);
          close(t.probs[2]+t.probs[3],.5);
          const mean=t.probs.reduce((s,p,k)=>s+p*t.values[k],0);
          close(t.fixedMean,mean);
          close(t.weightedVar,t.probs.reduce((s,p,k)=>s+p*t.values[k]**2,0)-mean**2);
          if(h===8)close(t.weightedVar,4*(t.a**2+t.b**2));
        }else if(t.kind==="variance"||t.kind==="shared"){
          const sample:number[]=[];
          for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])for(const w of [-1,1]){
            const A=x+2*y,B=(i?w:x)+(j?3:1)*z;
            sample.push(t.kind==="shared"?A+t.b*B:t.a*(3+2*x)+t.b*(4+(j?3:1)*y));
          }
          const mean=sample.reduce((s,v)=>s+v,0)/16;
          close(t.total,sample.reduce((s,v)=>s+v*v,0)/16-mean*mean);
          if(t.kind==="variance")close(mean,t.fixedMean);
        }else{
          const f=t.kind==="average"?1/t.size:1;
          const independent=Array(t.size).fill(t.base*f*f).reduce((s,v)=>s+v,0);
          close(t.series[h]**(j?2:1),independent);
          close(t.other[h]**(j?2:1),t.base*(t.size*f)**2);
        }
      }
    }
  }

});
