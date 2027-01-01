import assert from "node:assert/strict";
import test from "node:test";
import {s2CentralLimitDeck as deck} from "../src/lib/public-s2-central-limit-theorem-deck";
import {limitTrial,s2CentralLimitLabs,type S2CentralLimitModel} from "../src/lib/public-s2-central-limit-theorem-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 4.5 · The central limit theorem",()=>{
  checkAdvancedHour(deck,"s2","central-limit-theorem",21,[
    "The distribution of the sample mean",600,9600,"12,1","All entries depend on the same draw","3/2","-3/2","3/20","42/5",2,
    "The central limit theorem for a large independent sample","0.1587","0.1056","0.7745","0.0455",
    "432,1296",468,60,"0.0228","0.1056",0,"0.1587",-4,"It is exactly normal","The formula for the standard error may fail",
    "Strong skew can still make the approximation poor",16,2,"0.0228","-1/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"-1.5")&&ok(8,"0.15")&&ok(16,"432","1296"));
  assert(!ok(4,"12","6")&&!ok(16,"432","36")&&!ok(21,"0.1587"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 4.5 · check simulations, standard scores, sum equivalence and support limits",()=>{
  for(const key of Object.keys(s2CentralLimitLabs) as S2CentralLimitModel[]){
    const lab=s2CentralLimitLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=limitTrial(key,settings);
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
        const t=limitTrial(key,[h,i,j,2]);
        if(t.exp){
          const e=t.exp;
          close(e.counts.reduce((s,c)=>s+c),600);
          assert(Math.abs(e.empiricalMean-t.mu)<.2*e.se);
          assert(Math.abs(e.empiricalSD/e.se-1)<.2);
          close(e.se**2,36/t.size);
          const edge=[-10,...e.edges.map(x=>Math.min(10,Math.max(-10,x/e.se))),10];
          e.compare.forEach((v,k)=>near(v,integrate(edge[k],edge[k+1])));
          close(e.binWidth,t.fixed?1.2:.4*e.se);
        }else{
          near(t.area,t.upper?integrate(t.z,10):integrate(-10,t.z));
          if(t.kind==="total"){
            close(t.area,limitTrial(key,[h,i,1-j,2]).area);
            close(t.sd,j?6*Math.sqrt(t.size):6/Math.sqrt(t.size));
          }else if(t.kind==="limit"){
            close(t.z,-Math.sqrt(t.size)/t.sigma);
            close(t.area+limitTrial(key,[h,i,1-j,2]).area,1);
          }else close(t.z,(h-8)*Math.sqrt(t.size)/24);
        }
      }
    }
  }

});
