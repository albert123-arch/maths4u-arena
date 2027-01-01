import assert from "node:assert/strict";
import test from "node:test";
import {s2RareEventsDeck as deck} from "../src/lib/public-s2-binomial-to-poisson-deck";
import {rareTrial,s2RareEventsLabs,type S2RareEventsModel} from "../src/lib/public-s2-binomial-to-poisson-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";
import {binomialMasses} from "../src/lib/public-s2-binomial";


test("9709 S2 1.5 · Approximating binomial counts by Poisson",()=>{
  checkAdvancedHour(deck,"s2","binomial-to-poisson",21,[
    "160 trials at 0.02","9/4",124,"An alert forces its partner to alert","2.925,3",
    "0.2613","0.1653","0.1257","4/3","~3(0.97)^{99}~","0.4422","0.2240","0.5413","0.2518",6,
    "0.4060","0.2169","0.1614","2,5","0.2231","0.1326","0.0027","2/25","1/80",
    "Exact binomial only","Poisson is larger","1/80","12/5","0.7127","0.5249"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"2.25")&&ok(23,"0.08")&&ok(24,"0.0125")&&ok(28,"2.4"));
  assert(!ok(3,"125")&&!ok(5,"3","2.925")&&!ok(12,"0.224")&&!ok(15,"5")&&!ok(16,"0.406"));
  assert(!ok(19,"5","2")&&!ok(21,"0.1353")&&!ok(30,"0.2019"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 1.5 · screen rare events and compare exact and approximate probabilities",()=>{
  for(const key of Object.keys(s2RareEventsLabs) as S2RareEventsModel[]){
    const lab=s2RareEventsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=rareTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let h=0;h<=16;h++){
        const t=rareTrial(key,[h,i,j,2]);
        close(t.mean,t.size*t.p);
        assert.equal(t.eligible,t.size>50&&t.mean<5);
        const prob=Array<number>(t.size+1).fill(0);prob[0]=1;
        for(let a=1;a<=t.size;a++)for(let k=a;k>=0;k--){
          prob[k]=prob[k]*(1-t.p)+(k?prob[k-1]*t.p:0);
        }
        let exact=0,approx=0,mass=Math.exp(-t.mean);
        for(let k=0;k<=t.size;k++){
          const include=t.kind==="tail"?k>=h+j:t.kind==="point"?(j?k<=h:k===h):
            t.kind==="flip"?t.size-k>=t.size-1-j:t.kind==="limit"?k===3*j:k===h;
          if(include){exact+=prob[k];approx+=mass}
          if(k<=16){
            close(t.compare[k],prob[k]);close(t.bars[k],mass);assert.equal(t.selected.includes(k),include);
          }
          mass*=t.mean/(k+1);
        }
        close(t.exact,exact);close(t.approx,approx);
        if(t.kind==="tail"&&h+j===0){assert.equal(t.exact,1);assert.equal(t.approx,1)}
        if(t.kind==="screen")close(t.series[h],t.mean);
        if(t.kind==="flip"||t.kind==="limit")close(t.series[h],exact);
        if(t.other)close(t.other[h],approx);
      }
    }
  }
  assert.deepEqual(binomialMasses(3,0),[1,0,0,0]);
  assert.deepEqual(binomialMasses(3,1),[0,0,0,1]);
  const weights=binomialMasses(1500,.8);
  close(weights.reduce((a,b)=>a+b,0),1);
  close(weights.reduce((a,p,k)=>a+p*k,0),1200);
  assert.throws(()=>binomialMasses(5,1.1),RangeError);
});
