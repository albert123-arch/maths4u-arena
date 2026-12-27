import assert from "node:assert/strict";
import test from "node:test";
import {s1BinomialNormalDeck as deck} from "../src/lib/public-s1-binomial-normal-deck";
import {s1BinomialNormalLabs,countTrial,type S1BinomialNormalModel} from "../src/lib/public-s1-binomial-normal-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

test("9709 S1 8.5 · expected counts, binomial moments and half-unit boundaries",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_norm_binomial_approximation",21,[
    "~B(26,0.2)~|~B(30,0.7)~",26,51,[20,16],"~\\sqrt{12}~","The success probability changes",
    .1841,.1357,.8697,.1056,"~X>53~|~X\\ge54~",17.5,.1908,"~X\\le19~|~X\\ge20~",.9332,1,
    [28.5,35.5],[16.5,23.5],6,.6184,.2464,.617,"~19.5<Y<20.5~",.0796,.0484,"0.0010",
    "Both expected counts pass|An exact binomial calculation is still possible",
    "Use the binomial because expected failures equal 5",.1908,.6037
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"20","16")&&ok(17,"57/2","71/2")&&ok(22,"0.6170"));
  assert(!ok(2,"25")&&!ok(3,"50")&&!ok(4,"16","20")&&!ok(7,"0.1357")&&!ok(13,".2660"));
  assert(!ok(17,"35.5","28.5")&&!ok(23,"~Y=20~")&&!ok(26,"0.001")&&!ok(30,".5963"));
});

test("Every expected-count check is strict and reflected models have matching masses",()=>{
  const [,min,max]=s1BinomialNormalLabs.s1CountGate.fields[0];
  for(let n=min;n<=max;n++)for(let i=1;i<=9;i++){
    const d=countTrial("s1CountGate",[n,i,2]),ref=countTrial("s1CountGate",[n,10-i,2]);
    assert.equal(d.suitable,Math.min(n*i,n*(10-i))>50);
    assert.equal(d.suitable,ref.suitable);
    assert.equal(d.mean,ref.other);
    d.bars.forEach((v,k)=>assert(Math.abs(v-ref.bars[n-k])<1e-12));
  }
});

test("Unit-width count bars, exact sums and density integrals agree with the event definitions",()=>{
  const close=(a:number,b:number,tol=1e-10)=>assert(Math.abs(a-b)<tol,a+" versus "+b);
  const cdf=(z:number)=>{
    if(!Number.isFinite(z))return z<0?0:1;
    const h=z/900;
    let v=.5;
    for(let i=0;i<900;i++)v+=h*Math.exp(-.5*((i+.5)*h)**2)/Math.sqrt(2*Math.PI);
    return v;
  };
  for(const name of Object.keys(s1BinomialNormalLabs) as S1BinomialNormalModel[]){
    if(name==="s1CountGate")continue;
    const [[,l,r],[,a,b],[,m,n]]=s1BinomialNormalLabs[name].fields;
    for(let u=l;u<=r;u++)for(let index=a;index<=b;index++)for(let mode=m;mode<=n;mode++){
      const d=countTrial(name,[u,index,mode,2]);
      assert(d.suitable);
      close(d.bars.reduce((s,v)=>s+v,0),1);
      close(d.bars.reduce((s,v,i)=>s+i*v,0),d.mean);
      close(d.bars.reduce((s,v,i)=>s+v*(i-d.mean)**2,0),d.variance);
      let exact=0,term=(1-d.p)**d.n;
      for(let i=0;i<=d.n;i++){
        const include=d.mass?i===d.k:d.band?(i-d.k)*(i-d.second)<=0:
          d.upper?(mode?i>d.k:i>=d.k):(mode?i<d.k:i<=d.k);
        assert.equal(include,d.chosen[i]);
        if(!d.point)assert.equal(include,d.low<i&&i<d.high);
        if(include)exact+=term;
        term*=((d.n-i)/(i+1))*(d.p/(1-d.p));
      }
      close(d.exact,exact);
      if(d.point){assert.equal(d.approx,0);assert(d.exact>0);}
      else{
        if(d.mass||d.band)assert.equal(d.high-d.low,d.chosen.filter(Boolean).length);
        close(d.approx,cdf(d.to)-cdf(d.from),4e-7);
      }
    }
  }
});
