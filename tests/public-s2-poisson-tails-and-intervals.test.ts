import assert from "node:assert/strict";
import test from "node:test";
import {s2CountIntervalsDeck as deck} from "../src/lib/public-s2-poisson-tails-and-intervals-deck";
import {intervalTrial,s2CountIntervalsLabs,type S2CountIntervalsModel} from "../src/lib/public-s2-poisson-tails-and-intervals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 1.2 · Tails and intervals for Poisson counts",()=>{
  checkAdvancedHour(deck,"s2","poisson-tails-and-intervals",21,[
    1,2,5,"0.2381","~X\\le2~",1,"0.8647","~X\\le2~","0.5665","0.1804",
    3,"2,4",1,"0.7218","0.7977",4,"~X\\le1~ or ~X\\ge7~","0.4587","0.2023",4,
    0,"~1-e^{-2}~","0.2087","0.1613","1/3","1/2","0.2239",3,"0.5940","5/14"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(25,"2/6")&&ok(26,"0.5")&&ok(29,"0.5940"));
  assert(!ok(2,"3")&&!ok(9,"0.7619")&&!ok(12,"4","2")&&!ok(24,"0.1465")&&!ok(29,"0.594"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 1.2 · test strict boundaries, complementary bands and conditional weights",()=>{
  for(const key of Object.keys(s2CountIntervalsLabs) as S2CountIntervalsModel[]){
    const lab=s2CountIntervalsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=intervalTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let n=0;n<=16;n++){
        const v=intervalTrial(key,[n,i,j,2]);
        let weight=Math.exp(-v.mean),result=0,base=0;
        for(let k=0;k<=80;k++){
          const inBase=key!=="s2CountIntervalsGiven"||k>=j+1;
          const yes=key==="s2CountIntervalsLower"?(j?k<n:k<=n):
            key==="s2CountIntervalsUpper"?(j?k>n:k>=n):
            key==="s2CountIntervalsBand"?Math.abs(k-n)<=1+j:
            key==="s2CountIntervalsOutside"?Math.abs(k-n)>1+j:
            inBase&&k===n;
          if(k<v.weights.length)assert.equal(v.selected.includes(k),yes);
          if(inBase)base+=weight;
          if(yes)result+=weight;
          weight*=v.mean/(k+1);
        }
        close(v.base,base);close(v.p,result/base);
      }
    }
  }

});
