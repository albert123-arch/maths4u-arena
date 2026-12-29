import assert from "node:assert/strict";
import test from "node:test";
import {fsIndependentTDeck as deck} from "../src/lib/public-fs-independent-t-tests-deck";
import {independentTrial,fsIndependentTLabs,type FSIndependentTModel} from "../src/lib/public-fs-independent-t-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 2.5 · Independent two-sample t-tests",()=>{
  checkAdvancedHour(deck,"fs","stats_inference_pooled",21,[
    "Disjoint random groups each try one method","Δ > 0",-3,"H₀: Δ = 2, H₁: Δ > 2",
    "The common variance assumption fails","3/2","1.225","The coefficient −1 is squared and the covariance is zero",
    6,5,14,-2,"Do not reject at 5%","2.121","Reject only with the original SE",1,
    "Only the improvement above zero","3.761","B − A < −2, with reference −2",-2,"0.08225","0.04818",
    "Evidence of a difference at 5% but insufficient evidence at 1%","0.91775",
    "The size and uncertainty of the time saving relative to operating needs","-2.4",
    "The ranking creates no genuine observational pairs","5/2",2,"Evidence that A lasts more than one hour longer on average"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"1.5")&&ok(21,"329/4000")&&ok(26,"-12/5")&&ok(28,"2.5"));
  assert(!ok(3,"3")&&!ok(6,"1/2")&&!ok(7,"1.224")&&!ok(9,"4")&&!ok(10,"4.5"));
  assert(!ok(11,"15")&&!ok(12,"2")&&!ok(14,"3")&&!ok(16,"3")&&!ok(18,"1.761"));
  assert(!ok(20,"2")&&!ok(21,"0.91775")&&!ok(22,"0.02409")&&!ok(24,"0.08225"));
  assert(!ok(26,"2.4")&&!ok(28,"5")&&!ok(29,"3"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 2.5 · check contrast reversal, allocation, nonzero margins and Student areas",()=>{
  for(const key of Object.keys(fsIndependentTLabs) as FSIndependentTModel[]){
    const lab=fsIndependentTLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=independentTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsContrastOrder"){
        near(m[0].x,20);near(m[1].x,16+i);
        near(area({...c[0],lo:0,hi:40},200),1,1e-8);
        assert(report.includes("= "+((j?4-i:i-4))+"."));
        assert(report.endsWith(j?"left.":"right."));
        continue;
      }
      if(key==="fsAllocateSamples"){
        const n=i+2,v=j?16:4;
        near(m[0].y**2,v/n+v/(12-n));
        near(c[0].value(n),c[0].value(12-n));
        assert(m[0].y>=c[0].value(6)-1e-10);
        continue;
      }
      const t=m.at(-1)!.x;
      const F=(q:number)=>.5+Math.sign(q)*area({...c[0],lo:0,hi:Math.abs(q)},128);
      if(key==="fsGapDecision"){
        near(t,(i-4)*.75);const p=j?2*F(-Math.abs(t)):F(t);
        near(Number(report.split("p-value = ")[1].slice(0,7)),p,.0000051);
        assert.equal(report.endsWith("Reject H₀."),p<=.05);
        near(s.reduce((a,v)=>a+F(v.hi)-F(v.lo),0),p-s.length*F(-4));
      }else{
        const both=key==="fsPooledTails";
        near(t,both?(i-4)/Math.sqrt(1+j):j===3?(i-4)/2:i/2-[2,0,1][j]);
        near(1-F(s.at(-1)!.lo),both?.025:.05);
        assert.equal(report.endsWith("Reject H₀."),both?2*F(-Math.abs(t))<=.05:F(-t)<=.05);
      }
    }
  }
});
