import assert from "node:assert/strict";
import test from "node:test";
import {fsCriticalRegionsDeck as deck} from "../src/lib/public-fs-critical-regions-deck";
import {criticalTrial,fsCriticalRegionsLabs,type FSCriticalRegionsModel} from "../src/lib/public-fs-critical-regions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 2.2 · Hypothesis testing and critical regions",()=>{
  checkAdvancedHour(deck,"fs","stats_inference_hypotheses",21,[
    "Population mean life of redesigned lamps","μ > 50","H₀: μ = 50, H₁: μ < 50","μ ≠ 50",
    "Keep the upper tail and report insufficient evidence of an increase",[50,4],1,2,"-3/2","97/2",
    "0.025","0.99","Only the upper test","51.645","76.08,83.92","0.0668","0.0228","0.0455","0.8413",
    "Under the null, the probability of results at least as extreme is 0.032","Reject at 5% only",
    "Insufficient evidence that mean time exceeds 50 seconds","0.01",10,
    "Evidence that the population mean is below 40","323/10","The operational size and cost of a delay that matters",
    "21/10","0.0357","Insufficient evidence that the population mean differs from 60"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"50","4")&&ok(9,"-1.5")&&ok(10,"48.5")&&ok(15,"76.08","83.92")&&ok(28,"2.1"));
  assert(!ok(6,"50","2")&&!ok(7,"1/3")&&!ok(8,"1")&&!ok(9,"1.5")&&!ok(10,"51.5"));
  assert(!ok(11,"0.05")&&!ok(12,"0.98")&&!ok(14,"1.645")&&!ok(15,"83.92","76.08"));
  assert(!ok(16,"0.9332")&&!ok(17,"0.0455")&&!ok(18,"0.0456")&&!ok(19,"0.1587"));
  assert(!ok(23,"1")&&!ok(24,"5")&&!ok(26,"27.7")&&!ok(28,"4.2")&&!ok(29,"0.0179"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 2.2 · prespecified tails, critical areas and observed p-values verified by direct integration",()=>{
  for(const key of Object.keys(fsCriticalRegionsLabs) as FSCriticalRegionsModel[]){
    const lab=fsCriticalRegionsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=criticalTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const z=m.at(-1)!.x,alpha=key==="fsEvidenceThreshold"&&j?.01:.05;
      const both=key==="fsEvidenceThreshold"||key==="fsPValueArea"&&j===1||key==="fsCriticalSplit"&&j===1;
      const left=key==="fsPreselectTail"&&j===1||key==="fsPValueArea"&&j===2;
      const right=(k:number)=>area({...c[0],lo:k,hi:10},384);
      const p=both?2*right(Math.abs(z)):right(left?-z:z);
      assert.equal(report.endsWith("Reject H₀."),p<=alpha,key+" "+i+","+j);
      const A=s.reduce((v,b)=>v+area({...b,lo:b.lo===-4?-10:b.lo,hi:b.hi===4?10:b.hi},384),0);
      near(A,key==="fsPValueArea"?p:alpha,.0000002);
      if(report.includes("p-value = ")){
        near(Number(report.split(" = ")[1].slice(0,7)),p,.0000051);
      }
      assert.equal(s.length,both?2:1);
      if(key==="fsNullShift")near(z,(i-4)/(j?2:4));
    }
  }
});
