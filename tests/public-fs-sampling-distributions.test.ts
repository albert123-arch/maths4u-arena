import assert from "node:assert/strict";
import test from "node:test";
import {fsSamplingDeck as deck} from "../src/lib/public-fs-sampling-distributions-deck";
import {samplingTrial,fsSamplingLabs,type FSSamplingModel} from "../src/lib/public-fs-sampling-distributions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {sampleSummary} from "../src/lib/public-fs-inference";
import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 2.1 · Sampling distributions and unbiased estimators",()=>{
  checkAdvancedHour(deck,"fs","stats_inference_sampling",21,[
    "The process mean μ",5,20,5,[7,5],9,18,"9/2",16,"Its expected value equals the population variance",
    5,"3/8","1/4","3/128","It becomes one quarter as large","3/2",4,57,6,[32,1],
    "Normal with mean 50 and variance 9",1,"0.1587","0.0228","The sample mean is approximately normal","0.9332","6/√10",20,16,1
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"7","5")&&ok(8,"4.5")&&ok(12,"6/16")&&ok(14,"6/256")&&ok(16,"1.5")&&ok(20,"32","1"));
  assert(!ok(2,"25")&&!ok(3,"4")&&!ok(4,"4")&&!ok(5,"7","7")&&!ok(6,"18")&&!ok(7,"9")&&!ok(8,"9")&&!ok(9,"32"));
  assert(!ok(11,"16")&&!ok(12,"1/2")&&!ok(13,"2")&&!ok(14,"3/16")&&!ok(16,"3/8")&&!ok(17,"2")&&!ok(18,"56")&&!ok(19,"5")&&!ok(20,"2","1"));
  assert(!ok(22,"0.25")&&!ok(23,"0.8413")&&!ok(24,"0.0227")&&!ok(26,"0.0668")&&!ok(28,"320")&&!ok(29,"15")&&!ok(30,"4"));
  assert.throws(()=>sampleSummary([5]),RangeError);
  const translated=sampleSummary([1e9,1e9+2,1e9+4]);
  assert.equal(translated.mean,1e9+2);
  assert.equal(translated.s2,4);
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 2.1 · unbiasedness, exact probability masses and independently integrated normal tails",()=>{
  for(const key of Object.keys(fsSamplingLabs) as FSSamplingModel[]){
    const lab=fsSamplingLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=samplingTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsMoveReading"){
        const mean=m.reduce((sum,p)=>sum+p.y,0)/5;
        const v=(m.reduce((sum,p)=>sum+p.y**2,0)-5*mean**2)/4;
        near(mean,c[0].value(3));near(v,Number(report.split("Sample variance = ")[1].slice(0,-1)));
      }else if(key==="fsBiasPairs"){
        const d=i+2,pop=d*d/4;
        near(m.reduce((sum,p)=>sum+p.y,0)/4,pop/(1+j));
        near(c[0].value(2),pop);
        assert.equal(report.includes("Biased low"),!!j);
      }else if(key==="fsMeanLaw"){
        const p=j?.25:.5,n=2+i;
        near(m.reduce((sum,p)=>sum+p.y,0),1);
        near(m.reduce((sum,p)=>sum+p.x*p.y,0),p);
        near(m.reduce((sum,d)=>sum+d.y*(d.x-p)**2,0),p*(1-p)/n);
      }else if(key==="fsSeCurve"){
        near(m[0].y**2*m[0].x,j?144:36);
        near(m[0].y,c[0].value((i+1)**2));
      }else{
        const all=area({...c[0],lo:20,hi:80},512);
        near(all,1);
        const tail=area({...s[0],hi:80},256);
        near(tail,Number(report.split("Upper probability = ")[1].slice(0,-1)),.0000051);
        near(m[0].x,50+1.5*(i-4));
      }
    }
  }
});
