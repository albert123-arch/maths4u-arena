import assert from "node:assert/strict";
import test from "node:test";
import {s1NormalModelsDeck as deck} from "../src/lib/public-s1-normal-models-deck";
import {s1NormalModelsLabs,modelTrial,fourPlaces,type S1NormalModelsModel} from "../src/lib/public-s1-normal-models-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {tableEntry} from "../src/lib/public-s1-normal-tables-tools";

test("9709 S1 8.4 · conditioned areas, disjoint paths and independent trials",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_norm_normal_models",21,[
    "0.3174","0.4209","~Z>1~","0.0739",1,.5,"0.3065",0,"~0.3413/0.4772~","0.6509",
    .09522,.29522,"0.3225",.13931,"0.2919|0.5",.4,"0.0252","0.2670","0.2922","0.3693",.1587,
    "~B(4,0.1587)~","0.3780","0.3147","0.2441",.5344,
    "Five independent readings at one fixed rate|Eight independent fair tests with a hit chance of 0.5 each",
    .1336,.77304,"0.1070"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"1/2")&&ok(11,"4761/50000")&&ok(16,"2/5")&&ok(30,"0.1070"));
  assert(!ok(1,".1587")&&!ok(2,"0.0668")&&!ok(12,"0.32935")&&!ok(18,"0.267")&&!ok(30,"0.107"));
  assert.equal(fourPlaces(.5*.1587),"0.0794");
});

test("The denominator is fixed for every conditional sweep and every overlap is clipped to it",()=>{
  for(const name of ["s1KeepTail","s1KeepBand"] as S1NormalModelsModel[]){
    const [,[,min,max]]=s1NormalModelsLabs[name].fields;
    for(let index=min;index<=max;index++){
      let last=name==="s1KeepBand"?0:1;
      for(let step=-20;step<=20;step++){
        const d=modelTrial(name,[step,index,1,2]);
        assert(d.kind==="condition");
        assert(d.total>0&&d.probability>=0&&d.probability<=1);
        const cumulative=(v:number)=>v===Infinity?1:tableEntry(v);
        const mass=d.spans.reduce((sum,[a,b])=>sum+cumulative(b)-cumulative(a),0);
        assert(Math.abs(mass-d.total*d.probability)<1e-12);
        assert(d.band?last<=d.probability:last>=d.probability);
        last=d.probability;
        const whole=modelTrial(name,[step,index,0,1]);
        assert(whole.kind==="condition");
        assert.deepEqual(whole.spans,[[d.lo,d.hi]]);
        assert.equal(whole.probability,d.probability);
      }
    }
  }
});

test("Route and independent mosaics partition a unit area and binomial bars agree with trial enumeration",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-10);
  for(const name of ["s1PathWeight","s1TwoReadings","s1TrialCounts"] as S1NormalModelsModel[]){
    const [[,l,r],[,min,max],[,,last]]=s1NormalModelsLabs[name].fields;
    for(let t=l;t<=r;t++)for(let i=min;i<=max;i++)for(let k=0;k<=last;k++){
      const d=modelTrial(name,[t,i,k,2]);
      if(d.kind==="regions"){
        near(d.pieces.reduce((a,b)=>a+b),1);
        if(d.route){
          near(d.probability,d.b+(d.a-d.b)*t/20);
          assert(d.probability>=Math.min(d.a,d.b)-1e-12&&d.probability<=Math.max(d.a,d.b)+1e-12);
        }else near(d.probability,[d.a*d.b,d.a+d.b-2*d.a*d.b,1-(1-d.a)*(1-d.b),(1-d.a)*(1-d.b)][k]);
      }else{
        assert(d.kind==="counts");
        const expected=Array(i+1).fill(0);
        for(let mask=0;mask<2**i;mask++){
          let hits=0,v=1;
          for(let bit=0;bit<i;bit++){
            const hit=(mask>>bit)&1;
            hits+=hit;
            v*=hit?d.p:1-d.p;
          }
          expected[hits]+=v;
        }
        d.bars.forEach((v,n)=>near(v,expected[n]));
        near(d.probability,[...expected.slice(0,3),1-expected[0],1-expected[0]-expected[1]][k]);
        near(d.bars.reduce((a,b,n)=>a+n*b,0),i*d.p);
      }
    }
  }
});
