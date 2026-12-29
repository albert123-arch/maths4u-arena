import assert from "node:assert/strict";
import test from "node:test";
import {fsIntervalProblemsDeck as deck} from "../src/lib/public-fs-further-interval-problems-deck";
import {intervalProblemsTrial,fsIntervalProblemsLabs,type FSIntervalProblemsModel} from "../src/lib/public-fs-further-interval-problems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 2.10 · Further confidence interval problems",()=>{
  checkAdvancedHour(deck,"fs","stats_inference_interval_problems",21,[
    31,"2.94","27.98","3/2","It can generally be estimated but need not be exact",
    "1/2","15/4","20.25",14472,"Both the multiplier and the conversion from SE to s depend on n",
    "The point estimate and standard error","1.316","-0.0608,4.0608","2.8992","3.92","1.2",68,166,
    "Use 97 because 96 is below the lower bound",9,90,3,"0.5","Reject at 10% only",
    "A one-sided 5% test uses a different critical magnitude","Recover the unrounded endpoint or calculate the statistic",
    "No, the standard error and reference law are needed",1,"0.14,3.86","Do not reject the proposed gap of 0.5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"147/50")&&ok(4,"1.5")&&ok(6,"0.5")&&ok(7,"3.75")&&ok(8,"81/4")&&ok(16,"6/5"));
  assert(!ok(1,"62")&&!ok(2,"5.88")&&!ok(3,"26.02")&&!ok(4,"3")&&!ok(6,"1")&&!ok(7,"1.25"));
  assert(!ok(8,"4.5")&&!ok(9,"72")&&!ok(12,"1.568")&&!ok(13,"4.0608","-0.0608"));
  assert(!ok(14,"1.4496")&&!ok(15,"1.96")&&!ok(16,"2.4")&&!ok(17,"67")&&!ok(18,"165")&&!ok(20,"3"));
  assert(!ok(21,"95")&&!ok(22,"1")&&!ok(28,"2")&&!ok(29,"3.86","0.14"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 2.10 · reverse sample summaries, compare confidence widths and verify integer cutoffs",()=>{
  for(const key of Object.keys(fsIntervalProblemsLabs) as FSIntervalProblemsModel[]){
    const lab=fsIntervalProblemsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=intervalProblemsTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const q=c[0],centre=(q.lo+q.hi)/2,M=(q.hi-q.lo)/2;
      if(key==="fsRecoverCentre"){
        near(centre,i+26);near(M/1.96,j?1.5:.5);
        assert(report.includes("Midpoint = "+centre+"."));
      }else if(key==="fsRecoverSample"){
        near(centre,40);
        const v=9*(M/(j?1.86:2.306))**2;
        near(v,9*(i+1)**2/16);
        near(Number(report.split("variance = ")[1].slice(0,-1)),v);
      }else if(key==="fsChangeConfidence"){
        near(centre,2);near(c[1].lo+c[1].hi,4);
        near(M,.8*(j?2.228139:1.959964),.000002);
        const k=(c[1].hi-c[1].lo)/(2*M);
        near(Number(report.split("ratio = ")[1].slice(0,-1)),k,.000051);
        assert.equal(Math.sign(i-6),Math.sign(k-1));
      }else if(key==="fsPlanSize"){
        const n=[97,68,166][j],v=m[0].x;
        assert(q.value(n)<=1&&q.value(n-1)>1);
        assert.equal(report.includes("Meets"),v>=n);
        assert(report.endsWith("Minimum n = "+n+"."));
        near(m[0].y,[1.96,1.645,2.576][j]*5/Math.sqrt(v));
      }else{
        const t=m.at(-1)!.x;
        near(t,2-(i-4)/2);
        near(2*area({...q,lo:0,hi:s[1].lo},96),j?.9:.95);
        assert.equal(report.includes("Outside"),Math.abs(t)>s[1].lo);
      }
    }
  }
});
