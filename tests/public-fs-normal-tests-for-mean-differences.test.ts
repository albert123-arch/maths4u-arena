import assert from "node:assert/strict";
import test from "node:test";
import {fsNormalDifferenceDeck as deck} from "../src/lib/public-fs-normal-tests-for-mean-differences-deck";
import {normalDifferenceTrial,fsNormalDifferenceLabs,type FSNormalDifferenceModel} from "../src/lib/public-fs-normal-tests-for-mean-differences-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 2.7 · Normal tests for differences in means",()=>{
  checkAdvancedHour(deck,"fs","stats_inference_normal",21,[
    "The difference of the two sample means",[-2,2],"5/4","An exact standard normal reference",
    "Minus twice the covariance of the sample means","1.7","1.265",60,80,1,1,"-5/2","-0.96,2.96",
    "Only a difference of zero","-9/5","Use each variance estimate with its own sample size",1,"1/2",
    "Evidence of a positive population gap","The smaller mean and its uncertainty may be poorly approximated",
    "0.03593","5% and 10% only","1.786","0.05 < p ≤ 0.10","0.98214","0.00932",
    "The size and uncertainty of the saving relative to cost",1,"9/5",
    "Evidence that the population mean delay gap exceeds one minute"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"1.25")&&ok(6,"17/10")&&ok(12,"-2.5")&&ok(15,"-1.8")&&ok(18,"0.5")&&ok(29,"1.8"));
  assert(!ok(2,"2","-2")&&!ok(3,"0.75")&&!ok(6,"0.2")&&!ok(7,"1.6")&&!ok(8,"80")&&!ok(9,"60"));
  assert(!ok(10,"0")&&!ok(11,"2")&&!ok(12,"-0.5")&&!ok(13,"2.96","-0.96")&&!ok(15,"1.8"));
  assert(!ok(17,"0.5")&&!ok(18,"0.25")&&!ok(21,"0.96407")&&!ok(23,"0.01786")&&!ok(25,"0.01786"));
  assert(!ok(26,"0.00466")&&!ok(28,"0.5")&&!ok(29,"2.8"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 2.7 · integrate normal tails and one standard error bands, compare group allocations and test levels",()=>{
  for(const key of Object.keys(fsNormalDifferenceLabs) as FSNormalDifferenceModel[]){
    const lab=fsNormalDifferenceLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=normalDifferenceTrial(key,[i,j,2]),{chart:g,report}=trial;
      const {X,Y,trace,fill}=graphScale(g),{curves:c,shades:s=[],marks:m=[]}=g;
      assert.equal(lab.result([i,j,2]),report);
      katex.renderToString(trial.formula,{strict:"error",throwOnError:true});
      for(const q of [...c,...s]){
        assert(q.lo<=q.hi&&X(q.lo)>=71.999&&X(q.hi)<=396.001);
        for(let k=0;k<=16;k++){
          const x=q.lo+(q.hi-q.lo)*k/16;
          const y=Y(q.value(x));
          assert(y>=62.999&&y<=274.001,key+" "+i+" "+j+" @"+x+" "+y);
        }
        assert.doesNotMatch(trace(q),/NaN|Infinity/);
      }
      for(const b of s)assert.doesNotMatch(fill(b),/NaN|Infinity/);
      for(const p of m)assert(X(p.x)>=71.999&&X(p.x)<=396.001&&Y(p.y)>=62.999&&Y(p.y)<=274.001);
      if(key==="fsGapSampling"){
        near(m[0].x,i-4);near(m[0].y,1/Math.sqrt(2*Math.PI*(j?1.25:2)));
        near(area(s[0],100),.6826894921);
      }else if(key==="fsKnownAllocation"){
        const n=20+10*i,b=j?6:10;
        near(m[0].x,n);near(m[0].y**2,36/n+b*b/(160-n));
        assert(m[0].y**2+1e-10>=(6+b)**2/160);
        near(c[0].value(j?80:60),(6+b)/Math.sqrt(160));
      }else{
        const z=m.at(-1)!.x;
        const integral=s.reduce((a,q)=>a+area({...q,lo:q.lo===g.x[0]?-10:q.lo,hi:q.hi===g.x.at(-1)?10:q.hi},384),0);
        if(key==="fsNormalLevels"){
          near(Number(report.split(" = ")[1].slice(0,7)),integral,.0000051);
          const actual=[1,5,10].filter(k=>k/100>=integral).map(k=>k+"%").join(", ");
          assert(report.endsWith("Reject at "+(actual||"none of 1%, 5%, 10%")+"."));
          near(z,[-2.6,-2.1,-1.8,-1,0,1,1.8,2.1,2.6][i]);
        }else{
          near(integral,.05,.0000002);
          const exact=key==="fsNormalTarget";
          near(z,exact?(i-4)*.75-j:(i-4)*(j?1:.5));
          assert.equal(report.endsWith("Reject H₀."),exact?Math.abs(z)>=1.959964:z>=1.644854);
          if(!exact)near(Number(report.split("p = ")[1].slice(0,7)),area({...c[0],lo:z,hi:10},384),.0000051);
        }
      }
    }
  }
});
