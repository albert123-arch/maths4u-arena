import assert from "node:assert/strict";
import test from "node:test";
import {s2NormalMeansDeck as deck} from "../src/lib/public-s2-normal-sample-means-deck";
import {normalMeanTrial,s2NormalMeansLabs,type S2NormalMeansModel} from "../src/lib/public-s2-normal-sample-means-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 4.4 · Sample means from normal populations",()=>{
  checkAdvancedHour(deck,"s2","normal-sample-means",21,[
    "It is exactly normal","20,4",1,6,"It stays the same",-4,"0.8413","0.0228","0.6915","0.0668",
    "-3/2,3/2","0.6827","0.0455","0.8186","0.1336","22.563","18.684","101.282","35.880",10,
    "19/20",11,16,35,80,"0.8664",17,9,"0.1587",75
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"20","4")&&ok(11,"-1.5","1.5")&&ok(19,"35.880"));
  assert(!ok(2,"20","2")&&!ok(22,"10")&&!ok(27,"16"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 4.4 · verify sample mean areas by integration and test design boundaries",()=>{
  for(const key of Object.keys(s2NormalMeansLabs) as S2NormalMeansModel[]){
    const lab=s2NormalMeansLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=normalMeanTrial(key,settings);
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
        const t=normalMeanTrial(key,[h,i,j,2]);
        close(t.sd**2,t.sigma**2/t.size);
        if(t.exp){
          const e=t.exp;
          close(e.counts.reduce((a,b)=>a+b),600);close(e.compare.reduce((a,b)=>a+b),1);
          assert(Math.abs(e.empiricalMean-e.mu)<.2*e.se);
          assert(Math.abs(e.empiricalSD/e.se-1)<.16);
          const cuts=[-10,...e.edges.map(x=>Math.min(10,Math.max(-10,x/e.se))),10];
          e.compare.forEach((v,k)=>near(v,integrate(cuts[k],cuts[k+1])));
        }else{
          const a=t.low===undefined?-10:(t.low-t.mean)/t.sd;
          const b=t.high===undefined?10:(t.high-t.mean)/t.sd;
          const area=integrate(a,b);
          near(t.probability,t.outside?1-area:area);
          if(t.kind==="inverse")near(t.probability,t.level);
          if(t.kind==="design"){
            const central=(n:number)=>2*integrate(0,2*Math.sqrt(n)/t.sigma);
            assert(central(t.minSize)>=t.goal&&central(t.minSize-1)<t.goal);
          }
        }
      }
    }
  }

});
