import assert from "node:assert/strict";
import test from "node:test";
import {s2PoissonProcessDeck as deck} from "../src/lib/public-s2-modelling-poisson-events-deck";
import {processTrial,s2PoissonProcessLabs,type S2PoissonProcessModel} from "../src/lib/public-s2-modelling-poisson-events-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 1.4 · Modelling events over time and space",()=>{
  checkAdvancedHour(deck,"s2","modelling-poisson-events",21,[
    "Single independent arrivals occur at a steady rate",0,2,"0.3679","Check for pairing and collect more evidence",
    "1/4","0.0498","0.2240",4,2,"Area of the painted region","3/2","0.9889",12,2,
    4,"2,6","9/2","0.3935",2,"0.6065",2,"0.4651","0.1478",8,
    "Use windows with shared observation time",3,"5/2",4,"0.0498"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"0.25")&&ok(18,"4.5")&&ok(28,"2.5"));
  assert(!ok(4,"0.1353")&&!ok(8,"0.224")&&!ok(14,"6")&&!ok(17,"6","2")&&!ok(29,"6"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 1.4 · compare simulated event clusters and disjoint observation regions",()=>{
  for(const key of Object.keys(s2PoissonProcessLabs) as S2PoissonProcessModel[]){
    const lab=s2PoissonProcessLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=processTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let h=0;h<=16;h++){
        const p=processTrial(key,[h,i,j,2]);
        assert(p.p>=0&&p.p<=1);
        if(p.kind==="stream"){
          assert.deepEqual(p.counts,processTrial(key,[h,i,j,2]).counts);
          assert(p.counts.every(k=>Number.isInteger(k)&&k>=0&&(!i||k%2===0)));
          close(p.p,Math.exp(i?-1:-2));
          close(p.variance,p.counts.reduce((s,k)=>s+k*k,0)/12-p.avg**2);
        }else if(p.kind==="overlap"){
          const times=new Set<number>();
          for(let k=0;k<2*p.length;k++){times.add(k);times.add(k+h)}
          close(p.union,times.size/2);close(p.p,Math.exp(-p.rate*p.union));
        }else if(p.kind==="time"){
          close(p.mean,h*p.rate);close(p.p,Math.exp(-p.mean)*(j?p.mean**2/2:1));
        }else if(p.kind==="area")close(1-p.p,Math.exp(-p.rate*h*p.height/4));
        else {
          let zero=1,one=0;
          for(let a=0;a<=h;a++){
            one=one*(1-p.success)+zero*p.success;zero*=1-p.success;
          }
          close(p.one,one);close(p.all,Math.exp(-p.rate*(h+1)));
        }
      }
    }
  }

});
